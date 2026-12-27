import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
    resolve: { tsconfigPaths: true },
    test: {
        environment: "node",
        include: [
            "lib/**/*.test.ts",
            "tools/**/*.test.ts",
            "styles/**/*.test.ts",
        ],
        exclude: [...configDefaults.exclude, ".claude/**", ".agents/**"],
        testTimeout: 30_000,
    },
});
