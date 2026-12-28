# Stack record

Every package in `package.json` has a row here, and `tools/stack/stack-record.test.ts` fails when one is missing. A package joins through the `stackcraft` skill: ranked on merit against two to four real candidates, with sources. A tool's, template's or registry's default is never the reason.

Tenderly was rebuilt on the expo-setup starter on 2026-12-27 (`docs/owner-decisions.md`), so the starter's approved stack (expo-setup wave A, 2026-12-21) is the base. Versions match the starter's `npm view` check of 2026-12-22. The backend-bound packages are held as `proposed` until Tenderly's backend is chosen.

| Status      | Meaning                                                                         |
| ----------- | ------------------------------------------------------------------------------- |
| `chosen`    | Picked through stackcraft; the decision names the runners-up                    |
| `proposed`  | Ranked through stackcraft, waiting for the owner's approval; not installed      |
| `platform`  | Comes with the stack itself (Expo SDK, React Native, React, TypeScript)         |
| `unaudited` | In the repo with no recorded merit decision; audit before relying on it further |
| `rejected`  | Ranked through stackcraft and lost; lint bans it where it can                   |
| `replace`   | Installed, audited, and lost; the winner waits for the owner's approval to swap |

| Package | Job | Status | Decision |
| --- | --- | --- | --- |
| `expo` | Framework (SDK 58, New Architecture) | `chosen` | 2026-12-21 wave A, over Flutter, Compose Multiplatform, native, Capacitor and MAUI: the only option that reuses strict TS, lint, Zod, `lib/contract` and TanStack Query, with iOS builds in EAS cloud from the Intel Mac; 58.1.4. Move to SDK 59 in early January |
| `react-native` | Native UI runtime | `platform` | 0.88.2, the version SDK 58 bundles |
| `react` | UI runtime | `platform` | 19.3.0, the version SDK 58 bundles |
| `expo-router` | Navigation (file routes, deep links) | `chosen` | 2026-12-21 wave A, over React Navigation alone: typed file routes and `+native-intent` for validated deep links; ~58.1.1 |
| `@expo/ui` | Native SwiftUI / Compose controls where a platform control beats an own primitive | `chosen` | 2026-12-21 wave A: the React Native primitive base beside own primitives on RN core; Base UI is web-only; ~58.2.0 |
| `@expo/log-box` | Expo Router peer | `platform` | ~58.0.16, required peer of expo-router |
| `@expo/metro-runtime` | Expo Router peer | `platform` | ~58.0.19, required peer of expo-router |
| `expo-constants` | Expo Router peer | `platform` | ~58.0.16 |
| `expo-linking` | Expo Router peer | `platform` | ~58.0.17 |
| `expo-status-bar` | Status bar style | `platform` | ~58.0.6 |
| `react-native-screens` | Expo Router peer | `platform` | ~4.31.0 |
| `react-native-safe-area-context` | Expo Router peer, safe areas | `platform` | ~5.11.1 |
| `@babel/runtime` | Babel helpers that babel-preset-expo injects into project files | `platform` | 2026-12-22: 7.29.20, the version Expo's toolchain already resolves; declared directly because pnpm's isolated layout does not expose a transitive copy to project files (Jest failed with `Cannot find module '@babel/runtime/helpers/interopRequireDefault'`) |
| `expo-crypto` | `randomUUID()` for row ids (Hermes has no `crypto.randomUUID`) | `platform` | 2026-12-22: ~58.0.9; added beside the wave A list because the safe-ID rule needs a UUID source on device and Expo SDK 58 installs no global polyfill |
| `uniwind` | Tailwind 4 bindings for React Native | `chosen` | 2026-12-21 wave A, over NativeWind 5 (still rc): build-time styles and Tailwind 4 `@theme`; 1.14.1 |
| `tailwindcss` | Utility CSS compiled by Uniwind | `platform` | 4.3.5 |
| `@tanstack/react-query` | Online-only server reads | `chosen` | 2026-12-21 wave A; persists only queries that opt in with `meta.persist` (never PowerSync-owned data) to MMKV through its own `dehydrate` / `hydrate`; 5.108.9 |
| `@powersync/react-native` | Offline sync: owns synced tables | `proposed` | Held 2026-12-27 until Tenderly's backend, real-time and encrypted local database are chosen (`docs/owner-decisions.md`). Starter decision: 2026-12-21 wave A, over expo-sqlite + hand-written sync: conflict-free upload queue and streaming download; 2.4.4. Uses the `Authenticator` + `MutationUploader` connect API (the backend connector is marked for deprecation) |
| `@op-engineering/op-sqlite` | SQLite engine under PowerSync | `chosen` | 2026-12-27 stackcraft for B29 (owner): op-sqlite 19.1.1 with SQLCipher, over expo-sqlite (out-of-support OpenSSL on Android, open reopen bug #48999, no PowerSync path), Couchbase Lite and MMKV with a key |
| `@powersync/drizzle-driver` | Drizzle over PowerSync | `proposed` | Held 2026-12-27 until Tenderly's backend, real-time and encrypted local database are chosen (`docs/owner-decisions.md`). Starter decision: 2026-12-21 wave A: one client schema (`DrizzleAppSchema`) for tables and typed queries; 0.8.0 (beta) |
| `drizzle-orm` | Typed SQL for synced tables | `chosen` | 2026-12-27 stackcraft for B29 (owner): typed queries and migrations over op-sqlite; Kysely and raw SQL with Zod not ranked separately |
| `drizzle-kit` | Migration generator for the Drizzle schema (dev) | `chosen` | 2026-12-27, Drizzle's own CLI, taken with the Drizzle pick for B29; SQL bundled by an owned `tools/` script instead of a Babel inline-import plugin; esbuild build scripts allowed (owner) |
| `react-native-worklets` (pnpm override, not a direct dependency) | Optional peer of `@expo/ui`, held to SDK 58's bundled version | `platform` | 2026-12-28: pinned to 0.13.3 (Expo SDK 58 `bundledNativeModules.json`); pnpm had auto-installed 0.15.0, whose new `WORKLETS_STABLE_API_TARGET` requirement broke `expo-modules-core` 58.2.4's native build. Drop the override when the SDK moves |
| `react-native-reanimated` (pnpm override, not a direct dependency) | Optional peer pulled through `expo-router`, held to SDK 58's bundled version | `platform` | 2026-12-28: pinned to 4.7.1 (SDK 58); pnpm had auto-installed 4.9.0, which demands Worklets 0.15 and fails the build against SDK 58's 0.13.3. Drop when the SDK moves |
| `react-native-gesture-handler` (pnpm override, not a direct dependency) | Optional peer pulled through `expo-router`, held to SDK 58's bundled version | `platform` | 2026-12-28: pinned to 3.3.0 (SDK 58 `~3.3.0`); pnpm had auto-installed 3.5.2. Drop when the SDK moves |
| `react-native-mmkv` | Key-value storage (preferences, persisted query cache) | `chosen` | 2026-12-21 wave A, over AsyncStorage: synchronous and faster; 4.3.2 |
| `react-native-nitro-modules` | MMKV 4 native bridge | `platform` | 0.37.2, required peer of react-native-mmkv 4 |
| `expo-secure-store` | Secrets (access token) | `chosen` | 2026-12-21 wave A: Keychain / Keystore; ~58.0.4 |
| `zod` | Validation at every boundary (env, API, storage, sync, deep links) | `chosen` | 2026-12-21 wave A, same pick as next-setup; 4.6.7 |
| `expo-updates` | Over-the-air updates (EAS Update) | `chosen` | 2026-12-21 wave A, over Bitrise CodePush; ~58.0.24. Re-ranked for Tenderly 2026-12-27 (runners-up: xprem self-hosted, Hot Updater, Bitrise CodePush); EAS Update free tier, unsigned (owner); signing on the Production plan or xprem is the upgrade path |
| `expo-dev-client` | Development builds | `chosen` | 2026-12-21 wave A; ~58.0.23 |
| `expo-observe` | Startup and screen metrics over OTLP to the infra-setup Collector | `proposed` | Held 2026-12-27 until Tenderly's backend, real-time and encrypted local database are chosen (`docs/owner-decisions.md`). Starter decision: 2026-12-21 wave A; consent `not-granted` by default until the user opts in; network traces off; 58.1.2 |
| `@opentelemetry/api` | Spans around sync uploads | `proposed` | Held 2026-12-27 until Tenderly's backend, real-time and encrypted local database are chosen (`docs/owner-decisions.md`). Starter decision: 2026-12-21 wave A; 1.10.0. No tracer provider is registered yet, so spans are no-ops until one is |
| `eas-cli` | EAS builds (iOS in the cloud), submit, update | `chosen` | 2026-12-21 wave A, over Codemagic; 28.5.0 |
| `typescript7` | Type-check only (`pnpm type-check`), the TypeScript 7 native compiler | `chosen` | Same pick as next-setup, installed as the alias `npm:typescript@7.1.2` |
| `typescript` | Language, editor and lint | `platform` | 6.0.3, the ceiling typescript-eslint supports |
| `@types/node` | Node types for tools and config | `platform` | 22.20.8 |
| `@types/react` | React types | `platform` | 19.3.4 |
| `@types/jest` | Jest globals | `platform` | 30.0.0 |
| `eslint` | Lint | `chosen` | 2026-12-21 wave A: composed flat config, not `eslint-config-expo`; 10.17.0 |
| `typescript-eslint` | Lint (strict type-checked) | `chosen` | 2026-12-21 wave A; 8.77.0 |
| `@typescript-eslint/utils` | Custom rules in `tools/eslint` | `chosen` | Same pick as next-setup; 8.77.0 |
| `@typescript-eslint/rule-tester` | Custom rule tests | `chosen` | Same pick as next-setup; 8.77.0 |
| `eslint-plugin-react-hooks` | Hooks rules and the React Compiler checks | `chosen` | 2026-12-21 wave A; 7.1.1 |
| `@eslint-react/eslint-plugin` | React rules for React 19 | `chosen` | 2026-12-21 wave A, over eslint-plugin-react (peers ESLint 9); 5.30.9 |
| `eslint-plugin-expo` | Expo env-var rules | `chosen` | 2026-12-21 wave A; 1.2.1 |
| `eslint-plugin-import-x` | Import hygiene | `chosen` | 2026-12-21 wave A, over eslint-plugin-import (peers ESLint 9); 4.20.4 |
| `prettier` | Formatting | `chosen` | Same pick as next-setup; 3.10.3 |
| `prettier-plugin-tailwindcss` | Class order | `chosen` | Same pick as next-setup; 0.8.1 |
| `jest` | Tests for React Native code | `chosen` | 2026-12-21 wave A: jest-expo is the supported RN preset; 30.5.2 |
| `jest-expo` | Jest preset for Expo | `chosen` | 2026-12-21 wave A; ~58.0.17 |
| `@react-native/jest-preset` | jest-expo peer | `platform` | 0.88.2, required peer of jest-expo 58 |
| `@testing-library/react-native` | Component tests | `chosen` | 2026-12-21 wave A; 14.1.1 |
| `test-renderer` | Testing Library peer | `platform` | 1.3.3, required peer of @testing-library/react-native 14 (`^1.0.0`); 1.3.4 (2026-12-22) is inside pnpm's 24-hour `minimumReleaseAge` window |
| `vitest` | Tests for `lib/` and `tools/` (node) | `chosen` | Same pick as next-setup; 5.1.2 |
| `react-native-svg` | Vector marks (generated owned components) | `chosen` | 2026-12-27 stackcraft, over `expo-image` (system SVG decoder on iOS, hex-only recolour, async first frame), `react-native-svg-transformer` (expo/metro env inlining bug #501, svgr 2023) and `react-native-nano-icons` (gradients unverified); 15.16.x, the version SDK 58 bundles |
| `svgo` | Clean and optimise SVGs before component generation (dev) | `chosen` | 2026-12-27 with `react-native-svg`, over `@svgr/cli` (last release 2023-08); 4.1.0 |
| `expo-checkbox` | Checkbox | `rejected` | 2026-12-27 stackcraft: deprecated in SDK 59, fixed white tick image, 20px box with no label; lost to an own `Pressable` checkbox |
| `@react-native-community/checkbox` | Checkbox | `rejected` | 2026-12-27 stackcraft: iOS through the interop layer, circle by default; lost to an own `Pressable` checkbox |
| `expo-image` | Images | `rejected` | 2026-12-27 stackcraft: lost to `react-native-svg` for marks and RN core `Image` for local PNGs |
| `react-native-svg-transformer` | SVG imports | `rejected` | 2026-12-27 stackcraft: breaks env inlining in `expo export` (#501); lost to generated components |
| `expo-font` | Builds the owned Public Sans files into the app (config plugin) | `chosen` | 2026-12-27 stackcraft, over the same plugin on `@expo-google-fonts/public-sans` (3 MB package for 3 files, a node_modules path in the build), a variable font (Android 7 to 9 fallback unverified) and runtime `useFonts` (system-font flash); ~58.0.12 |
| `expo-splash-screen` | Native launch screen, light and dark, hidden after the splash route draws | `chosen` | 2026-12-27 stackcraft, over `react-native-bootsplash` (dark mode behind a paid key, loses expo-router's error-path hide) and an owned plugin; ~58.0.16 |
| `feather-icons` | Feather SVG source for generated icon components (dev) | `chosen` | 2026-12-27 stackcraft, over `@react-native-vector-icons/feather` (whole icon font for 4 glyphs) and `@expo/vector-icons` (Expo plans to deprecate it); 4.29.2 |
| `expo-location` | Foreground location for nearest labour-and-delivery hospitals (no geofence) | `chosen` | 2026-12-27 stackcraft for B15 (owner) |
| `expo-maps` | "Show on map" for nearby hospitals after consent | `chosen` | 2026-12-27 stackcraft for B15 (owner), over react-native-maps (outside the SDK's versioning), MapLibre with a bundled basemap (size, tile pipeline) and @rnmapbox/maps (token, telemetry); SDK 58 stability unverified |
| `react-native-maps` | Maps | `rejected` | 2026-12-27 lost to expo-maps for B15 |
| `@rnmapbox/maps` | Maps | `rejected` | 2026-12-27 lost to expo-maps for B15 |
| `react-native-map-link` | Directions handoff | `rejected` | 2026-12-27 lost to owned destination-only links (needs installed-app queries) |
| Kingfisher (CI binary, not an npm package) | Secret scanning gate in CI | `chosen` | 2026-12-27 stackcraft, over Betterleaks (fewer rules, v2 new), TruffleHog (live verification sends secrets out; Action pulls a mutable image tag) and Gitleaks (security patches only); v2.25.0, attestation-verified; GitHub secret scanning and push protection alongside |
| `@expo-google-fonts/public-sans` | Public Sans files | `rejected` | 2026-12-27 stackcraft: lost to owned TTFs under the expo-font plugin |
| `@expo/vector-icons` | Icons | `rejected` | 2026-12-27 stackcraft: Expo plans to deprecate it, pop-in without preload, ships ledger-banned FontAwesome; lost to generated Feather components |
| `@react-native-vector-icons/feather` | Icons | `rejected` | 2026-12-27 stackcraft: whole font for 4 glyphs; lost to generated Feather components on react-native-svg |
| `react-native-vector-icons` | Icons | `rejected` | 2026-12-27 stackcraft: superseded by per-set packages; lost to generated Feather components |
| `react-native-bootsplash` | Launch screen | `rejected` | 2026-12-27 stackcraft: lost to `expo-splash-screen` |
| `nativewind` | Tailwind for React Native | `rejected` | 2026-12-21 wave A: v5 still rc; lost to Uniwind |
| `@react-native-async-storage/async-storage` | Key-value storage | `rejected` | 2026-12-21 wave A: lost to MMKV |
| `expo-sqlite` | SQLite | `rejected` | 2026-12-21: PowerSync v2 has no adapter for it; op-sqlite wins |
| `@rn-primitives/*` | Primitives | `rejected` | 2026-12-21 wave A: pulls Radix; banned by lint with `react-native-reusables` |
| `eslint-config-expo` | Lint preset | `rejected` | 2026-12-21 wave A: a composed flat config keeps each plugin pinned and auditable |

## Tools outside package.json

| Tool | Job | Status | Decision |
| --- | --- | --- | --- |
| Maestro 2.14.0 | End-to-end flows in `.maestro/` | `chosen` | 2026-12-21 wave A, over Detox: YAML flows, no native test harness; a binary, installed by the CI `maestro` job (`MAESTRO_VERSION`), not locally |
| EAS Build | iOS and Android builds | `chosen` | 2026-12-21 wave A: iOS builds only in EAS cloud (the Intel Mac cannot run Xcode 27); 15 iOS + 15 Android free builds a month |
