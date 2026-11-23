# T3 Map

Must. Blocked by T0. Parallel with T1, T2, and T4.

## Goal

Show visits on a map and start a new visit from a long-press. Match the behavior of `src/components/screens/map-screen.tsx` and `src/components/visit-map.tsx`. The web app uses Leaflet. This ticket uses `react-native-maps`.

## Folder lock

`mobile/src/features/map/**`

## Build

- One pin per visit. Tapping a pin opens the visit detail route registered in T0.
- Long-press on the map opens the visit form route with latitude and longitude rounded to 5 decimal places.
- Log visit button opens the form at the newest visit’s coordinates, or 41.88000, -87.62000 when the list is empty.
- Empty hint when there are no visits: place the first footprint.
- Pins update in the same session after a visit is created, edited, or deleted. Do that by reading the repository, not by copying visit state into the map.
- Map tile failure must not delete or hide stored visits. Show a short notice if the map cannot load.

## Done when

- Seed visits appear as pins.
- Long-press opens the form with those coordinates.
- Creating a visit from the form adds a pin without restarting.
- Tapping a pin opens detail.

## Tests

- T3-a Seed pins match visit count.
- T3-b Long-press coordinate rounding to 5 decimals.
- T3-c Tap pin opens the matching detail.
- T3-d Delete a visit and the pin disappears in the same session.

## Out of this ticket

GPS button, reverse geocode, photos. Those are T5 and T6 and attach to the form, not the map.
