import { spawnSync } from "node:child_process";
import { routeFiles } from "./route-files.ts";

const COMMANDS = {
    vitest: (files: string[]) => [
        "vitest",
        "related",
        ...files,
        "--run",
        "--passWithNoTests",
    ],
    jest: (files: string[]) => [
        "jest",
        "--findRelatedTests",
        ...files,
        "--passWithNoTests",
    ],
};

const files = process.argv.slice(2);

if (files.length === 0) {
    process.stderr.write("usage: pnpm test:related <files...>\n");
    process.exit(2);
}

const routed = routeFiles(files);
let failed = false;

for (const runner of ["vitest", "jest"] as const) {
    const targets = routed[runner];
    if (targets.length === 0) continue;
    const result = spawnSync("pnpm", ["exec", ...COMMANDS[runner](targets)], {
        stdio: "inherit",
    });
    failed ||= result.status !== 0;
}

process.exit(failed ? 1 : 0);
