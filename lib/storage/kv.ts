import { createMMKV, type MMKV } from "react-native-mmkv";
import type { z } from "zod";
import { type STORAGE_IDS } from "@/lib/constants";

type StorageId = (typeof STORAGE_IDS)[keyof typeof STORAGE_IDS];

const stores = new Map<StorageId, MMKV>();

const store = (id: StorageId): MMKV => {
    const existing = stores.get(id);
    if (existing) return existing;
    const created = createMMKV({ id });
    stores.set(id, created);
    return created;
};

export const readJson = <TSchema extends z.ZodType>(
    id: StorageId,
    key: string,
    schema: TSchema,
): z.infer<TSchema> | undefined => {
    const raw = store(id).getString(key);
    if (raw === undefined) return undefined;
    try {
        const parsed = schema.safeParse(JSON.parse(raw));
        if (parsed.success) return parsed.data;
    } catch {
        store(id).remove(key);
        return undefined;
    }
    store(id).remove(key);
    return undefined;
};

export const writeJson = (id: StorageId, key: string, value: unknown): void => {
    store(id).set(key, JSON.stringify(value));
};

export const removeKey = (id: StorageId, key: string): void => {
    store(id).remove(key);
};
