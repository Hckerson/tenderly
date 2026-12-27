import { describe, expect, it } from "vitest";
import { QUERY_PERSIST_MAX_AGE } from "@/lib/constants";
import {
    isFresh,
    persistedCacheSchema,
    shouldPersistQuery,
} from "@/lib/query/persist-policy";

describe("shouldPersistQuery", () => {
    it("persists only successful queries that opt in", () => {
        expect(
            shouldPersistQuery({
                meta: { persist: true },
                state: { status: "success" },
            }),
        ).toBe(true);
        expect(
            shouldPersistQuery({
                meta: { persist: true },
                state: { status: "error" },
            }),
        ).toBe(false);
        expect(shouldPersistQuery({ state: { status: "success" } })).toBe(
            false,
        );
    });
});

describe("isFresh", () => {
    it("expires a cache older than the max age", () => {
        expect(isFresh(0, QUERY_PERSIST_MAX_AGE)).toBe(true);
        expect(isFresh(0, QUERY_PERSIST_MAX_AGE + 1)).toBe(false);
    });
});

describe("persistedCacheSchema", () => {
    it("rejects stored mutations and malformed queries", () => {
        expect(
            persistedCacheSchema.safeParse({
                savedAt: 1,
                state: { mutations: [{}], queries: [] },
            }).success,
        ).toBe(false);
        expect(
            persistedCacheSchema.safeParse({
                savedAt: 1,
                state: { mutations: [], queries: [{}] },
            }).success,
        ).toBe(false);
    });
});
