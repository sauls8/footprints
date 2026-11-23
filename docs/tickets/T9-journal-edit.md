# T9 Journal edit

Should. Blocked by T2. Do not start until every Must ticket is merged.

## Goal

The MVP can create and delete journal entries. This ticket adds edit.

## Folder lock

`mobile/src/features/journal/**`

Stay out of the repository contract. If update support is missing, add `updateJournal` in `mobile/src/data/repository.ts` and note that exception in the handoff comment. Do not change visit methods.

## Build

- Open an existing entry and change title, body, and linked visit.
- Save updates that row in place. `createdAt` stays the original value.
- Empty title is rejected with an inline error.
- Clearing the visit link sets `visitId` to null.

## Done when

- Edit survives relaunch.
- Created time on the card does not change.
- The visit link can be set, changed, and cleared.

## Tests

- T9-a Edit title and body.
- T9-b Relink to a different visit.
- T9-c Clear the link.
- T9-d Empty title does not save.

## Out of this ticket

Photos on journal entries. Rich text.
