import type { ConfigContext, ExpoConfig } from "expo/config";
import {
    APP_NAME,
    APP_SCHEME,
    DEFAULT_UPDATE_CHANNEL,
    LOCATION_PERMISSION_COPY,
} from "./lib/constants.ts";
import { withThirdPartySqlite } from "./plugins/with-third-party-sqlite.ts";

const BUNDLE_ID = "com.hckerson.tenderly";

const EAS_PROJECT_ID = "3cd31f9b-7396-4af8-80bb-502fb7445975";

const ADAPTIVE_ICON_BACKGROUND = "#E6F4FE";

export default ({ config }: ConfigContext): ExpoConfig =>
    withThirdPartySqlite({
        ...config,
        name: APP_NAME,
        slug: "tenderly",
        scheme: APP_SCHEME,
        version: "0.1.0",
        orientation: "portrait",
        icon: "./assets/images/icon.png",
        userInterfaceStyle: "automatic",
        runtimeVersion: { policy: "fingerprint" },
        ios: { bundleIdentifier: BUNDLE_ID, supportsTablet: true },
        android: {
            package: BUNDLE_ID,
            allowBackup: false,
            predictiveBackGestureEnabled: false,
            adaptiveIcon: {
                backgroundColor: ADAPTIVE_ICON_BACKGROUND,
                foregroundImage: "./assets/images/android-icon-foreground.png",
                backgroundImage: "./assets/images/android-icon-background.png",
                monochromeImage: "./assets/images/android-icon-monochrome.png",
            },
        },
        updates: {
            url: `https://u.expo.dev/${EAS_PROJECT_ID}`,
            checkAutomatically: "ON_LOAD",
            requestHeaders: { "expo-channel-name": DEFAULT_UPDATE_CHANNEL },
        },
        plugins: [
            "expo-router",
            "expo-secure-store",
            "expo-maps",
            [
                "expo-location",
                {
                    locationWhenInUsePermission: LOCATION_PERMISSION_COPY,
                    isIosBackgroundLocationEnabled: false,
                    isAndroidBackgroundLocationEnabled: false,
                    isAndroidForegroundServiceEnabled: false,
                },
            ],
        ],
        experiments: { typedRoutes: true },
        extra: { eas: { projectId: EAS_PROJECT_ID } },
    });
