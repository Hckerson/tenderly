import { renderHook, waitFor } from "@testing-library/react-native";
import { useDatabaseReady } from "./use-database-ready";

const mockDatabase = jest.fn<Promise<object>, []>();

jest.mock("@/lib/storage/database", () => ({ database: () => mockDatabase() }));

describe("useDatabaseReady", () => {
    beforeEach(() => {
        mockDatabase.mockReset();
    });

    it("reports ready once the encrypted database is open and migrated", async () => {
        mockDatabase.mockResolvedValue({});
        const { result } = await renderHook(() => useDatabaseReady());
        await waitFor(() => {
            expect(result.current).toBe("ready");
        });
    });

    it("reports failure, for example when SQLCipher is missing", async () => {
        mockDatabase.mockRejectedValue(
            new Error("SQLCipher is not compiled into this build"),
        );
        const { result } = await renderHook(() => useDatabaseReady());
        await waitFor(() => {
            expect(result.current).toBe("failed");
        });
    });
});
