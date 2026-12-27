export const APP_NAME = "Tenderly";

export const APP_SCHEME = "tenderly";

export const ROUTES = {
    home: "/",
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];

export const QUERY_STALE_TIME = 60 * 1000;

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
} as const;

export const APP_TEST_IDS = {
    root: "app-root",
} as const;
