# Twitter Clone Frontend

Demo frontend for a Twitter/X inspired UI, built with Next.js. It includes auth screens, feed/profile/search/post pages, and uses static/mock data so the UI can be developed without a backend. Everything is structured for an easy swap to a real API.

## Tech stack

- Next.js
- TypeScript
- Tailwind

## Implementation notes

- App routes are under `src/app`, split into route groups: `src/app/(auth)` and `src/app/(ui)`.
- Main static/mock data is centralized in `src/data/user.ts` and `src/data/post.ts`, with shared types in `src/types/user.ts` and `src/types/post.ts`.
- Multiple pages/components consume this mock data directly.
- There is no API/service layer yet. Components render typed data directly, which keeps the structure simple to replace with real backend/API calls later.
- Relative post timestamps are formatted by `src/utils/format-relative.ts`.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

None are required to run the demo. If you add an API later, you'd typically add a base URL (and any secrets) via `.env`.

`.env*` is already in `.gitignore`.

## Limitations

- No backend/API integration (no persistence, fetching, or server-side data storage).
- Auth forms are UI-only and currently just navigate to `/home`.
- Create post / edit profile actions are local UI interactions and do not save changes.
- Dynamic routes like `post/[id]` and `[username]` currently render imported mock data rather than loading by route params.
- Search reads the `q` query param but displays repeated mock posts instead of real results.
