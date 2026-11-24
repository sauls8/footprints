import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { EmptyState, ScreenTitle } from "@/components/ui/screen";
import { useFootprints } from "@/data/repository";
import { colors } from "@/theme";

export function JournalScreen() {
  const { journal, visits, deleteJournal, ready } = useFootprints();
  const router = useRouter();

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <View style={styles.copy}>
          <ScreenTitle title="Journal" subtitle="Longer notes, optionally pinned to a visit." />
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="New entry"
          onPress={() => router.push("/journal/new")}
          style={styles.add}
        >
          <Text style={styles.addText}>New entry</Text>
        </Pressable>
      </View>
      {!ready ? (
        <Text style={styles.muted}>Opening notebook…</Text>
      ) : (
        <ScrollView contentContainerStyle={styles.list}>
          {journal.length === 0 ? (
            <EmptyState message="The notebook is empty. Write a field note, then optionally attach it to a place on the map." />
          ) : (
            journal.map((entry) => {
              const visit = visits.find((item) => item.id === entry.visitId);
              return (
                <View key={entry.id} style={styles.card}>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Edit ${entry.title}`}
                    onPress={() => router.push(`/journal/${entry.id}`)}
                  >
                    <Text style={styles.date}>
                      {new Date(entry.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </Text>
                    <Text style={styles.title}>{entry.title}</Text>
                    <Text style={styles.body}>{entry.body}</Text>
                    {visit ? (
                      <Text style={styles.link}>Linked visit: {visit.placeName}</Text>
                    ) : null}
                  </Pressable>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="Delete entry"
                    onPress={() => {
                      Alert.alert("Delete this entry?", undefined, [
                        { text: "Cancel", style: "cancel" },
                        {
                          text: "Delete",
                          style: "destructive",
                          onPress: () => deleteJournal(entry.id),
                        },
                      ]);
                    }}
                  >
                    <Text style={styles.delete}>Delete entry</Text>
                  </Pressable>
                </View>
              );
            })
          )}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg, paddingTop: 8 },
  header: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: 20,
    gap: 8,
  },
  copy: { flex: 1 },
  add: {
    backgroundColor: colors.accent,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 16,
  },
  addText: { color: colors.bg, fontWeight: "700" },
  list: { paddingHorizontal: 20, paddingBottom: 28, gap: 12 },
  card: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
    padding: 14,
    gap: 6,
  },
  date: { color: colors.muted, fontSize: 11, letterSpacing: 0.6, textTransform: "uppercase" },
  title: { fontSize: 20, fontWeight: "700", color: colors.ink },
  body: { color: colors.body, lineHeight: 22 },
  link: { color: colors.accent, fontWeight: "600" },
  delete: { color: "#a15b4a", fontSize: 12, marginTop: 4 },
  muted: { color: colors.muted, paddingHorizontal: 20 },
});
