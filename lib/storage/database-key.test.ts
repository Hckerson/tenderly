import { beforeEach, describe, expect, it, vi } from "vitest";

const store = vi.hoisted(() => ({
    values: new Map<string, string>(),
    getItemAsync: vi.fn(),
    setItemAsync: vi.fn(),
}));

vi.mock("expo-secure-store", () => ({
    WHEN_UNLOCKED_THIS_DEVICE_ONLY: "this-device-only",
    getItemAsync: store.getItemAsync,
    setItemAsync: store.setItemAsync,
}));

vi.mock("expo-crypto", () => ({
    getRandomBytes: (count: number) => new Uint8Array(count).fill(171),
}));

const { databaseKey } = await import("./database-key");

describe("databaseKey", () => {
    beforeEach(() => {
        store.values.clear();
        store.getItemAsync.mockImplementation((key: string) =>
            Promise.resolve(store.values.get(key) ?? null),
        );
        store.setItemAsync.mockImplementation((key: string, value: string) => {
            store.values.set(key, value);
            return Promise.resolve();
        });
    });

    it("creates a 32-byte key once, kept on this device only", async () => {
        const first = await databaseKey();
        expect(first).toBe("ab".repeat(32));
        expect(store.setItemAsync).toHaveBeenCalledWith("database-key", first, {
            keychainAccessible: "this-device-only",
        });
        await expect(databaseKey()).resolves.toBe(first);
        expect(store.setItemAsync).toHaveBeenCalledTimes(1);
    });

    it("replaces a malformed stored key", async () => {
        store.values.set("database-key", "not-a-key");
        await expect(databaseKey()).resolves.toBe("ab".repeat(32));
    });
});
