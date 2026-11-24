import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { EmptyState, ScreenTitle } from "@/components/ui/screen";
import { Stars } from "@/components/ui/stars";
import { useFootprints } from "@/data/repository";
import { removeStoredPhotos } from "@/services/photos";
import { colors } from "@/theme";
import { PhotoStrip } from "./PhotoStrip";

export function VisitDetailScreen({ id }: { id: string }) {
  const { visits, journal, deleteVisit, ready } = useFootprints();
  const router = useRouter();
  const visit = visits.find((item) => item.id === id);
  const entries = journal.filter((entry) => entry.visitId === id);

  if (!ready) {
    return (
      <View style={styles.screen}>
        <Text style={styles.muted}>Opening this visit…</Text>
      </View>
    );
  }

  if (!visit) {
    return (
      <View style={styles.screen}>
        <ScreenTitle title="Visit missing" />
        <EmptyState message="That footprint is not on this device. It may have been deleted." />
        <Pressable accessibilityRole="button" onPress={() => router.back()} style={styles.back}>
          <Text style={styles.backText}>Back to visits</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView style={styles.flex} contentContainerStyle={styles.screen}>
      <Text style={styles.kicker}>
        {visit.city}, {visit.country}
      </Text>
      <Text style={styles.title}>{visit.title}</Text>
      <Text style={styles.place}>{visit.placeName}</Text>
      <View style={styles.row}>
        <Stars value={visit.rating} />
        <Text style={styles.mood}>{visit.mood}</Text>
      </View>
      <Text style={styles.notes}>
        {visit.notes || "No field notes attached to this visit yet."}
      </Text>
      <View style={styles.tags}>
        <Text style={styles.tag}>{visit.visitedAt}</Text>
        {visit.tags.map((tag) => (
          <Text key={tag} style={styles.tag}>
            {tag}
          </Text>
        ))}
      </View>
      <PhotoStrip photos={visit.photos} />
      {entries.length > 0 ? (
        <View style={styles.journal}>
          <Text style={styles.section}>Linked journal</Text>
          {entries.map((entry) => (
            <View key={entry.id} style={styles.entry}>
              <Text style={styles.entryTitle}>{entry.title}</Text>
              <Text style={styles.notes}>{entry.body}</Text>
            </View>
          ))}
        </View>
      ) : null}
      <View style={styles.actions}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Edit"
          onPress={() => router.push(`/visit/edit/${visit.id}`)}
          style={styles.secondary}
        >
          <Text style={styles.secondaryText}>Edit</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Delete"
          onPress={() => {
            Alert.alert("Delete this visit?", "Journal entries stay. Their link to this place is cleared.", [
              { text: "Cancel", style: "cancel" },
              {
                text: "Delete",
                style: "destructive",
                onPress: () => {
                  removeStoredPhotos(visit.photos);
                  deleteVisit(visit.id);
                  router.back();
                },
              },
            ]);
          }}
          style={styles.danger}
        >
          <Text style={styles.dangerText}>Delete</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.bg },
  screen: { padding: 20, gap: 8, paddingBottom: 40 },
  kicker: { color: colors.muted, letterSpacing: 0.6, textTransform: "uppercase", fontSize: 12 },
  title: { fontSize: 32, fontWeight: "700", color: colors.ink, letterSpacing: -0.5 },
  place: { color: colors.soft, fontSize: 16 },
  row: { flexDirection: "row", alignItems: "center", gap: 12, marginTop: 4 },
  mood: { color: colors.muted, textTransform: "capitalize" },
  notes: { color: colors.body, fontSize: 16, lineHeight: 24, marginTop: 8 },
  tags: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 8 },
  tag: {
    backgroundColor: colors.chip,
    color: colors.ink,
    overflow: "hidden",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
    fontSize: 12,
  },
  journal: { marginTop: 16, gap: 8 },
  section: { fontSize: 20, fontWeight: "700", color: colors.ink },
  entry: {
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 16,
    padding: 12,
    backgroundColor: colors.card,
    gap: 4,
  },
  entryTitle: { fontWeight: "600", color: colors.ink, fontSize: 16 },
  actions: { flexDirection: "row", gap: 10, marginTop: 16 },
  secondary: {
    flex: 1,
    minHeight: 48,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.lineStrong,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.card,
  },
  secondaryText: { fontWeight: "600", color: colors.ink },
  danger: {
    flex: 1,
    minHeight: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.accent,
  },
  dangerText: { fontWeight: "600", color: colors.bg },
  back: { marginTop: 16 },
  backText: { color: colors.accent, fontWeight: "600" },
  muted: { color: colors.muted, padding: 20 },
});
