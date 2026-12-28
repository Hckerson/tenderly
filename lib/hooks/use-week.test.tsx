import { renderHook } from "@testing-library/react-native";
import { MARKET_PACKS } from "@/lib/market/packs";
import { useWeek } from "./use-week";

describe("useWeek", () => {
    it("returns the week view for the due date and day", async () => {
        const { result } = await renderHook(() =>
            useWeek(MARKET_PACKS.us, "2026-10-08", "2026-05-21"),
        );
        expect(result.current.week).toBe(20);
        expect(result.current.trimester).toBe(2);
    });

    it("keeps the same view object while inputs are unchanged", async () => {
        const { result, rerender } = await renderHook(() =>
            useWeek(MARKET_PACKS.us, "2026-10-08", "2026-05-21"),
        );
        const first = result.current;
        await rerender({});
        expect(result.current).toBe(first);
    });
});
