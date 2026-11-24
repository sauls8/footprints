import { Platform, StyleSheet, Text, View } from "react-native";
import type { Visit } from "@/domain/types";
import { colors } from "@/theme";

interface MapCanvasProps {
  visits: Visit[];
  focus: { lat: number; lng: number };
  zoom: number;
  onSelect?: (id: string) => void;
  onPickLocation?: (lat: number, lng: number) => void;
}

export function MapCanvas({
  visits,
  focus,
  zoom,
  onSelect,
  onPickLocation,
}: MapCanvasProps) {
  if (Platform.OS === "web") {
    return (
      <View style={styles.fallback}>
        <Text style={styles.fallbackText}>
          The map runs on a phone. Visits stay available in the list.
        </Text>
      </View>
    );
  }

  let maps: typeof import("expo-maps") | null = null;
  try {
    maps = require("expo-maps") as typeof import("expo-maps");
  } catch {
    maps = null;
  }

  if (!maps) {
    return (
      <View style={styles.fallback}>
        <Text style={styles.fallbackText}>
          This install does not include the map module. You can still log a visit with coordinates.
        </Text>
      </View>
    );
  }

  const markers = visits.map((visit) => ({
    id: visit.id,
    coordinates: { latitude: visit.lat, longitude: visit.lng },
    tintColor: colors.accent,
  }));
  const cameraPosition = {
    coordinates: { latitude: focus.lat, longitude: focus.lng },
    zoom,
  };

  function pick(event: { coordinates?: { latitude?: number; longitude?: number } }) {
    const lat = event.coordinates?.latitude;
    const lng = event.coordinates?.longitude;
    if (typeof lat !== "number" || typeof lng !== "number") return;
    onPickLocation?.(lat, lng);
  }

  function select(event: { id?: string }) {
    if (event.id) onSelect?.(event.id);
  }

  if (Platform.OS === "ios") {
    return (
      <maps.AppleMaps.View
        style={styles.map}
        cameraPosition={cameraPosition}
        markers={markers}
        onMarkerClick={select}
        onMapClick={pick}
      />
    );
  }

  return (
    <maps.GoogleMaps.View
      style={styles.map}
      cameraPosition={cameraPosition}
      markers={markers}
      onMarkerClick={select}
      onMapLongClick={pick}
    />
  );
}

const styles = StyleSheet.create({
  map: { flex: 1 },
  fallback: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: colors.chip,
  },
  fallbackText: { color: colors.soft, textAlign: "center", lineHeight: 22 },
});
