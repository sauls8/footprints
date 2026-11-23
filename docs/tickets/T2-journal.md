# T2 Journal

Must. Blocked by T0. Parallel with T1, T3, and T4.

## Goal

Journal list, create, and delete. Match `src/components/screens/journal-screen.tsx`.

## Folder lock

`mobile/src/features/journal/**`

## Build

- Create with title, body, and an optional visit link chosen from current visits.
- List shows created date and the linked place name when `visitId` still points at a visit.
- A missing visit shows the entry with no place, which is what delete-unlink produces.
- Delete one entry with confirm.
- Empty state tells the user to write a field note.
- Repository calls only. No AsyncStorage in this folder.

## Done when

- An entry with no visit saves and survives relaunch.
- An entry linked to a seed visit shows that place name.
- Deleting the visit in the visits UI (or by repository call) leaves the journal row and clears the place name.

## Tests

- T2-a Create unlinked entry, relaunch, still there.
- T2-b Create linked entry, place name visible.
- T2-c After the visit is deleted, the entry remains and the place name is gone.
- T2-d Delete entry removes only that entry.

## Out of this ticket

Editing an entry (T9). Photos. Map.
