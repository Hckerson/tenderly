import { describe, expect, it } from "vitest";
import { migrationKey, renderMigrations } from "./bundle-migrations.ts";

describe("bundle-migrations", () => {
    it("keys migrations the way Drizzle's migrator reads them", () => {
        expect(migrationKey(0)).toBe("m0000");
        expect(migrationKey(12)).toBe("m0012");
    });

    it("renders a module that carries the journal and every SQL file", () => {
        const journal = {
            entries: [
                { idx: 0, when: 1, tag: "0000_first", breakpoints: true },
                { idx: 1, when: 2, tag: "0001_second", breakpoints: true },
            ],
        };
        const out = renderMigrations(journal, (tag) => `-- ${tag}\nSELECT 1;`);
        expect(out).toContain('"m0000":"-- 0000_first\\nSELECT 1;"');
        expect(out).toContain('"m0001":"-- 0001_second\\nSELECT 1;"');
        expect(out).toContain('"tag":"0000_first"');
        expect(out.startsWith("export const MIGRATIONS = {")).toBe(true);
    });
});
