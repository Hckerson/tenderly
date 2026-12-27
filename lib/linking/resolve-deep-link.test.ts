import { describe, expect, it } from "vitest";
import { resolveDeepLink } from "@/lib/linking/resolve-deep-link";

describe("resolveDeepLink", () => {
    it("keeps known paths from the app scheme and from plain paths", () => {
        expect(resolveDeepLink("exposetup://")).toBe("/");
        expect(resolveDeepLink("/?ref=mail")).toBe("/");
    });

    it("sends unknown routes and foreign schemes home", () => {
        expect(resolveDeepLink("exposetup://admin/delete-all")).toBe("/");
        expect(resolveDeepLink("https://evil.example/")).toBe("/");
        expect(resolveDeepLink("javascript:alert(1)")).toBe("/");
    });
});
