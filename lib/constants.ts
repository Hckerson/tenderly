export const APP_NAME = "Tenderly";

export const APP_SCHEME = "tenderly";

export const LOCATION_PERMISSION_COPY =
    "Tenderly uses your location only on this phone to list the nearest hospitals with labour and delivery care.";

export const ROUTES = {
    home: "/",
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];

export const QUERY_STALE_TIME = 60 * 1000;

export const UPDATE_CHECK_INTERVAL = 15 * 60 * 1000;

export const NEAREST_HOSPITAL_COUNT = 5;

export const LAST_KNOWN_LOCATION_MAX_AGE = 10 * 60 * 1000;

export const DEFAULT_UPDATE_CHANNEL = "preview";

export const QUERY_PERSIST_MAX_AGE = 24 * 60 * 60 * 1000;

export const QUERY_PERSIST_THROTTLE = 1000;

export const STORAGE_IDS = {
    queryCache: "query-cache",
    preferences: "preferences",
} as const;

export const STORAGE_KEYS = {
    queryCache: "tanstack-query",
} as const;

export const SECURE_KEYS = {
    accessToken: "access-token",
    databaseKey: "database-key",
} as const;

export const DATABASE_NAME = "tenderly.db";

export const DATABASE_KEY_BYTES = 32;

export const APP_TEST_IDS = {
    root: "app-root",
} as const;
