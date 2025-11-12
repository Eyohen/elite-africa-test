# Elite Web (React migration)

This folder contains a minimal Vite + React (TypeScript) scaffold and a first-pass migration of frontend files from the original Next.js app. The Next.js API routes in `../` are left untouched and the React app should call them at runtime.

Quick start (fish shell):

```fish
cd web-react
npm install
npm run dev
```

What I migrated so far:
- Vite React scaffold with TypeScript
- Global CSS (copied from `app/globals.css`) and Tailwind setup
- Header (`Header2`) and `Home` page skeleton
- Minimal `Coinley` stub context so UI compiles
- Placeholder components for `BuyTabs` and `BillPaymentDialog`

Next steps I can do:
- Migrate components under `components/` and `lib/` fully
- Replace stubs with real hooks and `wagmi` integration
- Wire up API base URL via environment variables

If you want me to continue, say "Continue migration" and I'll proceed with migrating `components/` and `lib/` files next.