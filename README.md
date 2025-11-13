# Elite Web

**Elite Africa** is a crypto-enabled bill payment platform.

This repository contains the **Vite + React (TypeScript)** frontend used by Elite Africa.

---

## 🚀 Quick Start

```bash
cd /home/yusuf/workspace/elite/elite-web
npm install
npm run dev
```

---

## 🧱 Prerequisites

* **Node.js** ≥ 24
* **npm**, or an alternative package manager (yarn/pnpm)

---

## 📜 Scripts

* `npm run dev` — Run the development server (Vite)
* `npm run build` — Build production assets (`tsc -b && vite build`)
* `npm run preview` — Preview the production build (Vite preview)
* `npm run lint` — Run ESLint across the project

---

## ⚙️ Environment Variables

Set these client-side variables in `.env` or your hosting environment:

| Variable                                | Description                                             | Example                   |
| --------------------------------------- | ------------------------------------------------------- | ------------------------- |
| `NEXT_PUBLIC_API_BASE_URL`              | Base API URL used by the app                            | `https://api.example.com` |
| `NEXT_PUBLIC_INTERSWITCH_CHECKOUT_URL`  | Interswitch inline checkout URL                         | —                         |
| `NEXT_PUBLIC_INTERSWITCH_MERCHANT_CODE` | Interswitch merchant code                               | —                         |
| `NEXT_PUBLIC_INTERSWITCH_PAY_ITEM_ID`   | Interswitch pay item ID                                 | —                         |
| `NEXT_PUBLIC_APP_ENV`                   | App environment (`development` | `production` | `test`) | `development`             |

> The app reads these client-side variables in `src/helpers/env.ts` and composes `apiBaseUrl` / `apiBaseUrlV2` from `NEXT_PUBLIC_API_BASE_URL`.

---

## 📂 Folder Structure (High Level)

```bash
index.html        # Vite entry
src/              # Application source
  ├── api/         # Client API wrappers and serverless helpers
  ├── components/  # React components and UI building blocks
  │   ├── icons/      # SVG icon components
  │   ├── modal/      # Modal/dialog components
  │   ├── pay/        # Payment-specific components
  │   └── ui/         # Design system primitives (buttons, inputs, dialogs, etc.)
  ├── config/      # Runtime config helpers
  ├── constants/   # Shared constants
  ├── contexts/    # React context providers
  ├── data/        # Static data and chart fixtures
  ├── helpers/     # Utility helpers (including env.ts)
  ├── hooks/       # Custom React hooks
  ├── layouts/     # Page layouts
  ├── lib/         # Small libraries/utilities
  ├── pages/       # Route pages (auth, dashboard, home, history, etc.)
  ├── providers/   # Query providers and app-level providers
  ├── routes/      # App route config
  └── types/       # TypeScript types
```

---

## 🧩 Notes & Next Steps

* The project is scaffolded with **Vite + React + TypeScript** and uses **Tailwind CSS**.
* Key third-party libraries:
  `wagmi`, `viem`, `@tanstack/react-query`, `recharts`, `zod`.
* To run against a local API, set
  `NEXT_PUBLIC_API_BASE_URL=http://localhost:3000`.
* Before production deployment, ensure all `NEXT_PUBLIC_*` environment variables are configured in your hosting platform or CI pipeline.

---

## 🤝 Contributing / Development Workflow

* Create feature branches from `main`.
* Keep changes small and focused.
* Run `npm run lint` before opening a pull request (PR).
