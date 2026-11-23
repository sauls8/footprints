# T0 Foundation

Must. Blocks T1, T2, T3, and T4.

## Goal

Create the Expo app and the shared contract. Later tickets replace placeholder screens. They do not redesign navigation or storage.

## Folder lock

`mobile/**` until this merges. After merge, later tickets must not edit:

- `mobile/App.tsx` or the navigator file
- `mobile/src/domain/**`
- `mobile/src/data/repository.ts`

## Build

- Expo TypeScript app in `mobile/`, runnable with `npx expo start` and Expo Go.
- React Navigation: bottom tabs Map, Visits, Journal, Stats. A stack above the tabs for Visit detail and Visit form.
- Register every route now. Each screen is a placeholder that shows its name and can read visits from the repository.
- Port `src/lib/types.ts`, `src/lib/stats.ts`, and `src/lib/seed.ts` into `mobile/src/domain/`. Change “this year” to the device’s calendar year.
- `mobile/src/data/repository.ts` is the only writer of AsyncStorage key `footprints.v1`.
- API: load, addVisit, updateVisit, deleteVisit, addJournal, deleteJournal, resetDemo.
- deleteVisit removes the visit and sets matching journal `visitId` to null.
- New records get a UUID and `createdAt`. Visits are stored newest first.
- Missing or invalid JSON loads the seed.
- First launch with no key loads the seed.
- Placeholder files that later tickets own, so those tickets do not fight over the navigator:
  - `mobile/src/features/visits/VisitsScreen.tsx`
  - `mobile/src/features/visits/VisitDetailScreen.tsx`
  - `mobile/src/features/visits/VisitFormScreen.tsx`
  - `mobile/src/features/visits/slots/LocationSlot.tsx`
  - `mobile/src/features/visits/slots/PhotoSlot.tsx`
  - `mobile/src/features/journal/JournalScreen.tsx`
  - `mobile/src/features/map/MapScreen.tsx`
  - `mobile/src/features/stats/StatsScreen.tsx`
  - `mobile/src/features/stats/slots/ExportSlot.tsx`
- Slot files render nothing useful yet. Export a component with the props the later ticket will need, documented at the top of the file.

## Done when

- Force-quit and reopen: demo atlas is still there.
- Replace stored JSON with `{` and reopen: seed loads again.
- `resetDemo()` restores the seed.
- Tab bar shows four tabs and the app opens on Map.
- Domain stat functions have no React Native imports.

## Tests

- T0-a Cold start shows seed visits through the repository.
- T0-b Relaunch keeps a visit added in the same session.
- T0-c Corrupt storage loads seed.
- T0-d deleteVisit clears journal links.

## Out of this ticket

Map pins, real forms, photos, GPS, export, styling beyond a readable placeholder.
