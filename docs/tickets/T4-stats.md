# T4 Stats

Must. Blocked by T0. Parallel with T1, T2, and T3. Unlocks T7.

## Goal

Stats and stamps. Match `src/components/screens/stats-screen.tsx` and `src/lib/stats.ts`, with D8 (device calendar year).

## Folder lock

`mobile/src/features/stats/**` except `slots/ExportSlot.tsx` (T7).

You may render ExportSlot. Do not implement export.

## Build

- When there are no visits, show the empty prompt and hide the numbers.
- Otherwise show visits, countries, cities, average rating to one decimal, this calendar year, and journal count.
- Four stamps with progress and an earned state. Rules are in the master spec.
- Restore demo atlas button asks for confirm, then calls `resetDemo()`.
- Read domain helpers. Do not reimplement the math in the screen.
- Mount ExportSlot so T7 can add the button without editing this screen again.

## Done when

- Seed numbers match a hand count and, for the overlapping fields, the web stats screen.
- “This year” follows the phone year, not a hardcoded 2026.
- Open sky counts a visit tagged `nature` and a visit whose place name contains `park`.
- Restore replaces local data with the seed after confirm. Cancel leaves data alone.

## Tests

- T4-a Seed counts.
- T4-b Empty state after all visits are removed.
- T4-c Stamp progress at 0, partial, and complete.
- T4-d Restore confirm and cancel.

## Out of this ticket

Export and import.
