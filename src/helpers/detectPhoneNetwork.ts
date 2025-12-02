import { NETWORK_PREFIXES } from '@/constants';
import type { NetworkProvider } from '@/types';

export function detectNetwork(phone: string): NetworkProvider | null {
    if (!phone) return null;

    let v = phone.replace(/\s+/g, '');

    if (v.startsWith('+234')) v = '0' + v.slice(4);
    if (v.startsWith('234')) v = '0' + v.slice(3);

    const prefix3 = v.slice(0, 3);
    const prefix4 = v.slice(0, 4);

    for (const provider in NETWORK_PREFIXES) {
        const prefixes = NETWORK_PREFIXES[provider as NetworkProvider];

        if (prefixes.includes(prefix4) || prefixes.includes(prefix3)) {
            return provider as NetworkProvider;
        }
    }

    return null;
}
