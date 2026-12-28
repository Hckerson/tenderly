import { describe, expect, it } from "vitest";
import { csvRecords, parseCsv } from "./csv.ts";
import { parseBatchResult } from "./geocode.ts";
import { obstetricCcns, selectHospitals, type PosRow } from "./select.ts";
import { centroidFor, parseGazetteer } from "./zip-centroids.ts";

const pos = (over: Partial<PosRow>): PosRow => ({
    PRVDR_NUM: "010001",
    FAC_NAME: "POS NAME",
    PRVDR_CTGRY_SBTYP_CD: "01",
    PGM_TRMNTN_CD: "00",
    OB_SRVC_CD: "1",
    PHNE_NUM: "3345550000",
    ST_ADR: "1 POS ST",
    CITY_NAME: "DOTHAN",
    STATE_CD: "AL",
    ZIP_CD: "36301",
    ...over,
});

describe("csv", () => {
    it("handles quotes, escaped quotes, commas and CRLF", () => {
        expect(parseCsv('a,"b, c","d ""e"""\r\n1,2,3')).toEqual([
            ["a", "b, c", 'd "e"'],
            ["1", "2", "3"],
        ]);
        expect(csvRecords("x,y\n1,2\n\n")).toEqual([{ x: "1", y: "2" }]);
    });
});

describe("obstetricCcns", () => {
    it("keeps active short-term and critical access hospitals with obstetric codes 1-3", () => {
        const rows = [
            pos({ PRVDR_NUM: "a" }),
            pos({
                PRVDR_NUM: "b",
                PRVDR_CTGRY_SBTYP_CD: "11",
                OB_SRVC_CD: "3",
            }),
            pos({ PRVDR_NUM: "closed", PGM_TRMNTN_CD: "01" }),
            pos({ PRVDR_NUM: "childrens", PRVDR_CTGRY_SBTYP_CD: "06" }),
            pos({ PRVDR_NUM: "none", OB_SRVC_CD: "0" }),
            pos({ PRVDR_NUM: "unknown", OB_SRVC_CD: "" }),
        ];
        expect([...obstetricCcns(rows)].sort()).toEqual(["a", "b"]);
    });
});

describe("selectHospitals", () => {
    it("unites both signals, prefers HGI details and matches coordinates by name and ZIP", () => {
        const result = selectHospitals({
            pos: [
                pos({ PRVDR_NUM: "010001" }),
                pos({
                    PRVDR_NUM: "010002",
                    FAC_NAME: "ONLY POS",
                    ZIP_CD: "36302",
                }),
            ],
            hgi: [
                {
                    "Facility ID": "010001",
                    "Facility Name": "Southeast Health",
                    Address: "1 HGI St",
                    "City/Town": "Dothan",
                    State: "AL",
                    "ZIP Code": "36301",
                    "Telephone Number": "(334) 793-8701",
                    "Emergency Services": "Yes",
                    "Meets criteria for birthing friendly designation": "Y",
                },
                {
                    "Facility ID": "030001",
                    "Facility Name": "Friendly Only",
                    Address: "9 Rd",
                    "City/Town": "Phoenix",
                    State: "AZ",
                    "ZIP Code": "85001",
                    "Telephone Number": "6025550000",
                    "Emergency Services": "No",
                    "Meets criteria for birthing friendly designation": "Y",
                },
            ],
            geocoded: [
                {
                    name: "SOUTHEAST HEALTH",
                    zip: "36301",
                    lat: "31.2",
                    lon: "-85.3",
                },
            ],
        });
        expect(result.map((h) => [h.ccn, h.confidence])).toEqual([
            ["010001", "both"],
            ["010002", "obstetric"],
            ["030001", "birthingFriendly"],
        ]);
        expect(result[0]).toMatchObject({
            name: "Southeast Health",
            phone: "3347938701",
            emergency: true,
            lat: 31.2,
            lon: -85.3,
        });
        expect(result[1]).toMatchObject({ name: "ONLY POS", lat: null });
    });
});

describe("geocoding fallbacks", () => {
    it("reads Census batch matches and skips misses", () => {
        const out = parseBatchResult(
            '"1","a","Match","Exact","x","-85.3,31.2","1","L"\n"2","b","No_Match"\n',
        );
        expect(out.get("1")).toEqual({ lat: 31.2, lon: -85.3 });
        expect(out.has("2")).toBe(false);
    });

    it("uses the ZIP centre, or the nearest ZIP with the same prefix", () => {
        const centroids = parseGazetteer(
            "GEOID|INTPTLAT|INTPTLONG\n00725|18.2|-66.0\n00727|18.3|-66.1\n",
        );
        expect(centroidFor("00725", centroids)).toEqual({
            lat: 18.2,
            lon: -66.0,
        });
        expect(centroidFor("00726", centroids)).toEqual({
            lat: 18.2,
            lon: -66.0,
        });
        expect(centroidFor("99999", centroids)).toBeUndefined();
    });
});
