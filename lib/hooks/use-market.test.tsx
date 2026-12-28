import { renderHook } from "@testing-library/react-native";
import { useMarket } from "./use-market";

const mockGetString = jest.fn<string | undefined, [string]>();

jest.mock("react-native-mmkv", () => ({
    createMMKV: () => ({
        getString: mockGetString,
        remove: jest.fn(),
        set: jest.fn(),
    }),
}));

describe("useMarket", () => {
    beforeEach(() => {
        mockGetString.mockReset();
    });

    it("picks the pack from the device region", async () => {
        mockGetString.mockReturnValue(undefined);
        const { result } = await renderHook(() => useMarket("en-US"));
        expect(result.current.code).toBe("us");
    });

    it("uses a saved override", async () => {
        mockGetString.mockReturnValue(JSON.stringify("intl"));
        const { result } = await renderHook(() => useMarket("en-US"));
        expect(result.current.code).toBe("intl");
    });

    it("ignores a corrupt override", async () => {
        mockGetString.mockReturnValue(JSON.stringify("mars"));
        const { result } = await renderHook(() => useMarket("en-US"));
        expect(result.current.code).toBe("us");
    });
});
