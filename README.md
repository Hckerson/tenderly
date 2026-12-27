# Tenderly

A pregnancy support and doctor consultation app built with Expo SDK 58 (React Native 0.88, New Architecture), rebuilt on the expo-setup starter.

## Getting started

```bash
pnpm install
pnpm styles:types
pnpm android   # dev build on the Android emulator; iOS builds run in EAS cloud
```

Scripts: `pnpm start` · `pnpm android` · `pnpm build` (expo export, the build check) · `pnpm type-check` · `pnpm lint` · `pnpm test` (Vitest then Jest) · `pnpm test:unit` · `pnpm test:native` · `pnpm test:related <files>` · `pnpm test:e2e` (Maestro) · `pnpm format` · `pnpm styles:types` · `pnpm resources`.

## Architecture

Lint enforces the conventions, including no code comments, file size, the storage boundary, safe IDs and the banned primitive bases. `docs/stack.md` records every dependency and why; `tools/stack/stack-record.test.ts` fails when one is missing.

| Path | What |
| --- | --- |
| `app/` | Expo Router routes; `+native-intent.tsx` validates deep links |
| `components/` | Providers; `ui/` primitives and screen sections |
| `lib/storage/` | MMKV (validated) and secure store |
| `lib/query/` | TanStack Query client and opt-in persistence |
| `lib/linking/` | Deep-link validation |
| `styles/` | `tokens.css` (light and dark) and `global.css` (Tailwind names for Uniwind) |
| `tools/` | Custom ESLint rules, stack and ledger guards, test routing |
| `.maestro/` | End-to-end flows, run in CI on an Android emulator |

The backend, sync, API contract and telemetry layers wait for Tenderly's backend decision.

## Building

iOS builds run in EAS cloud (`eas build -p ios`); Android builds locally or in EAS. `android/` and `ios/` are generated from `app.config.ts`.

## License

See `LICENCE`.
