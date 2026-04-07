# Scribe

A demo AI scribing application that records medical consultations and generates structured clinical notes using speech-to-text and a language model backend.

> Personal portfolio project by [Ripunjoy Buddha](https://github.com/ripunjoybuddha)

---

## Tech Stack

- **Framework** — Next.js 14 (App Router)
- **Auth** — NextAuth v5 (credentials + Google OAuth)
- **Database** — PostgreSQL via Prisma ORM
- **Speech-to-Text** — Deepgram
- **Styling** — Tailwind CSS + NextUI
- **State** — Redux Toolkit
- **Containerisation** — Docker Compose

---

## Getting Started

### 1. Prerequisites

- Node.js 18+
- Docker (for local Postgres) or an external PostgreSQL instance
- A [Deepgram](https://console.deepgram.com) account for the STT API key
- A [Google Cloud](https://console.cloud.google.com) project with OAuth 2.0 credentials (optional — for Google login)

### 2. Clone the repo

```bash
git clone <your-repo-url>
cd scribe
```

### 3. Install dependencies

```bash
yarn install
```

### 4. Set up environment variables

Copy the env file and fill in your values:

```bash
cp .env .env.local
```

Open `.env.local` and replace all placeholder values:

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `AUTH_SECRET` | Random secret for NextAuth — generate with `openssl rand -base64 32` |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret |
| `DEEPGRAM_API_KEY` | Deepgram API key |
| `SCRIBE_API_URL` | Base URL of the notes generation backend |
| `API_PASSWORD` | Password used to authenticate with the backend |

### 5. Start the database

```bash
docker compose up -d
```

This starts a Postgres 16 container on port `5432` with database `ai_scribe`.

### 6. Run database migrations

```bash
yarn prisma-migrate
```

### 7. Start the dev server

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Project Structure

```
src/
├── app/                  # Next.js App Router pages and API routes
│   ├── api/
│   │   ├── auth/         # NextAuth handlers + token verification
│   │   └── notes/        # Server-side proxy for note generation
│   ├── (application)/    # Protected app pages (dashboard, consultation)
│   ├── login/
│   ├── signup/
│   └── settings/
├── components/
│   ├── consultation/     # Recording, transcript, and notes UI
│   ├── sidebar/          # Navigation and consultation history
│   └── common/           # Shared UI primitives
├── context/              # Deepgram, microphone, media recorder providers
├── hooks/                # Deepgram and media recorder hooks
├── redux/                # Global state slices
└── actions/              # Server actions (auth, consultation, template)
```

---

## How It Works

1. User logs in via credentials or Google OAuth.
2. A new consultation is created and the recording starts.
3. Audio is streamed to Deepgram in real time; the live transcript is displayed.
4. When recording ends, the transcript is saved to the database.
5. The app calls `/api/notes` (a server-side proxy route) which authenticates with the backend and requests a structured clinical note.
6. The generated note is rendered in Markdown.

---

## Scripts

| Command | Description |
|---|---|
| `yarn dev` | Start development server |
| `yarn build` | Build for production |
| `yarn start` | Start production server |
| `yarn prisma` | Regenerate Prisma client |
| `yarn prisma-migrate` | Run database migrations (requires `.env.local`) |
