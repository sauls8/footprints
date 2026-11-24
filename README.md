# Footprints

A personal travel-journal prototype for **visits, maps, ratings, and field notes**. It is the implementation slice described in Progress Report 5: core navigation, a visit data model, and local-first storage. There is no account system and no backend.

The class app is React Native, in `mobile/`. Start with [docs/MASTER_SPEC.md](docs/MASTER_SPEC.md). Tickets live in [docs/tickets](docs/tickets/). Agents coordinate through GitHub comments, described in [docs/AGENT_PROTOCOL.md](docs/AGENT_PROTOCOL.md).

## Native app

```bash
cd mobile
npm install
npx expo start
```

Open the project in Expo Go. The phone app uses Expo Router tabs (Map, Visits, Journal, Stats), on-device storage, and the Expo map, location, photo, and share modules. A standalone Android build needs a Google Maps key in `mobile/app.json`; the class demo target is Expo Go. Domain checks:

```bash
cd mobile
npm run test:domain
npm run typecheck
```

## What it does

- Drop a pin on an OpenStreetMap atlas and log a visit (place, date, rating, mood, tags, notes).
- Browse, search, edit, and delete visits.
- Write longer journal entries and optionally attach them to a visit.
- Track quiet exploration stats and “stamps” (achievements).
- Persist everything in `localStorage` (`footprints.v1`). A demo atlas loads on first visit.

## Run locally

```bash
npm install
npm run dev -- --port 43123
```

Open [http://localhost:43123](http://localhost:43123). The UI is sized like a phone; on desktop it sits in a device frame.

## Report

`docs/Mobile_Update_5.pdf` is Progress Report 5 (IEEE-style), covering the data model, prototype screens, and next steps after this slice.

## Stack

Next.js, TypeScript, Tailwind CSS, shadcn/ui, Leaflet / Carto tiles.
