# VoteReady — frontend

A redesigned React + Vite frontend for [VoteReady](https://github.com/rajyyug1132/voteready), a guided walkthrough for first-time Indian voters.

This repo contains **only the frontend**. It talks to the existing VoteReady API unchanged; nothing in the backend was modified.

## What changed from the original `client/`

- New visual design: cool paper ground, deep ink, one cobalt accent, rounded cards, Plus Jakarta Sans + Noto Sans Devanagari.
- New home page with a live readiness ring (reads checklist progress from this browser), bento feature cards, a journey timeline and a stats band.
- Light / dark theme toggle in the navbar (saved in `localStorage.voteready_theme`, falls back to the OS setting).
- Chat-style Ask page, card layout for voting plans (was a table), numbered steps in the checklist.
- Same routes, same API calls, same English/Hindi toggle, same `localStorage` keys, so existing users keep their progress.

## Run it

```bash
cp .env.example .env     # VITE_API_URL=http://localhost:3001 (or the deployed API URL)
npm install
npm run dev
npm run build && npm run lint
```

## API it expects

Set `VITE_API_URL` to a running VoteReady API. Calls made (see `src/pages/`):

| Call | Used by |
|---|---|
| `GET /states`, `GET /states/:name/constituencies` | Home, State map, Plans form |
| `GET /checklist?lang=en\|hi`, `POST /epic/lookup` | Checklist |
| `POST /ask` | Ask |
| `GET /plans`, `GET /getplan/:id`, `POST /createplan`, `PUT /updateplan/:id`, `DELETE /deleteplan/:id` | Voting plans |

The API must allow this site's origin (`ALLOWED_ORIGIN` on the server) or the browser will block requests.

## Deploy (Vercel)

Import this repo as a Vite project, set `VITE_API_URL` to the API URL, deploy. `vercel.json` rewrites every path to `index.html` so react-router routes work on refresh.

## Layout

- `src/site.css`: the whole theme (`--vr-*` tokens, light and dark).
- `src/i18n.jsx` + `src/dictionary.js`: the en/hi toggle (`t()` keyed by the English text). Every new visible string needs a Hindi entry.
- `src/data/id_documents.json`: copy of the ID-document list from the main repo's `data/`, used by the plan form.
- `src/pages/`: Home, Checklist, Ask, StateMap, Plans.
