import { beforeEach, describe, expect, it, vi } from "vitest";
import { MARKET_PACKS } from "@/lib/market/packs";

const linking = vi.hoisted(() => ({
    openURL: vi.fn<(url: string) => Promise<void>>(),
}));

vi.mock("react-native", () => ({ Linking: linking }));

const { callLine, callUrl, lineFor, textUrl } = await import("./call");

const us = MARKET_PACKS.us;
const intl = MARKET_PACKS.intl;

describe("emergency lines", () => {
    beforeEach(() => {
        linking.openURL.mockReset();
    });

    it("finds each role's line in a pack", () => {
        expect(lineFor(us, "emergency")?.number).toBe("911");
        expect(lineFor(us, "crisis")?.number).toBe("988");
        expect(lineFor(intl, "emergency")?.number).toBe("112");
        expect(lineFor(intl, "crisis")).toBeNull();
    });

    it("builds tel links and text links only where texts are taken", () => {
        const emergency = lineFor(us, "emergency");
        const crisis = lineFor(us, "crisis");
        if (!emergency || !crisis) throw new Error("US pack lines missing");
        expect(callUrl(emergency)).toBe("tel:911");
        expect(textUrl(emergency)).toBeNull();
        expect(textUrl(crisis)).toBe("sms:988");
    });

    it("dials when the device can place calls", async () => {
        linking.openURL.mockResolvedValue(undefined);
        const line = lineFor(intl, "emergency");
        if (!line) throw new Error("intl emergency line missing");
        await expect(callLine(line)).resolves.toBe(true);
        expect(linking.openURL).toHaveBeenCalledWith("tel:112");
    });

    it("reports failure on a device that cannot call", async () => {
        linking.openURL.mockImplementation(() =>
            Promise.reject(new Error("no dialer")),
        );
        const line = lineFor(us, "emergency");
        if (!line) throw new Error("US emergency line missing");
        await expect(callLine(line)).resolves.toBe(false);
    });
});
