# T6 Photos

Must. Blocked by T1. Parallel with T5.

## Goal

Attach up to 3 photos to a visit. The web model has `photos: string[]` and always saves an empty array.

## Folder lock

- `mobile/src/features/visits/slots/PhotoSlot.tsx`
- `mobile/src/services/photos.ts`

Do not edit the rest of the visit form.

## Build

- Add from the camera or the photo library. Permission prompts happen only from those controls.
- Copy the file into the app document directory. Store that path on the visit. Do not store the picker temporary path.
- Cap 3. The fourth add explains the cap and does not open another picker.
- Removing a photo deletes the app copy and updates the visit.
- Denied permission does not block saving the visit.
- Detail shows the saved photos after relaunch.
- Export is not this ticket. Do not embed image bytes anywhere.

## Done when

- A visit with 0 photos still saves.
- 3 photos survive relaunch.
- Remove deletes the file from app storage.
- The form refuses a fourth photo.

## Tests

- T6-a Save with no photo.
- T6-b Add 3, relaunch, images still render.
- T6-c Remove one, file gone, other two remain.
- T6-d Camera or library denial still allows save.

## Out of this ticket

Journal photos. Cloud backup. Image editing.
