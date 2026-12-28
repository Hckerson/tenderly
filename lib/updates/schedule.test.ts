import { describe, expect, it } from "vitest";
import { shouldCheckForUpdate } from "./schedule";

const base = {
    enabled: true,
    lastCheckedAt: null,
    now: 1_000_000,
    interval: 900_000,
};

describe("shouldCheckForUpdate", () => {
    it("checks on the first foreground", () => {
        expect(shouldCheckForUpdate(base)).toBe(true);
    });

    it("waits out the interval between checks", () => {
        expect(shouldCheckForUpdate({ ...base, lastCheckedAt: 200_000 })).toBe(
            false,
        );
        expect(shouldCheckForUpdate({ ...base, lastCheckedAt: 100_000 })).toBe(
            true,
        );
    });

    it("never checks when updates are off (development builds)", () => {
        expect(shouldCheckForUpdate({ ...base, enabled: false })).toBe(false);
    });
});
