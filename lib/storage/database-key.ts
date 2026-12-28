import { getRandomBytes } from "expo-crypto";
import * as SecureStore from "expo-secure-store";
import { z } from "zod";
import { DATABASE_KEY_BYTES, SECURE_KEYS } from "@/lib/constants";

const HEX_KEY = z
    .string()
    .regex(new RegExp(`^[0-9a-f]{${DATABASE_KEY_BYTES * 2}}$`));

const OPTIONS: SecureStore.SecureStoreOptions = {
    keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
};

const toHex = (bytes: Uint8Array): string =>
    Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");

export const databaseKey = async (): Promise<string> => {
    const stored = HEX_KEY.safeParse(
        await SecureStore.getItemAsync(SECURE_KEYS.databaseKey, OPTIONS),
    );
    if (stored.success) return stored.data;
    const created = toHex(getRandomBytes(DATABASE_KEY_BYTES));
    await SecureStore.setItemAsync(SECURE_KEYS.databaseKey, created, OPTIONS);
    return created;
};
