import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { PrimaryButton, QuietButton } from "@/components/ui/buttons";
import { Notice } from "@/components/ui/screen";
import { useFootprints } from "@/data/repository";
import { colors } from "@/theme";

export function JournalForm({
  initial,
  submitLabel,
  onSubmit,
  onCancel,
}: {
  initial: { title: string; body: string; visitId: string | null };
  submitLabel: string;
  onSubmit: (value: { title: string; body: string; visitId: string | null }) => void;
  onCancel: () => void;
}) {
  const { visits } = useFootprints();
  const [title, setTitle] = useState(initial.title);
  const [body, setBody] = useState(initial.body);
  const [visitId, setVisitId] = useState<string | null>(initial.visitId);
  const [error, setError] = useState<string | null>(null);

  return (
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      {error ? <Notice message={error} /> : null}
      <TextInput
        accessibilityLabel="Title"
        value={title}
        onChangeText={setTitle}
        placeholder="Title"
        placeholderTextColor={colors.muted}
        style={styles.input}
      />
      <TextInput
        accessibilityLabel="Journal body"
        value={body}
        onChangeText={setBody}
        placeholder="What happened, and why does it matter later?"
        placeholderTextColor={colors.muted}
        multiline
        style={[styles.input, styles.body]}
      />
      <Text style={styles.label}>Attach to a visit</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Unlinked"
        onPress={() => setVisitId(null)}
        style={[styles.choice, visitId === null && styles.choiceOn]}
      >
        <Text style={styles.choiceText}>Unlinked</Text>
      </Pressable>
      {visits.map((visit) => {
        const selected = visitId === visit.id;
        return (
          <Pressable
            key={visit.id}
            accessibilityRole="button"
            accessibilityLabel={`${visit.placeName}, ${visit.city}`}
            onPress={() => setVisitId(visit.id)}
            style={[styles.choice, selected && styles.choiceOn]}
          >
            <Text style={styles.choiceText}>
              {visit.placeName} — {visit.city}
            </Text>
          </Pressable>
        );
      })}
      <View style={styles.actions}>
        <View style={styles.action}>
          <QuietButton label="Cancel" onPress={onCancel} />
        </View>
        <View style={styles.action}>
          <PrimaryButton
            label={submitLabel}
            onPress={() => {
              if (!title.trim() || !body.trim()) {
                setError("Add a title and a note.");
                return;
              }
              onSubmit({ title: title.trim(), body: body.trim(), visitId });
            }}
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, gap: 10, paddingBottom: 40 },
  input: {
    minHeight: 46,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
    paddingHorizontal: 12,
    color: colors.ink,
    fontSize: 16,
  },
  body: { minHeight: 140, paddingTop: 12, textAlignVertical: "top" },
  label: { color: colors.soft, fontWeight: "600", marginTop: 6 },
  choice: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  choiceOn: { borderColor: colors.accent, backgroundColor: colors.notice },
  choiceText: { color: colors.ink },
  actions: { flexDirection: "row", gap: 10, marginTop: 8 },
  action: { flex: 1 },
});
