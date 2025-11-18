/**
 * Coinley Payment Flow using Wagmi
 *
 * This hook implements the complete crypto payment flow:
 * 1. Connect wallet
 * 2. Switch to correct network
 * 3. Check token balance
 * 4. Approve token spending
 * 5. Execute payment via smart contract
 *
 * Benefits of using Wagmi over Web3.js:
 * - Better error handling
 * - Automatic gas estimation
 * - Type safety
 * - React hooks integration
 * - Transaction state management
 */

import { useCreateCoinleyPayment } from '@/queries/create-payment';
import { useVerifyCoinleyPayment } from '@/queries/verify-payment';
import type { PayBillDataV2 } from '@/types/billingitem';
import type {
    CoinleyCreatePaymentResponse,
    CoinleyNetwork,
    CoinleyToken,
} from '@/types/coinley';
import { useState } from 'react';
import { toast } from 'sonner';
import { formatUnits, parseUnits, type Address } from 'viem';
import { readContract, waitForTransactionReceipt } from 'viem/actions';
import {
    useAccount,
    useBalance,
    useClient,
    useConnect,
    useSwitchChain,
    useWriteContract,
    type Connector,
} from 'wagmi';

// ==========================================
// CONTRACT ABIs
// ==========================================

// ERC20 Token ABI (just the functions we need)
const ERC20_ABI = [
    {
        name: 'balanceOf',
        type: 'function',
        stateMutability: 'view',
        inputs: [{ name: 'account', type: 'address' }],
        outputs: [{ name: 'balance', type: 'uint256' }],
    },
    {
        name: 'decimals',
        type: 'function',
        stateMutability: 'view',
        inputs: [],
        outputs: [{ name: '', type: 'uint8' }],
    },
    {
        name: 'approve',
        type: 'function',
        stateMutability: 'nonpayable',
        inputs: [
            { name: 'spender', type: 'address' },
            { name: 'amount', type: 'uint256' },
        ],
        outputs: [{ name: 'success', type: 'bool' }],
    },
    {
        name: 'allowance',
        type: 'function',
        stateMutability: 'view',
        inputs: [
            { name: 'owner', type: 'address' },
            { name: 'spender', type: 'address' },
        ],
        outputs: [{ name: 'remaining', type: 'uint256' }],
    },
] as const;

// Payment Splitter Contract ABI
const SPLITTER_ABI = [
    {
        name: 'splitPayment',
        type: 'function',
        stateMutability: 'nonpayable',
        inputs: [
            {
                name: 'params',
                type: 'tuple',
                components: [
                    { name: 'token', type: 'address' },
                    { name: 'amount', type: 'uint256' },
                    { name: 'paymentId', type: 'string' },
                    { name: 'recipient1', type: 'address' },
                    { name: 'recipient2', type: 'address' },
                    { name: 'recipient3', type: 'address' },
                    { name: 'recipient1Percentage', type: 'uint256' },
                    { name: 'recipient2Percentage', type: 'uint256' },
                    { name: 'recipient3Percentage', type: 'uint256' },
                ],
            },
        ],
        outputs: [],
    },
] as const;

// ==========================================
// MAIN HOOK
// ==========================================

