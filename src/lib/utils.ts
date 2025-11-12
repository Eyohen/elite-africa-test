export function cn(...inputs: Array<string | false | null | undefined>) {
    return inputs.filter(Boolean).join(' ');
}

export function cleanObject(obj: Record<string, unknown>) {
    return Object.fromEntries(
        Object.entries(obj).filter(
            ([, value]) => value !== undefined && value !== null
        )
    ) as Record<string, unknown>;
}

export function generateTxnRef(prefix = 'TXN'): string {
    const timestamp = Date.now();
    const randomPart = Math.random().toString(36).substring(2, 8);
    const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    return `${prefix}-${date}-${timestamp}-${randomPart}`;
}
