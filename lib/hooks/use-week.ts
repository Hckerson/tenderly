import { useMemo } from "react";
import type { IsoDate } from "@/lib/pregnancy/calendar";
import { localToday } from "@/lib/pregnancy/calendar";
import type { MarketPack } from "@/lib/market/packs";
import { weekView, type WeekView } from "@/lib/pregnancy/week-view";

export const useWeek = (
    pack: MarketPack,
    dueDate: IsoDate,
    today: IsoDate = localToday(),
): WeekView =>
    useMemo(() => weekView(pack, dueDate, today), [pack, dueDate, today]);
