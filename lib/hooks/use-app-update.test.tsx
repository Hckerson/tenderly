import { act, renderHook } from "@testing-library/react-native";
import { AppState, type AppStateStatus } from "react-native";
import { useAppUpdate } from "./use-app-update";

const mockCheck = jest.fn<Promise<{ isAvailable: boolean }>, []>();
const mockFetch = jest.fn<Promise<void>, []>();
const mockReload = jest.fn<Promise<void>, []>();

jest.mock("expo-updates", () => ({
    isEnabled: true,
    useUpdates: () => ({ isUpdatePending: false }),
    checkForUpdateAsync: () => mockCheck(),
    fetchUpdateAsync: () => mockFetch(),
    reloadAsync: () => mockReload(),
}));

const foreground = async (listener: (state: AppStateStatus) => void) => {
    await act(async () => {
        listener("active");
        await Promise.resolve();
    });
};

describe("useAppUpdate", () => {
    let listener: (state: AppStateStatus) => void = () => undefined;

    beforeEach(() => {
        mockCheck.mockReset();
        mockFetch.mockReset().mockResolvedValue();
        jest.spyOn(AppState, "addEventListener").mockImplementation(
            (_type, handler) => {
                listener = handler;
                return { remove: jest.fn() };
            },
        );
    });

    it("downloads an available update when the app comes to the foreground", async () => {
        mockCheck.mockResolvedValue({ isAvailable: true });
        await renderHook(() => useAppUpdate());
        await foreground(listener);
        expect(mockCheck).toHaveBeenCalledTimes(1);
        expect(mockFetch).toHaveBeenCalledTimes(1);
    });

    it("skips the download when nothing is new, and throttles repeat checks", async () => {
        mockCheck.mockResolvedValue({ isAvailable: false });
        await renderHook(() => useAppUpdate());
        await foreground(listener);
        await foreground(listener);
        expect(mockCheck).toHaveBeenCalledTimes(1);
        expect(mockFetch).not.toHaveBeenCalled();
    });

    it("applies a downloaded update by reloading", async () => {
        mockReload.mockResolvedValue();
        const { result } = await renderHook(() => useAppUpdate());
        await act(() => result.current.apply());
        expect(mockReload).toHaveBeenCalled();
    });
});
