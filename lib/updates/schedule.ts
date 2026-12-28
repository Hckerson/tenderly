export const shouldCheckForUpdate = (input: {
    enabled: boolean;
    lastCheckedAt: number | null;
    now: number;
    interval: number;
}): boolean =>
    input.enabled &&
    (input.lastCheckedAt === null ||
        input.now - input.lastCheckedAt >= input.interval);
