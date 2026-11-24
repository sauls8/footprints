import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { PrimaryButton, QuietButton } from "@/components/ui/buttons";
import { Notice } from "@/components/ui/screen";
import { Stars } from "@/components/ui/stars";
import { colors } from "@/theme";
import {
  moods,
  toVisitPayload,
  validateDraft,
  type VisitDraft,
} from "./draft";
import { LocationSlot } from "./slots/LocationSlot";
import { PhotoSlot } from "./slots/PhotoSlot";

export function VisitForm({
  initial,
  autoGeocode,
  submitLabel,
  onSubmit,
  onCancel,
}: {
  initial: VisitDraft;
  autoGeocode: boolean;
  submitLabel: string;
  onSubmit: (draft: VisitDraft) => void;
  onCancel: () => void;
}) {
  const [draft, setDraft] = useState(initial);
  const [latText, setLatText] = useState(initial.lat.toFixed(5));
  const [lngText, setLngText] = useState(initial.lng.toFixed(5));
  const [error, setError] = useState<string | null>(null);

  function patch(next: Partial<VisitDraft>) {
    setDraft((current) => ({ ...current, ...next }));
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {error ? <Notice message={error} /> : null}
        <Field label="Memory title">
          <TextInput
            value={draft.title}
            placeholder="Sunset from the overlook"
            placeholderTextColor={colors.muted}
            onChangeText={(title) => patch({ title })}
            style={styles.input}
          />
        </Field>
        <Field label="Place">
          <TextInput
            value={draft.placeName}
            placeholder="Place name"
            placeholderTextColor={colors.muted}
            onChangeText={(placeName) => patch({ placeName })}
            style={styles.input}
          />
        </Field>
        <Field label="City">
          <TextInput
            value={draft.city}
            placeholder="City"
            placeholderTextColor={colors.muted}
            onChangeText={(city) => patch({ city })}
            style={styles.input}
          />
        </Field>
        <Field label="Country">
          <TextInput
            value={draft.country}
            placeholder="Country"
            placeholderTextColor={colors.muted}
            onChangeText={(country) => patch({ country })}
            style={styles.input}
          />
        </Field>
        <Field label="Latitude">
          <TextInput
            accessibilityLabel="Latitude"
            value={latText}
            onChangeText={setLatText}
            keyboardType="numbers-and-punctuation"
            style={styles.input}
          />
        </Field>
        <Field label="Longitude">
          <TextInput
            accessibilityLabel="Longitude"
            value={lngText}
            onChangeText={setLngText}
            keyboardType="numbers-and-punctuation"
            style={styles.input}
          />
        </Field>
        <LocationSlot
          autoGeocode={autoGeocode}
          value={{
            lat: Number(latText),
            lng: Number(lngText),
            placeName: draft.placeName,
            city: draft.city,
            country: draft.country,
          }}
          onChange={(next) => {
            const text: Partial<VisitDraft> = {};
            if (typeof next.lat === "number") {
              setLatText(next.lat.toFixed(5));
              text.lat = next.lat;
            }
            if (typeof next.lng === "number") {
              setLngText(next.lng.toFixed(5));
              text.lng = next.lng;
            }
            if (typeof next.placeName === "string") text.placeName = next.placeName;
            if (typeof next.city === "string") text.city = next.city;
            if (typeof next.country === "string") text.country = next.country;
            patch(text);
          }}
        />
        <Field label="Date visited">
          <TextInput
            accessibilityLabel="Date visited"
            value={draft.visitedAt}
            placeholder="YYYY-MM-DD"
            placeholderTextColor={colors.muted}
            onChangeText={(visitedAt) => patch({ visitedAt })}
            style={styles.input}
          />
        </Field>
        <Field label="Rating">
          <Stars value={draft.rating} onChange={(rating) => patch({ rating })} />
        </Field>
        <Field label="Mood">
          <View style={styles.moods}>
            {moods.map((mood) => {
              const selected = draft.mood === mood;
              return (
                <Pressable
                  key={mood}
                  accessibilityRole="button"
                  accessibilityLabel={mood}
                  onPress={() => patch({ mood })}
                  style={[styles.mood, selected && styles.moodSelected]}
                >
                  <Text style={[styles.moodText, selected && styles.moodTextSelected]}>
                    {mood}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </Field>
        <Field label="Tags">
          <TextInput
            value={draft.tags}
            placeholder="food, weekend"
            placeholderTextColor={colors.muted}
            onChangeText={(tags) => patch({ tags })}
            style={styles.input}
          />
        </Field>
        <Field label="Notes">
          <TextInput
            value={draft.notes}
            placeholder="What do you want to remember?"
            placeholderTextColor={colors.muted}
            onChangeText={(notes) => patch({ notes })}
            multiline
            style={[styles.input, styles.notes]}
          />
        </Field>
        <PhotoSlot photos={draft.photos} onChange={(photos) => patch({ photos })} />
        <View style={styles.actions}>
          <View style={styles.action}>
            <QuietButton label="Cancel" onPress={onCancel} />
          </View>
          <View style={styles.action}>
            <PrimaryButton
              label={submitLabel}
              onPress={() => {
                const message = validateDraft(draft, latText, lngText);
                if (message) {
                  setError(message);
                  return;
                }
                setError(null);
                const payload = toVisitPayload(draft, latText, lngText);
                onSubmit({
                  ...draft,
                  ...payload,
                  tags: payload.tags.join(", "),
                  lat: payload.lat,
                  lng: payload.lng,
                });
              }}
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: 20, gap: 14, paddingBottom: 40 },
  field: { gap: 6 },
  label: { color: colors.soft, fontSize: 14, fontWeight: "600" },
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
  notes: { minHeight: 110, paddingTop: 12, textAlignVertical: "top" },
  moods: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  mood: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  moodSelected: { backgroundColor: colors.accent, borderColor: colors.accent },
  moodText: { color: colors.ink, textTransform: "capitalize" },
  moodTextSelected: { color: colors.bg },
  actions: { flexDirection: "row", gap: 10, marginTop: 8 },
  action: { flex: 1 },
});
