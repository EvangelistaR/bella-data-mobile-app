# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

See `AGENTS.md` for the project rules (Expo docs lookup, `expo install`, CNG, Expo Router conventions). Key points: Expo SDK 58 — fetch versioned docs (`https://docs.expo.dev/versions/v58.0.0/`) rather than relying on memory; run lint and typecheck before declaring a task done.

## Commands

The project uses npm (`package-lock.json`), so use `npx`, not `bunx`.

```bash
npx expo start            # dev server (also: npm run ios | android | web)
npx expo lint             # lint (npm run lint)
npx tsc --noEmit          # typecheck
npx expo install <pkg>    # add dependencies (SDK-compatible versions)
npx expo-doctor           # diagnose dependency/config issues
npm run reset-project     # moves starter code to example/ and blanks src/app (destructive to the starter)
```

There is no test runner configured.

## Architecture

- Starter from `create-expo-app`, TypeScript strict, path alias `@/*` → `src/*` (and `@/assets/*` → `assets/*`).
- `app.json` enables `typedRoutes` and `reactCompiler` (avoid manual `useMemo`/`useCallback` memoization), and web `output: "server"` (server rendering for web).
- No `ios/` or `android/` directories (Continuous Native Generation) — configure native behavior via `app.json`/config plugins.
- **Routing**: Expo Router in `src/app/`. `_layout.tsx` wraps everything in a React Navigation `ThemeProvider` (from `expo-router`), the `AnimatedSplashOverlay`, and `AppTabs`. Tab screens: `index.tsx`, `explore.tsx`.
- **Tabs**: `src/components/app-tabs.tsx` uses `expo-router/native-tabs` (`NativeTabs.Trigger` names must match route filenames). `app-tabs.web.tsx` is the web variant.
- **Platform splits**: files use `.web.ts(x)` suffixes for web-specific implementations (`app-tabs`, `animated-icon`, `use-color-scheme`); keep the same exports in both variants.
- **Theming**: `src/constants/theme.ts` defines `Colors` (light/dark), `Fonts`, and spacing; consume via `useTheme()` (`src/hooks/use-theme.ts`) and the `ThemedText`/`ThemedView` components rather than reading the color scheme directly. `theme.ts` also imports `@/global.css`.
