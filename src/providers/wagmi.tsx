import type { ReactNode } from 'react';
import { http, createConfig, type Config, WagmiProvider } from 'wagmi';
import { mainnet, polygon, bsc, optimism, arbitrum } from 'wagmi/chains';
import { metaMask } from 'wagmi/connectors';

// Create Wagmi configuration
const wagmiConfig: Config = createConfig({
    chains: [mainnet, polygon, bsc, optimism, arbitrum],
    connectors: [
        //injected(), // Detects any injected wallet (MetaMask, etc.)
        metaMask(), // Specific MetaMask support
        // Optional: WalletConnect for mobile wallets
        // walletConnect({ projectId: 'YOUR_WALLETCONNECT_PROJECT_ID' }),
    ],
    transports: {
        [mainnet.id]: http('https://rpc.ankr.com/eth'),
        [polygon.id]: http('https://rpc.ankr.com/polygon'),
        [bsc.id]: http('https://rpc.ankr.com/bsc'),
        [optimism.id]: http('https://rpc.ankr.com/optimism'),
        [arbitrum.id]: http('https://rpc.ankr.com/arbitrum'),
    },
});

export default function EliteWagmiProvider({
    children,
}: {
    children: ReactNode;
}) {
    return <WagmiProvider config={wagmiConfig}>{children}</WagmiProvider>;
}
