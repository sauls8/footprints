import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";
import { QuietButton } from "@/components/ui/buttons";
import { EmptyState, ScreenTitle } from "@/components/ui/screen";
import { useFootprints } from "@/data/repository";
import {
  averageRating,
  computeAchievements,
  uniquePlaces,
  visitsThisYear,
} from "@/domain/stats";
import { supabase } from "@/services/supabase";
import { colors } from "@/theme";
import { ExportSlot } from "./slots/ExportSlot";

export function StatsScreen() {
  const { visits, journal, resetDemo, ready } = useFootprints();
  const achievements = computeAchievements(visits);

  return (
    <ScrollView style={styles.flex} contentContainerStyle={styles.screen}>
      <ScreenTitle title="Exploration" subtitle="Quiet stats and stamps. Not a leaderboard." />
      {!ready ? (
        <Text style={styles.muted}>Counting footprints…</Text>
      ) : visits.length === 0 ? (
        <EmptyState message="Stats appear after the first visit. Log a place on the map to start the atlas." />
      ) : (
        <>
          <View style={styles.grid}>
            <Stat label="Visits" value={String(visits.length)} />
            <Stat label="Countries" value={String(uniquePlaces(visits, "country"))} />
            <Stat label="Cities" value={String(uniquePlaces(visits, "city"))} />
            <Stat label="Avg rating" value={averageRating(visits).toFixed(1)} />
            <Stat label="This year" value={String(visitsThisYear(visits))} />
            <Stat label="Journal pages" value={String(journal.length)} />
          </View>
          <Text style={styles.section}>Stamps</Text>
          {achievements.map((item) => (
            <View key={item.id} style={styles.stamp}>
              <View style={styles.stampHead}>
                <Text style={styles.stampTitle}>{item.title}</Text>
                <Text style={styles.muted}>
                  {item.unlocked ? "Earned" : `${item.progress}/${item.goal}`}
                </Text>
              </View>
              <Text style={styles.body}>{item.description}</Text>
              <View style={styles.track}>
                <View
                  style={[
                    styles.fill,
                    { width: `${Math.round((item.progress / item.goal) * 100)}%` },
                  ]}
                />
              </View>
            </View>
          ))}
        </>
      )}
      <ExportSlot />
      <QuietButton
        label="Sign out"
        onPress={() => {
          Alert.alert("Sign out?", "Visits already on this phone stay here.", [
            { text: "Cancel", style: "cancel" },
            { text: "Sign out", onPress: () => void supabase.auth.signOut() },
          ]);
        }}
      />
      <QuietButton
        label="Restore demo atlas"
        onPress={() => {
          Alert.alert(
            "Restore the demo atlas?",
            "This replaces the visits and journal entries on this phone.",
            [
              { text: "Cancel", style: "cancel" },
              { text: "Restore", onPress: resetDemo },
            ],
          );
        }}
      />
    </ScrollView>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.bg },
  screen: { padding: 20, paddingBottom: 36, gap: 12 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  stat: {
    width: "47%",
    flexGrow: 1,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
    padding: 14,
    gap: 4,
  },
  statLabel: {
    color: colors.muted,
    fontSize: 11,
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  statValue: { fontSize: 32, fontWeight: "700", color: colors.ink },
  section: { fontSize: 22, fontWeight: "700", color: colors.ink, marginTop: 8 },
  stamp: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
    padding: 14,
    gap: 6,
  },
  stampHead: { flexDirection: "row", justifyContent: "space-between", gap: 8 },
  stampTitle: { fontWeight: "600", color: colors.ink, flex: 1 },
  body: { color: colors.soft, lineHeight: 20 },
  track: { height: 6, borderRadius: 99, backgroundColor: colors.line, overflow: "hidden" },
  fill: { height: 6, backgroundColor: colors.accent },
  muted: { color: colors.muted, fontSize: 12 },
});
