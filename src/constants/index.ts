import { NetworkProvider } from '@/types';

export const TOTAL_FEE_RATE = 0.005; // 0.5%
export const BETTING_TRANSFER_PLATFORM_RATE = 0.02; // 2%

export const SUPPORTED_NETWORKS = [
    { id: 'mtn', name: 'MTN', logo: '/icons/mtn.svg' },
    { id: 'glo', name: 'GLO', logo: '/icons/glo.svg' },
    { id: 'airtel', name: 'AIRTEL', logo: '/icons/airtel.svg' },
];

export const NETWORK_PREFIXES: Record<NetworkProvider, string[]> = {
    [NetworkProvider.MTN]: [
        '0803',
        '0703',
        '0903',
        '0806',
        '0706',
        '0813',
        '0810',
        '0814',
        '0816',
        '0906',
        '0913',
        '091',
    ],
    [NetworkProvider.GLO]: [
        '0805',
        '0807',
        '0705',
        '0811',
        '0815',
        '0905',
        '0915',
    ],
    [NetworkProvider.AIRTEL]: [
        '0802',
        '0808',
        '0708',
        '0701',
        '0812',
        '0901',
        '0902',
        '0904',
        '0907',
        '0912',
    ],
    [NetworkProvider.NINEMOBILE]: ['0809', '0817', '0818', '0908', '0909'],
};
