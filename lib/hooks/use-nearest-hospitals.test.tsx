import { act, renderHook } from "@testing-library/react-native";
import { MARKET_PACKS } from "@/lib/market/packs";
import { useNearestHospitals } from "./use-nearest-hospitals";

const dallas = { coords: { latitude: 32.7767, longitude: -96.797 } };

const mockPermission = jest.fn<Promise<{ granted: boolean }>, []>();
const mockLastKnown = jest.fn<Promise<typeof dallas | null>, []>();
const mockCurrent = jest.fn<Promise<typeof dallas>, []>();

jest.mock("expo-location", () => ({
    Accuracy: { Low: 2 },
    requestForegroundPermissionsAsync: () => mockPermission(),
    getLastKnownPositionAsync: () => mockLastKnown(),
    getCurrentPositionAsync: () => mockCurrent(),
}));

describe("useNearestHospitals", () => {
    beforeEach(() => {
        mockPermission.mockReset();
        mockLastKnown.mockReset();
        mockCurrent.mockReset();
    });

    it("lists the nearest labour-and-delivery hospitals after permission", async () => {
        mockPermission.mockResolvedValue({ granted: true });
        mockLastKnown.mockResolvedValue(null);
        mockCurrent.mockResolvedValue(dallas);
        const { result } = await renderHook(() =>
            useNearestHospitals(MARKET_PACKS.us),
        );
        await act(() => result.current.locate());
        const state = result.current.state;
        expect(state.status).toBe("ready");
        if (state.status === "ready") {
            expect(state.results).toHaveLength(5);
            expect(state.results[0]?.hospital.state).toBe("TX");
        }
    });

    it("stops at a denied permission without reading location", async () => {
        mockPermission.mockResolvedValue({ granted: false });
        const { result } = await renderHook(() =>
            useNearestHospitals(MARKET_PACKS.us),
        );
        await act(() => result.current.locate());
        expect(result.current.state.status).toBe("denied");
        expect(mockLastKnown).not.toHaveBeenCalled();
    });

    it("never asks for location in a pack without hospital data", async () => {
        const { result } = await renderHook(() =>
            useNearestHospitals(MARKET_PACKS.intl),
        );
        await act(() => result.current.locate());
        expect(result.current.state.status).toBe("unsupported");
        expect(mockPermission).not.toHaveBeenCalled();
    });
});
