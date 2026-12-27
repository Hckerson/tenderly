export type Runner = "vitest" | "jest";

export type Routed = Record<Runner, string[]>;

const NATIVE_ONLY = /^(app|components)\//;
const NODE_ONLY = /^(tools|styles)\//;
const SOURCE = /\.(ts|tsx|mts|css)$/;

const normalise = (file: string): string =>
    file.replace(/\\/g, "/").replace(/^\.\//, "");

const runnersFor = (file: string): Runner[] => {
    if (file.endsWith(".test.tsx")) return ["jest"];
    if (file.endsWith(".test.ts")) return ["vitest"];
    if (NATIVE_ONLY.test(file) || file.endsWith(".tsx")) return ["jest"];
    if (NODE_ONLY.test(file)) return ["vitest"];
    return ["vitest", "jest"];
};

export const routeFiles = (files: string[]): Routed => {
    const routed: Routed = { vitest: [], jest: [] };
    for (const file of files
        .map(normalise)
        .filter((path) => SOURCE.test(path))) {
        for (const runner of runnersFor(file)) routed[runner].push(file);
    }
    return routed;
};
