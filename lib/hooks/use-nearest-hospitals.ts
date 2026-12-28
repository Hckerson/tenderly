import * as Location from "expo-location";
import { useCallback, useState } from "react";
import {
    LAST_KNOWN_LOCATION_MAX_AGE,
    NEAREST_HOSPITAL_COUNT,
} from "@/lib/constants";
import { usHospitals } from "@/lib/data/us-hospitals";
import {
    nearestHospitals,
    type HospitalDistance,
    type Point,
} from "@/lib/hospitals/nearest";
import type { MarketPack } from "@/lib/market/packs";

export type NearestState =
    | { status: "idle" | "locating" | "denied" | "unsupported" | "failed" }
    | { status: "ready"; results: HospitalDistance[]; dataDate: string };

const currentPoint = async (): Promise<Point> => {
    const last = await Location.getLastKnownPositionAsync({
        maxAge: LAST_KNOWN_LOCATION_MAX_AGE,
    });
    const position =
        last ??
        (await Location.getCurrentPositionAsync({
            accuracy: Location.Accuracy.Low,
        }));
    return { lat: position.coords.latitude, lon: position.coords.longitude };
};

export const useNearestHospitals = (pack: MarketPack) => {
    const [state, setState] = useState<NearestState>({
        status: pack.facilitySource === null ? "unsupported" : "idle",
    });

    const locate = useCallback(async () => {
        if (pack.facilitySource === null) return;
        setState({ status: "locating" });
        const permission = await Location.requestForegroundPermissionsAsync();
        if (!permission.granted) {
            setState({ status: "denied" });
            return;
        }
        try {
            const file = usHospitals();
            const results = nearestHospitals(
                file.hospitals,
                await currentPoint(),
                NEAREST_HOSPITAL_COUNT,
            );
            setState({ status: "ready", results, dataDate: file.dataDate });
        } catch {
            setState({ status: "failed" });
        }
    }, [pack.facilitySource]);

    return { state, locate };
};
