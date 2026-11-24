import { useLocalSearchParams, useRouter } from "expo-router";
import { Text, View } from "react-native";
import { useFootprints } from "@/data/repository";
import { JournalForm } from "@/features/journal/JournalForm";
import { colors } from "@/theme";

export default function EditJournalRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { journal, updateJournal, ready } = useFootprints();
  const entry = journal.find((item) => item.id === id);

  if (!ready) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.bg, padding: 20 }}>
        <Text style={{ color: colors.muted }}>Opening notebook…</Text>
      </View>
    );
  }

  if (!entry) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.bg, padding: 20 }}>
        <Text style={{ color: colors.ink, fontSize: 22, fontWeight: "700" }}>Entry missing</Text>
      </View>
    );
  }

  return (
    <JournalForm
      initial={{ title: entry.title, body: entry.body, visitId: entry.visitId }}
      submitLabel="Save changes"
      onCancel={() => router.back()}
      onSubmit={(value) => {
        updateJournal(entry.id, value);
        router.back();
      }}
    />
  );
}
