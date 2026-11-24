import { Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { useFootprints } from "@/data/repository";
import { DEFAULT_LAT, DEFAULT_LNG, roundCoord } from "@/domain/id";
import { colors } from "@/theme";
import { MapCanvas } from "./MapCanvas";

export function MapScreen() {
  const { visits, ready } = useFootprints();
  const router = useRouter();
  const latest = visits[0];
  const focus = latest
    ? { lat: latest.lat, lng: latest.lng }
    : { lat: DEFAULT_LAT, lng: DEFAULT_LNG };
  const hint = !ready
    ? "Loading your map…"
    : visits.length === 0
      ? "Place your first footprint."
      : `${visits.length} places remembered`;

  function openForm(lat: number, lng: number, geocode: boolean) {
    router.push({
      pathname: "/visit/new",
      params: {
        lat: String(roundCoord(lat)),
        lng: String(roundCoord(lng)),
        geocode: geocode ? "1" : "0",
      },
    });
  }

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <View style={styles.copy}>
          <Text style={styles.title}>Your map</Text>
          <Text style={styles.hint}>{hint}</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Log visit"
          onPress={() => openForm(focus.lat, focus.lng, false)}
          style={styles.log}
        >
          <Text style={styles.logText}>Log visit</Text>
        </Pressable>
      </View>
      <View style={styles.map}>
        {ready ? (
          <MapCanvas
            visits={visits}
            focus={focus}
            zoom={visits.length === 0 ? 3 : 4}
            onSelect={(id) => router.push(`/visit/${id}`)}
            onPickLocation={(lat, lng) => openForm(lat, lng, true)}
          />
        ) : (
          <View style={styles.loading}>
            <Text style={styles.hint}>Drawing the atlas…</Text>
          </View>
        )}
      </View>
      <Text style={styles.footer}>
        Tap a pin to open the memory. On iPhone, tap empty map to log that spot. On Android, press and hold. Saved visits stay on this phone if the map cannot load.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 12,
    gap: 12,
  },
  copy: { flex: 1 },
  title: { fontSize: 28, fontWeight: "700", color: colors.ink },
  hint: { color: colors.muted, marginTop: 2 },
  log: {
    backgroundColor: colors.accent,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  logText: { color: colors.bg, fontWeight: "700" },
  map: { flex: 1, borderTopWidth: 1, borderBottomWidth: 1, borderColor: colors.line },
  loading: { flex: 1, alignItems: "center", justifyContent: "center" },
  footer: { color: colors.muted, fontSize: 12, lineHeight: 18, paddingHorizontal: 20, paddingVertical: 10 },
});
