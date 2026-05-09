# TurboRepo Next Native

A high-performance, developer-first monorepo template featuring **Next.js 16** for Web and **Expo 55** for Mobile, powered by **TurboRepo** and **pnpm**.

[![Turbo](https://img.shields.io/badge/Turbo-2.9.9-000000?style=for-the-badge&logo=turborepo)](https://turbo.build/)
[![Next.js](https://img.shields.io/badge/Next.js-16.2.5-000000?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![Expo](https://img.shields.io/badge/Expo-55.0.0-000000?style=for-the-badge&logo=expo)](https://expo.dev/)
[![pnpm](https://img.shields.io/badge/pnpm-10.33.0-F69220?style=for-the-badge&logo=pnpm)](https://pnpm.io/)
[![Oxlint](https://img.shields.io/badge/Oxlint-1.63.0-5E9ED6?style=for-the-badge&logo=rust)](https://oxc.rs/docs/guide/usage/linter.html)

---

## Features

- **Blazing Fast Linting**: Replaced ESLint with **Oxlint** for 50-100x faster linting powered by Rust.
- **Universal Components**: Shared UI components across Web and Mobile via `@repo/ui`.
- **Modern Stack**: Built with Next.js 16 (App Router) and Expo 55 (React Native).
- **Workspace Optimized**: Managed by pnpm with strict dependency control and lightning-fast installations.
- **Type Safe**: Unified TypeScript configurations shared across all projects.

---

## Project Structure

```text
.
├── apps/
│   ├── web/          # Next.js 16 Web Application
│   └── mobile/       # Expo 55 / React Native Mobile Application
├── packages/
│   ├── ui/           # Shared UI component library
│   ├── config-lint/  # Shared Oxlint configurations (formerly config-eslint)
│   └── config-ts/    # Shared TypeScript configurations
└── turbo.json        # TurboRepo build pipeline configuration
```

---

## Getting Started

### 1. Installation

```bash
pnpm install
```

### 2. Development

Run both Web and Mobile apps in parallel:

```bash
pnpm dev
```

### 3. Individual Commands

| Command | Action |
| :--- | :--- |
| `pnpm dev --filter @repo/web` | Start only the Web app |
| `pnpm dev --filter @repo/mobile` | Start only the Mobile app |
| `pnpm lint` | Run Oxlint across the entire monorepo |
| `pnpm type-check` | Run Type checking |

---

## Deployment

### Web (Next.js)
Optimized for Vercel. Connect your repository and it will automatically detect the TurboRepo setup.

### Mobile (Expo)
Managed by EAS.
```bash
cd apps/mobile
eas build
```

---

<div align="center">
  <sub>Built with by <a href="https://github.com/Its-Satyajit">Satyajit</a></sub>
</div>
