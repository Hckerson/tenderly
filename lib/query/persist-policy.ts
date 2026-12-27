import { z } from "zod";
import { QUERY_PERSIST_MAX_AGE } from "@/lib/constants";

export type PersistableQuery = {
    meta?: Record<string, unknown> | undefined;
    state: { status: string };
};

export const shouldPersistQuery = ({
    meta,
    state,
}: PersistableQuery): boolean =>
    meta?.["persist"] === true && state.status === "success";

const fetchMetaSchema = z
    .object({
        fetchMore: z
            .object({ direction: z.enum(["forward", "backward"]) })
            .exactOptional(),
    })
    .nullable();

const queryStateSchema = z.object({
    data: z.unknown(),
    dataUpdateCount: z.number(),
    dataUpdatedAt: z.number(),
    error: z.null(),
    errorUpdateCount: z.number(),
    errorUpdatedAt: z.number(),
    fetchFailureCount: z.number(),
    fetchFailureReason: z.null(),
    fetchMeta: fetchMetaSchema,
    isInvalidated: z.boolean(),
    status: z.literal("success"),
    fetchStatus: z.enum(["fetching", "paused", "idle"]),
});

const dehydratedQuerySchema = z.object({
    queryHash: z.string(),
    queryKey: z.array(z.unknown()).readonly(),
    dehydratedAt: z.number(),
    meta: z.record(z.string(), z.unknown()).exactOptional(),
    queryType: z.literal("infinite").exactOptional(),
    state: queryStateSchema,
});

export const persistedCacheSchema = z.object({
    savedAt: z.number().int().nonnegative(),
    state: z.object({
        mutations: z.array(z.never()),
        queries: z.array(dehydratedQuerySchema),
    }),
});

export type PersistedCache = z.infer<typeof persistedCacheSchema>;

export const isFresh = (savedAt: number, now: number): boolean =>
    now - savedAt <= QUERY_PERSIST_MAX_AGE;
