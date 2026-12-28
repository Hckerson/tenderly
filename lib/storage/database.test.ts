import { describe, expect, it, vi } from "vitest";

vi.mock("@op-engineering/op-sqlite", () => ({ open: vi.fn() }));
vi.mock("./database-key", () => ({ databaseKey: vi.fn() }));

const { assertEncrypted, EncryptionMissingError } = await import("./database");

const connection = (rows: Record<string, unknown>[]) => ({
    executeSync: vi.fn(() => ({ rows })),
    close: vi.fn(),
});

describe("assertEncrypted", () => {
    it("passes when SQLCipher reports a version", () => {
        const db = connection([{ cipher_version: "4.21.0" }]);
        expect(() => {
            assertEncrypted(db as never);
        }).not.toThrow();
        expect(db.close).not.toHaveBeenCalled();
    });

    it("closes and refuses a build without SQLCipher", () => {
        const db = connection([]);
        expect(() => {
            assertEncrypted(db as never);
        }).toThrow(EncryptionMissingError);
        expect(db.close).toHaveBeenCalled();
    });
});
