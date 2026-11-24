import * as Location from "expo-location";
import { roundCoord } from "@/domain/id";

export interface PlaceSuggestion {
  placeName: string;
  city: string;
  country: string;
}

export type LocationRead =
  | { ok: true; lat: number; lng: number }
  | { ok: false; message: string };

export async function readCurrentCoordinates(): Promise<LocationRead> {
  const permission = await Location.requestForegroundPermissionsAsync();
  if (!permission.granted) {
    return {
      ok: false,
      message: "Location permission is off. You can still type coordinates.",
    };
  }
  try {
    const position = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
    });
    return {
      ok: true,
      lat: roundCoord(position.coords.latitude),
      lng: roundCoord(position.coords.longitude),
    };
  } catch {
    return {
      ok: false,
      message: "Could not read your location. Coordinates stay as they are.",
    };
  }
}

export async function suggestPlace(
  lat: number,
  lng: number,
): Promise<{ ok: true; suggestion: PlaceSuggestion } | { ok: false; message: string }> {
  try {
    const [address] = await Location.reverseGeocodeAsync({
      latitude: lat,
      longitude: lng,
    });
    if (!address) {
      return {
        ok: false,
        message: "No place name came back. Coordinates are still set.",
      };
    }
    return {
      ok: true,
      suggestion: {
        placeName: address.name?.trim() || address.street?.trim() || "",
        city: address.city?.trim() || address.subregion?.trim() || "",
        country: address.country?.trim() || "",
      },
    };
  } catch {
    return {
      ok: false,
      message: "Could not look up a place name. Coordinates are still set.",
    };
  }
}
