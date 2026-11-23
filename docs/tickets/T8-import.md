# T8 Import

Should. Blocked by T7. Do not start until every Must ticket is merged.

## Goal

Load a T7 export onto this device.

## Folder lock

- `mobile/src/services/import.ts`
- The import control inside `mobile/src/features/stats/slots/ExportSlot.tsx`

If T7’s slot is too small for a second control, add the control in that same file. Do not edit the stats screen.

## Build

- Pick a JSON file.
- Reject files without `schemaVersion: 1` or without `visits` and `journal` arrays. Show an error. Leave current data alone.
- Valid file: confirm, then replace visits and journal.
- Photo paths from another phone will not resolve. Import keeps the strings and the UI hides missing files. Do not fail the import because a path is missing.

## Done when

- A file exported from this app round-trips visits and journal entries.
- A random text file does not wipe data.
- Cancel on confirm leaves data alone.

## Tests

- T8-a Round trip.
- T8-b Invalid file.
- T8-c Confirm cancel.

## Out of this ticket

Merging two datasets. Copying photo files between phones.
