# T7 Export

Must. Blocked by T4. Unlocks T8.

## Goal

Share visits and journal entries off the device. Report 5 asked for this so data is not stuck in one browser.

## Folder lock

- `mobile/src/features/stats/slots/ExportSlot.tsx`
- `mobile/src/services/export.ts`

The stats screen already mounts the slot. Do not redesign stats.

## Build

- Button shares a JSON file through the system share sheet.
- Shape:

```json
{
  "schemaVersion": 1,
  "visits": [],
  "journal": []
}
```

- Visits and journal match the domain types. `photos` may list local paths, but the file must not contain image bytes.
- Sharing failure shows a notice and does not change stored data.

## Done when

- The shared file parses as JSON.
- `schemaVersion` is 1.
- A visit and a journal entry created in the app both appear.
- No base64 image payload is present.

## Tests

- T7-a Export seed data and inspect the file.
- T7-b Export after adding one visit and one journal entry.
- T7-c Cancel the share sheet and confirm storage is unchanged.

## Out of this ticket

Import (T8).
