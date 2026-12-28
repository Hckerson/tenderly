import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { z } from "zod";

const journalSchema = z.object({
    entries: z.array(
        z.object({
            idx: z.number().int().nonnegative(),
            when: z.number(),
            tag: z.string().min(1),
            breakpoints: z.boolean(),
        }),
    ),
});

export type Journal = z.infer<typeof journalSchema>;

export const migrationKey = (idx: number): string =>
    `m${idx.toString().padStart(4, "0")}`;

export const renderMigrations = (
    journal: Journal,
    readSql: (tag: string) => string,
): string => {
    const migrations = Object.fromEntries(
        journal.entries.map((entry) => [
            migrationKey(entry.idx),
            readSql(entry.tag),
        ]),
    );
    return [
        "export const MIGRATIONS = {",
        `    journal: ${JSON.stringify(journal)},`,
        `    migrations: ${JSON.stringify(migrations)},`,
        "};",
        "",
    ].join("\n");
};

export const bundleMigrations = (sourceDir: string, outFile: string): void => {
    const journal = journalSchema.parse(
        JSON.parse(
            readFileSync(join(sourceDir, "meta", "_journal.json"), "utf8"),
        ),
    );
    writeFileSync(
        outFile,
        renderMigrations(journal, (tag) =>
            readFileSync(join(sourceDir, `${tag}.sql`), "utf8"),
        ),
    );
};

if (process.argv[1]?.endsWith("bundle-migrations.ts")) {
    bundleMigrations(
        "drizzle",
        join("lib", "storage", "migrations", "index.ts"),
    );
}
