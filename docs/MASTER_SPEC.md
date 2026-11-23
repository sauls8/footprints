# Footprints master spec

Personal travel journal for a mobile programming class. Joss Jongewaard and Saul Sanchez.

This is the document to work from. The web app in this repo is the finished MVP (Progress Report 5). The class submission is a React Native app in `mobile/`. Do not turn the Next.js app into the submitted client.

Read this file, then take one ticket from [docs/tickets](tickets/). The live board is GitHub issue [#11](https://github.com/sauls8/footprints/issues/11). When a ticket is finished, post the handoff comment in [Agent protocol](AGENT_PROTOCOL.md). That comment is how the other person’s agent learns what changed.

## Product

A person saves places they have been, writes a short memory, and sees those places on a map. Longer writing lives in a journal and can point at a visit. Stats and stamps are calculated from the visit list. Photos, GPS, and export are the new work. There is no account and no server.

## Decisions

| ID | Decision |
| --- | --- |
| D1 | Four tabs: Map, Visits, Journal, Stats. Map opens first. Add is a button, not a tab. |
| D2 | Data stays on the device in AsyncStorage under `footprints.v1`. |
| D3 | Expo + TypeScript. Daily demo target is Expo Go on iOS and Android. |
| D4 | The native app lives in `mobile/`. The Next.js app stays as the behavior reference until native parity. |
| D5 | Reverse geocode fills only empty place, city, and country fields. |
| D6 | Photos belong to a visit. Cap is 3. Files are copied into app storage. |
| D7 | Export is JSON with `schemaVersion: 1`. Photo bytes are not included. |
| D8 | “This year” uses the phone’s calendar year. The web helper’s hardcoded 2026 does not carry over. |

## What already works on the web

Use the running web app, or the code under `src/`, as the oracle for carried behavior. If the native screen disagrees on search, delete-unlink, stamp math, or validation, the native screen is wrong unless a decision above says otherwise.

Carried behavior:

- Visit fields: title, place, city, country, lat, lng, date, rating 1–5, notes, tags, mood (`wonder`, `calm`, `joy`, `nostalgia`, `adventure`). Default rating 4, default mood wonder.
- Save requires title, place, city, country, a date, and finite coordinates. Show one inline error and keep the draft.
- List is newest first. Search matches title, place, city, country, and tags.
- Delete a visit, keep journal entries, set their `visitId` to null.
- Journal create and delete. Optional visit link. List shows the date and linked place name.
- Stats computed on read: visits, unique countries, unique cities (case-insensitive), average rating to one decimal, visits this calendar year, journal count.
- Stamps: First footprint (1 visit), Three-country atlas (3 countries), Field notes (10 visits), Open sky (3 visits tagged `nature` or whose place name contains `park`).
- First launch loads the demo atlas from `src/lib/seed.ts`. Stats can restore it after confirm.
- Unreadable storage falls back to that seed.
- Empty states on every tab.

## New device work

- Use my location, only when the user asks. Denial leaves manual coordinates usable.
- Reverse geocode after a map long-press or a successful GPS read.
- Up to 3 photos from the camera or library. Removing a photo deletes the app copy. A denied permission still allows save.
- Share a JSON export of visits and journal entries.

Later, only after the Must tickets are merged: import that JSON (replace after confirm; bad files do not wipe data), and edit a journal entry.

## Limits

- One device. No accounts, sync, or background location.
- Map tiles need a network. Saved records still open offline.
- Pins are not dragged. Change coordinates in the form or by placing a new point.
- The journal has no photos. Stamps are the four fixed rules.
- No social feed, recommendations, trip planner, or notifications.
- Class demo is Expo Go. A store build is out of scope.

## How to work in parallel

One person lands T0. After it is on `main`, the other tickets stay inside their own folders. Two agents can work at the same time only when their folder locks do not overlap.

| Ticket | Must / Should | Blocked by | Folder lock | Parallel with |
| --- | --- | --- | --- | --- |
| [T0 Foundation](tickets/T0-foundation.md) [#1](https://github.com/sauls8/footprints/issues/1) | Must | — | `mobile/**` until merged, then only the navigator and `domain/` | nobody |
| [T1 Visits](tickets/T1-visits.md) [#2](https://github.com/sauls8/footprints/issues/2) | Must | T0 | `mobile/src/features/visits/**` except the two slot files | T2, T3, T4 |
| [T2 Journal](tickets/T2-journal.md) [#3](https://github.com/sauls8/footprints/issues/3) | Must | T0 | `mobile/src/features/journal/**` | T1, T3, T4 |
| [T3 Map](tickets/T3-map.md) [#4](https://github.com/sauls8/footprints/issues/4) | Must | T0 | `mobile/src/features/map/**` | T1, T2, T4 |
| [T4 Stats](tickets/T4-stats.md) [#5](https://github.com/sauls8/footprints/issues/5) | Must | T0 | `mobile/src/features/stats/**` except `slots/ExportSlot.tsx` | T1, T2, T3 |
| [T5 Location](tickets/T5-location.md) [#6](https://github.com/sauls8/footprints/issues/6) | Must | T1 | `LocationSlot.tsx`, `mobile/src/services/location.ts` | T2, T3, T4, T6 |
| [T6 Photos](tickets/T6-photos.md) [#7](https://github.com/sauls8/footprints/issues/7) | Must | T1 | `PhotoSlot.tsx`, `mobile/src/services/photos.ts` | T2, T3, T4, T5 |
| [T7 Export](tickets/T7-export.md) [#8](https://github.com/sauls8/footprints/issues/8) | Must | T4 | `ExportSlot.tsx`, `mobile/src/services/export.ts` | T1, T2, T3, T5, T6 |
| [T8 Import](tickets/T8-import.md) [#9](https://github.com/sauls8/footprints/issues/9) | Should | T7 | `mobile/src/services/import.ts` and the import control inside the export slot | anything already merged |
| [T9 Journal edit](tickets/T9-journal-edit.md) [#10](https://github.com/sauls8/footprints/issues/10) | Should | T2 | journal edit screen only | anything already merged |

Suggested split after T0 merges:

- One person takes the visit chain: T1, then T5 and T6 are free to split.
- The other takes T2, T3, and T4 in any order, then T7.

Do not edit `mobile/src/data/repository.ts` or `mobile/src/domain/**` after T0 unless a ticket says the contract is wrong. File that as a comment on T0 instead of changing the contract inside a feature branch.

## Build order

T0, then T1–T4 in parallel, then T5 and T6 in parallel, then T7, then T8 and T9. Run the tests named in each ticket on iOS and Android before closing it.

## Agent handoff

The message on GitHub is an issue comment, and later a pull request comment. The phrase that starts the other Cursor agent is `@cursor`. Full steps: [docs/AGENT_PROTOCOL.md](AGENT_PROTOCOL.md).
