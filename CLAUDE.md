# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Scribe — a demo AI scribing app that records veterinary/medical consultations, transcribes them live via Deepgram, and generates structured clinical (SOAP) notes. Personal portfolio project. Next.js 14 App Router, NextAuth v5, Prisma/PostgreSQL, Redux Toolkit, NextUI + Tailwind.

## Commands

Package manager is Yarn (`yarn.lock` is authoritative; ignore `package-lock.json` if both are present).

```bash
yarn dev              # start dev server (localhost:3000)
yarn build             # production build
yarn start             # run production build
yarn lint              # next lint
yarn prisma            # regenerate Prisma client after schema changes
yarn prisma-migrate    # dotenv -e .env.local -- npx prisma migrate dev
docker compose up -d   # start local Postgres 16 (db "ai_scribe", port 5432)
```

There is no test suite in this repo currently.

Local setup requires `.env.local` (copy from `.env`/`example.env`) with `DATABASE_URL`, `AUTH_SECRET`, `GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET`, `DEEPGRAM_API_KEY`, `SCRIBE_API_URL`, `API_PASSWORD`, `NEXT_PUBLIC_API_ADDR`.

## Architecture

### Two backends in play
This Next.js app is a frontend/BFF over a **separate external backend** (`SCRIBE_API_URL` / `NEXT_PUBLIC_API_ADDR`, not in this repo) that owns billing/Stripe registration (`/register-user`, `/register-stripe-user`) and OAuth2-style token issuance (`/token`, called from `src/app/api/auth/verify/route.ts`). The Next.js server also owns its own Postgres database (via Prisma) for users, consultations, transcripts, notes, templates, and subscriptions. Don't assume all data access flows through the external backend — auth/consultation/template data is local Prisma; billing/token exchange is remote.

`src/app/api/notes/route.ts` is currently a **hardcoded stub** returning a fake SOAP note — it's a placeholder for a future OpenAI integration and intentionally does not call the external backend yet.

### Auth
NextAuth v5 (beta) configured across two files: `src/auth-config.ts` (edge-safe config: pages, callbacks, route-protection logic) and `src/auth.ts` (full config with Prisma adapter + providers — Google OAuth and Credentials). Credentials auth hashes passwords with bcrypt (`src/lib/bcrypt.ts`) and validates via a shared Zod `credentialSchema` (defined in `src/auth.ts`, reused in `src/actions/auth.ts`). Session strategy is JWT; user `id` is threaded through the `jwt`/`session` callbacks in `auth-config.ts`.

Route protection for the authenticated app happens in `src/app/(application)/layout.tsx` (server-side `auth()` check + redirect to `/login`), not via a `middleware.ts`.

### Server actions vs API routes
Mutations (create/delete consultation, sign in/up, templates) are Next.js Server Actions in `src/actions/*.ts` (`'use server'`), each validating input with Zod before touching Prisma via `src/db/index.ts`. The only real API routes (`src/app/api/**`) are for NextAuth's handler, the external-backend token exchange (`auth/verify`), and the notes stub — i.e. routes exist where a client-side `fetch` or NextAuth requires an HTTP endpoint; everything else prefers server actions.

### Recording/transcription pipeline
Layered client-side context providers (composed in `src/app/providers.tsx`'s `MediaProvider`, mounted per-consultation in `(application)/layout.tsx`):
1. `MicrophoneContextProvider` (`src/context/microphone-context-provider.tsx`) — owns the raw `MediaRecorder`/mic stream.
2. `DeepgramContextProvider` (`src/context/deepgram-context-provider.tsx`) — reducer-based state machine for the Deepgram `LiveClient` connection (`connectionState`, `connection`).
3. `MediaRecorderProvider` (`src/context/media-recorder-provider.tsx`) — wraps `useMediaRecorder` hook, exposes `connectMicrophone` / `clearMicrophoneConn` / `togglePausePlay` / elapsed `time` to consultation UI.

The actual Deepgram wiring lives in `src/hooks/useDeepgram` (opens a live connection, dispatches transcript chunks into the `transcript` Redux slice) and `src/hooks/useMediaRecorder` (bridges mic audio into the Deepgram connection). Live transcript text accumulates in Redux (`src/redux/reducers/transcript-slice.ts`), not component state, so it survives across the recording UI components in `src/components/consultation/`.

When a recording finishes, `createConsultation` (`src/actions/consultation.ts`) persists the transcript and creates `Consultation`/`Transcript` rows, then redirects to `/consultation/[id]`, where the (currently stubbed) note generation is triggered.

### State management split
Redux Toolkit (`src/redux/`) holds cross-component client UI/session state: mic status, live transcript buffer, sidebar UI state, and a fetched external-API `appKey` (see `app-slice.ts`, populated by `CallAPI` in `src/components/auth/callAPI.tsx` via `/api/auth/verify`). Server state (consultations, templates, users) is fetched fresh via server actions/Prisma on each request/action call rather than cached in Redux.

### Prisma schema notes (`prisma/schema.prisma`)
- Soft deletes throughout: `Consultation`, `Transcript`, `Note`, and `Template` all use a `deleted` boolean flag rather than row deletion (see `removeConsultation` in `src/actions/consultation.ts` for the pattern — cascade the flag via `db.$transaction`).
- `Language` enum (`en`, `fr_CA`) is attached per-transcript/note/template, not per-user (user has a separate `preferedLang`) — the app supports mixed-language content per consultation.
- `Template.type` (`default` vs `user`) distinguishes built-in templates from user-authored ones; both are joined the same way from `Note.templateId`.

## Conventions

- No semicolons, single quotes, no trailing commas, `printWidth` 120 (see `.prettierrc`) — run through Prettier, don't hand-format against this.
- Path alias `@/*` → `src/*` (`tsconfig.json`).
- Server actions return a `{ errors: {...} }` shaped state object on failure (for `useFormState`) and call `redirect()` directly on success rather than returning a success payload — follow this pattern for new actions instead of throwing or returning `{ success: true }`.
