import { dehydrate, hydrate, type QueryClient } from "@tanstack/react-query";
import {
    QUERY_PERSIST_THROTTLE,
    STORAGE_IDS,
    STORAGE_KEYS,
} from "@/lib/constants";
import {
    isFresh,
    persistedCacheSchema,
    shouldPersistQuery,
} from "@/lib/query/persist-policy";
import { readJson, removeKey, writeJson } from "@/lib/storage/kv";

export const restoreQueryCache = (client: QueryClient, now: number): void => {
    const saved = readJson(
        STORAGE_IDS.queryCache,
        STORAGE_KEYS.queryCache,
        persistedCacheSchema,
    );
    if (!saved) return;
    if (!isFresh(saved.savedAt, now)) {
        removeKey(STORAGE_IDS.queryCache, STORAGE_KEYS.queryCache);
        return;
    }
    hydrate(client, saved.state);
};

export const persistQueryCache = (
    client: QueryClient,
    clock: () => number,
): (() => void) => {
    let timer: ReturnType<typeof setTimeout> | undefined;

    const save = () => {
        timer = undefined;
        writeJson(STORAGE_IDS.queryCache, STORAGE_KEYS.queryCache, {
            savedAt: clock(),
            state: dehydrate(client, {
                shouldDehydrateQuery: shouldPersistQuery,
                shouldDehydrateMutation: () => false,
            }),
        });
    };

    const unsubscribe = client.getQueryCache().subscribe(() => {
        timer ??= setTimeout(save, QUERY_PERSIST_THROTTLE);
    });

    return () => {
        unsubscribe();
        if (timer) clearTimeout(timer);
    };
};
