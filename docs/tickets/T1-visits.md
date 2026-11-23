# T1 Visits

Must. Blocked by T0. Unlocks T5 and T6.

## Goal

Visit list, detail, create, edit, and delete. Match the web app in `src/components/screens/visits-screen.tsx`, `visit-detail-screen.tsx`, and `src/components/visit-form.tsx`.

## Folder lock

`mobile/src/features/visits/**` except:

- `slots/LocationSlot.tsx` (T5)
- `slots/PhotoSlot.tsx` (T6)

You may render those slots. Do not implement them.

## Build

- List newest first. Search matches title, place, city, country, and tags, case-insensitive.
- Distinct empty state and no-match state.
- Form fields from the master spec. Rating defaults to 4. Mood defaults to wonder.
- Tags: split on commas, trim, drop blanks.
- Inline error, one message, draft kept, when title, place, city, country, date, or coordinates are missing or coordinates are not finite numbers.
- Coordinates are editable numbers. Round displayed map-provided values to 5 decimals when a caller passes them in. This ticket can open the form with the T0 default 41.88000, -87.62000.
- Detail shows the saved visit. Edit and delete. Delete asks for confirm, then returns to the list.
- Call the repository. Do not write AsyncStorage here.
- Leave LocationSlot and PhotoSlot mounted so T5 and T6 appear without a second edit to this form.

## Done when

- Create, edit, and delete work after a relaunch.
- Search for a seed city and a seed tag returns the right visit.
- A missing title does not create a visit.
- Deleting a visit does not delete journal rows.

## Tests

- T1-a Save blocked with the inline error.
- T1-b Create then relaunch shows the visit at the top.
- T1-c Edit title updates the list.
- T1-d Search `kyoto` and `nature` against the seed.
- T1-e Delete removes the visit only.

## Out of this ticket

Map, GPS, geocoding, photos, stats UI.
