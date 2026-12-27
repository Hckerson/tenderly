import { describe, expect, it } from "vitest";
import { routeFiles } from "./route-files.ts";

describe("routeFiles", () => {
    it("sends test files to the runner their extension names", () => {
        expect(
            routeFiles(["lib/env.test.ts", "lib/hooks/use-profile.test.tsx"]),
        ).toEqual({
            vitest: ["lib/env.test.ts"],
            jest: ["lib/hooks/use-profile.test.tsx"],
        });
    });

    it("sends views to jest and tools to vitest", () => {
        expect(
            routeFiles([
                "app/index.tsx",
                "tools/contract/generate-contract.ts",
            ]),
        ).toEqual({
            vitest: ["tools/contract/generate-contract.ts"],
            jest: ["app/index.tsx"],
        });
    });

    it("sends shared lib modules to both runners", () => {
        expect(routeFiles(["./lib/sync/upload.ts"])).toEqual({
            vitest: ["lib/sync/upload.ts"],
            jest: ["lib/sync/upload.ts"],
        });
    });

    it("ignores files neither runner can relate", () => {
        expect(routeFiles(["README.md", "eas.json"])).toEqual({
            vitest: [],
            jest: [],
        });
    });
});
