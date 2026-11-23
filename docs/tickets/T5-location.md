# T5 Location

Must. Blocked by T1. Parallel with T6.

## Goal

Fill coordinates from the device, then suggest a place name. Report 5 left reverse geocoding unfinished.

## Folder lock

- `mobile/src/features/visits/slots/LocationSlot.tsx`
- `mobile/src/services/location.ts`

Do not edit the rest of the visit form. The slot is already mounted by T1.

## Build

- A “Use my location” control. The permission prompt happens only from that control.
- On success, write latitude and longitude into the open draft, rounded to 5 decimals.
- On denial or failure, leave the current coordinates and show a short notice. The form still saves.
- After a successful GPS read, and after the form opens with coordinates from a map long-press, call the OS reverse geocoder through `expo-location`.
- Write place, city, and country only into fields that are still empty.
- Geocode failure keeps the coordinates and shows a short notice.

## Done when

- Allowing location fills coordinates.
- Denying location does not block save.
- A typed place name survives a second geocode.
- An empty place field receives a suggestion when the device has a network and a geocode result.

## Tests

- T5-a Permission allow.
- T5-b Permission deny, then save.
- T5-c Typed city is not overwritten.
- T5-d Empty fields fill when geocode returns a result.

## Out of this ticket

Background tracking. Dragging pins. A custom geocoding vendor.
