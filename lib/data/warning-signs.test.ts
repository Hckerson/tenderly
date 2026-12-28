import { describe, expect, it } from "vitest";
import { WARNING_SIGNS } from "./warning-signs";

describe("warning signs", () => {
    it("carries all 15 CDC Hear Her signs with unique ids", () => {
        expect(WARNING_SIGNS).toHaveLength(15);
        expect(new Set(WARNING_SIGNS.map((sign) => sign.id)).size).toBe(15);
    });

    it("keeps pregnancy-only and postpartum-only signs apart", () => {
        const only = (when: string) =>
            WARNING_SIGNS.filter((sign) => sign.when === when).map((s) => s.id);
        expect(only("pregnancy")).toEqual(["movement", "bleeding-pregnancy"]);
        expect(only("postpartum")).toEqual(["bleeding-postpartum"]);
    });
});
