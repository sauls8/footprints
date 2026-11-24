import { useMemo, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useRouter } from "expo-router";
import { EmptyState, ScreenTitle } from "@/components/ui/screen";
import { Stars } from "@/components/ui/stars";
import { useFootprints } from "@/data/repository";
import { colors } from "@/theme";

export function VisitsScreen() {
  const { visits, ready } = useFootprints();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return visits;
    return visits.filter((visit) =>
      [visit.title, visit.placeName, visit.city, visit.country, ...visit.tags]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [query, visits]);

  return (
    <View style={styles.screen}>
      <ScreenTitle title="Visits" subtitle="Search, open, edit, or delete any logged place." />
      <TextInput
        accessibilityLabel="Search visits"
        value={query}
        onChangeText={setQuery}
        placeholder="Search city, tag, or place"
        placeholderTextColor={colors.muted}
        style={styles.search}
      />
      {!ready ? (
        <Text style={styles.hint}>Loading visits…</Text>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <EmptyState
              message={
                visits.length === 0
                  ? "No visits yet. Open the map and place your first footprint."
                  : `Nothing matches “${query}”. Try a city name or a tag like food.`
              }
            />
          }
          renderItem={({ item }) => (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={item.title}
              onPress={() => router.push(`/visit/${item.id}`)}
              style={styles.card}
            >
              <Text style={styles.place}>
                {item.city}, {item.country}
              </Text>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.meta}>{item.placeName}</Text>
              <View style={styles.row}>
                <Stars value={item.rating} />
                <Text style={styles.date}>{item.visitedAt}</Text>
              </View>
            </Pressable>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg, paddingHorizontal: 20, paddingTop: 12 },
  search: {
    minHeight: 46,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
    paddingHorizontal: 14,
    marginBottom: 12,
    color: colors.ink,
    fontSize: 16,
  },
  list: { gap: 12, paddingBottom: 28 },
  card: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
    padding: 14,
    gap: 4,
  },
  place: {
    color: colors.muted,
    fontSize: 11,
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  title: { color: colors.ink, fontSize: 20, fontWeight: "700" },
  meta: { color: colors.soft, fontSize: 15 },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 6 },
  date: { color: colors.muted, fontSize: 13 },
  hint: { color: colors.muted },
});
