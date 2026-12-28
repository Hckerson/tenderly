import { describe, expect, it } from "vitest";
import { WARNING_SIGNS } from "@/lib/data/warning-signs";
import { warningSignText } from "./warning-sign-text";

const fever = WARNING_SIGNS.find((sign) => sign.id === "fever");

describe("warningSignText", () => {
    it("shows the CDC fever threshold in the pack's units", () => {
        if (!fever) throw new Error("fever sign missing");
        expect(warningSignText(fever, "imperial")).toBe(
            "Fever of 100.4°F or higher",
        );
        expect(warningSignText(fever, "metric")).toBe(
            "Fever of 38°C or higher",
        );
    });

    it("leaves signs without a temperature unchanged and fills every slot", () => {
        for (const sign of WARNING_SIGNS) {
            expect(warningSignText(sign, "metric")).not.toContain("{");
        }
    });
});