export function useCoinleyPayment() {
    // ========================================
    // STATE & HOOKS
    // ========================================
    // TODO: use useReducer
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string>('');
    const [currentStep, setCurrentStep] = useState<string>('');
    const [isSuccess, setIsSuccess] = useState(false);
    const [data, setData] = useState<any>(null);

    // Wagmi hooks
    const { address, isConnected } = useAccount();
    const { connect, connectors } = useConnect();
    const { switchChainAsync } = useSwitchChain();
    const { writeContractAsync } = useWriteContract();
    const client = useClient();
    const { data: balance } = useBalance({
        address,
        query: {
            enabled: !!address,
        },
    });

    const { mutateAsync: createPayment } = useCreateCoinleyPayment();
    const { mutateAsync: verifyPayment } = useVerifyCoinleyPayment();
    // ========================================
    // STEP 1: CONNECT WALLET
    // ========================================

    const connectWallet = async () => {
        try {
            setCurrentStep('Connecting wallet...');

            if (isConnected && address) {
                console.log('✅ Wallet already connected:', address);
                return address;
            }

            // Get MetaMask connector (or first available)
            const connector =
                connectors.find((c: Connector) => c.id === 'metaMaskSDK') ||
                connectors[0];

            if (!connector) {
                toast.error('Please connect wallet first, metamask not found');
                return;
            }

            await connect(
                { connector },
                {
                    onError(err: any) {
                        console.error('❌ Wallet connection failed:', err);
                        toast.error(
                            'Failed to connect wallet, please connect wallet manually'
                        );
                    },
                    onSuccess(data: any) {
                        console.log('✅ Wallet connected:', data);
                    },
                }
            );

            console.log('wallet connecting', {
                isConnected,
                address,
                connector,
            });
        } catch (err: any) {
            console.error('❌ Wallet connection failed:', err);
            toast.error(
                'Failed to connect wallet, please connect wallet manually'
            );
        }
    };

    // ========================================
    // STEP 2: SWITCH NETWORK
    // ========================================

    const switchNetwork = async (network: CoinleyNetwork) => {
        try {
            setCurrentStep(`Switching to ${network.name}...`);

            console.log(
                `Switching to ${network.name} (chainId: ${network.chainId})`
            );

            await switchChainAsync({ chainId: network.chainId });

            console.log(`✅ Switched to ${network.name}`);
        } catch (err: any) {
            console.error('❌ Network switch failed:', err);

            // Error code 4902 means network not added to wallet
            if (err.code === 4902) {
                throw new Error(
                    `Please add ${network.name} to your wallet first`
                );
            }

            throw new Error(
                `Failed to switch to ${network.name}: ${err.message}`
            );
        }
    };

    // ========================================
    // STEP 3: CHECK TOKEN BALANCE
    // ========================================

    const checkBalance = async (
        requiredAmount: number,
        token: Pick<CoinleyToken, 'symbol' | 'decimals' | 'contractAddress'>
    ): Promise<boolean> => {
        try {
            setCurrentStep('Checking balance...');

            // raw in bigint
            const raw = await readContract(client, {
                address: token.contractAddress as Address,
                abi: ERC20_ABI,
                functionName: 'balanceOf',
                args: [address as Address],
            });

            // dec in decimal
            const dec = await readContract(client, {
                address: token.contractAddress as Address,
                abi: ERC20_ABI,
                functionName: 'decimals',
                args: [],
            });

            console.log('balance', {
                raw,
                dec,
            });

            if (!balance) {
                throw new Error('Failed to fetch balance');
            }
            // Convert balance from wei to decimal (e.g., 100000000 USDT wei → 100 USDT)
            const decimals = typeof dec === 'bigint' ? Number(dec) : dec;
            const formatted = formatUnits(raw as bigint, decimals);
            const balanceDecimal = parseFloat(formatted);

            console.log(`Balance: ${balanceDecimal} ${token.symbol}`);
            console.log(`Required: ${requiredAmount} ${token.symbol}`);

            // Check if user has enough
            if (balanceDecimal < requiredAmount) {
                const shortfall = (requiredAmount - balanceDecimal).toFixed(2);

                const errorMsg =
                    `Insufficient ${token.symbol} balance!\n\n` +
                    `Required: ${requiredAmount} ${token.symbol}\n` +
                    `Available: ${balanceDecimal.toFixed(2)} ${
                        token.symbol
                    }\n` +
                    `Shortfall: ${shortfall} ${token.symbol}`;

                throw new Error(errorMsg);
            }

            console.log('✅ Sufficient balance');
            return true;
        } catch (err: any) {
            console.error('❌ Balance check failed:', err);
            if (err.message?.includes('Insufficient')) {
                throw new Error(err.message);
            }
            throw new Error('Balance check failed, please try again');
        }
    };

    // ========================================
    // STEP 4: APPROVE TOKEN SPENDING
    // ========================================

    const approveToken = async (
        tokenAddress: Address,
        spenderAddress: Address,
        amount: number,
        decimals: number,
        tokenSymbol: string
    ): Promise<string> => {
        try {
            setCurrentStep('Requesting token approval...');

            // Convert amount to wei (smallest unit)
            // Example: 100 USDT with 6 decimals = 100000000
            const amountInWei = parseUnits(amount.toString(), decimals);

            console.log(`Approving ${amount} ${tokenSymbol}...`);
            console.log(`Amount in wei: ${amountInWei.toString()}`);

            setTimeout(() => {
                toast.info(
                    `Please approve the ${amount} ${tokenSymbol} from your wallet`
                );
            }, 1000);
            // Send approve transaction
            const txHash = await writeContractAsync({
                address: tokenAddress,
                abi: ERC20_ABI,
                functionName: 'approve',
                args: [spenderAddress, amountInWei],
            });

            console.log('Approve tx sent:', txHash);
            setCurrentStep('Waiting for approval confirmation...');
            // Wait for transaction to be mined
            const receipt = await waitForTransactionReceipt(client, {
                hash: txHash,
            });

            if (receipt.status === 'reverted') {
                throw new Error('Approval transaction failed');
            }

            console.log('✅ Token approval confirmed:', txHash);
            return txHash;
        } catch (err: any) {
            console.error('❌ Token approval failed:', err);

            // User rejected transaction
            if (err.message?.includes('User rejected')) {
                toast.error('Transaction rejected by user');
                throw new Error('Transaction rejected by user');
            }

            throw new Error(`Token approval failed`);
        }
    };

    // ========================================
    // STEP 5: EXECUTE PAYMENT
    // ========================================

    const executePayment = async (
        payment: CoinleyCreatePaymentResponse,
        token: CoinleyToken,
        amount: number
    ): Promise<string> => {
        try {
            setCurrentStep('Executing payment...');

            // Convert amount to wei
            const amountInWei = parseUnits(amount.toString(), token.decimals);

            console.log('Payment details:', {
                token: token.contractAddress,
                amount: amountInWei.toString(),
                paymentId:
                    payment.splitterPaymentId || payment.coinleyPaymentId,
                merchant: payment.merchantWallet,
                coinley: payment.coinleyWallet,
            });

            // Prepare payment parameters for smart contract
            const splitParams = {
                token: token.contractAddress,
                amount: amountInWei,
                paymentId:
                    payment.splitterPaymentId || payment.coinleyPaymentId,
                recipient1: payment.merchantWallet,
                recipient2: payment.coinleyWallet,
                recipient3:
                    '0x0000000000000000000000000000000000000000' as Address, // Zero address for unused slot
                recipient1Percentage: BigInt(payment.merchantPercentage),
                recipient2Percentage: BigInt(payment.coinleyPercentage),
                recipient3Percentage: BigInt(0),
            };

            console.log('Sending payment transaction...');

            // Send payment transaction to splitter contract
            const txHash = await writeContractAsync({
                address: payment.contractAddress,
                abi: SPLITTER_ABI,
                functionName: 'splitPayment',
                args: [splitParams],
            });

            console.log('Payment tx sent:', txHash);
            setCurrentStep('Waiting for payment confirmation...');

            // Wait for transaction confirmation
            const receipt = await waitForTransactionReceipt(client, {
                hash: txHash,
            });

            if (receipt.status === 'reverted') {
                throw new Error('Payment transaction failed');
            }

            console.log('✅ Payment successful:', txHash);
            return txHash;
        } catch (err: any) {
            console.error('❌ Payment execution failed:', err);

            if (err.message?.includes('User rejected')) {
                toast.error('Payment rejected by user');
                throw new Error('Payment rejected by user');
            }

            throw new Error(`Payment failed`);
        }
    };

    // ========================================
    // COMPLETE PAYMENT FLOW
    // ========================================

    const pay = async ({
        amount,
        internalCode,
        network,
        token,
        customerId,
        package: pkg,
        provider,
        billingItemId,
        category,
    }: PayBillDataV2 & Required<Pick<PayBillDataV2, 'network' | 'token'>>) => {
        setLoading(true);
        setError('');
        setData(null);
        try {
            // STEP 1: Connect wallet
            const userAddress = await connectWallet();
            if (!userAddress) {
                toast.error(
                    'No wallet address found, please connect wallet first'
                );
                setLoading(false);
                return;
            }

            // STEP 2: Switch to correct network
            await switchNetwork(network);

            // STEP 3: Check token balance
            await checkBalance(amount, token);

            const payment = await createPayment({
                amount,
                currency: token.symbol,
                network: network.name,
                orderId: internalCode,
                userWalletAddress: userAddress,
                customerId,
                internalCode,
                billingItemId,
                category,
            });
            // STEP 4: Approve token spending
            await approveToken(
                token.contractAddress as Address,
                payment.contractAddress as Address,
                payment.amount,
                token.decimals,
                token.symbol
            );

            // STEP 5: Execute payment
            const txHash = await executePayment(payment, token, payment.amount);

            const data = await verifyPayment({
                paymentId: payment.coinleyPaymentId!,
                network: network.shortName,
                transactionHash: txHash,
                senderAddress: userAddress,
                customerId,
                internalCode,
                package: pkg,
                provider,
                reference: payment.reference,
                category,
            });

            console.log('✅ Payment flow completed successfully!', data);
            setIsSuccess(true);
            setData(data);
        } catch (err: any) {
            console.error('❌ Payment flow failed:', err);
            const errorMessage = err.message || 'Payment failed';
            setError(errorMessage);
        } finally {
            setLoading(false);
            setCurrentStep('');
        }
    };

    // ========================================
    // RETURN HOOK API
    // ========================================

    return {
        // Main payment function
        pay,

        // Individual step functions (if needed separately)
        connectWallet,
        switchNetwork,
        checkBalance,
        approveToken,
        executePayment,

        // State
        loading,
        error,
        currentStep,
        isSuccess,
        data,

        // State setters (for SDK integration)
        setLoading,
        setError,
        setIsSuccess,
        setData,

        // Wallet info
        address,
        isConnected,
    };
}
