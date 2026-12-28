import { defineConfig } from "drizzle-kit";

export default defineConfig({
    dialect: "sqlite",
    schema: "./lib/storage/schema.ts",
    out: "./drizzle",
});
