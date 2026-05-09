# TurboRepo — Next.js + React Native

A minimal monorepo powered by **Turborepo 2**, featuring a **Next.js 15** web app and a **React Native / Expo** mobile app with shared packages and the **Oxc toolchain** for linting.

## What's inside

```text
apps/
  web/        → Next.js 15 (App Router, TypeScript)
  mobile/     → React Native via Expo 53 + expo-router

packages/
  ui/                  → Shared component library
  config-typescript/   → Shared tsconfig presets (base, nextjs, react-native)
  config-eslint/       → Shared oxlint configs (base, next, react-native)
```

## Toolchain

| Tool | Purpose |
| :--- | :--- |
| [Turborepo](https://turbo.build) | Task orchestration & caching |
| [Next.js 15](https://nextjs.org) | Web app (App Router) |
| [Expo 53](https://expo.dev) + expo-router | React Native app |
| [TypeScript 5](https://typescriptlang.org) | Type safety across all packages |
| [oxlint](https://oxc.rs/docs/guide/usage/linter.html) | Fast Rust-based linting (Oxc toolchain) |

## Getting started

```bash
pnpm install
pnpm dev         # starts both web (port 3000) and mobile (Expo)
```

### Individual apps

```bash
# web only
cd apps/web && pnpm dev

# mobile only
cd apps/mobile && pnpm dev
```

## Linting (oxlint)

```bash
pnpm lint                  # lint all packages via turbo
oxlint -c .oxlintrc.json . # run from repo root directly
```

## Type-checking

```bash
pnpm type-check   # runs tsc --noEmit across all packages via turbo
```

## Build

```bash
pnpm build        # builds all apps (Next.js builds; mobile uses EAS)
```
