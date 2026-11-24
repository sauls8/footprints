import { useLocalSearchParams, useRouter } from "expo-router";
import { Text, View } from "react-native";
import { useFootprints } from "@/data/repository";
import { VisitForm } from "@/features/visits/VisitForm";
import { draftFromVisit } from "@/features/visits/draft";
import { colors } from "@/theme";

export default function EditVisitRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { visits, updateVisit, ready } = useFootprints();
  const visit = visits.find((item) => item.id === id);

  if (!ready) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.bg, padding: 20 }}>
        <Text style={{ color: colors.muted }}>Opening this visit…</Text>
      </View>
    );
  }

  if (!visit) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.bg, padding: 20 }}>
        <Text style={{ color: colors.ink, fontSize: 22, fontWeight: "700" }}>Visit missing</Text>
      </View>
    );
  }

  return (
    <VisitForm
      initial={draftFromVisit(visit)}
      autoGeocode={false}
      submitLabel="Save changes"
      onCancel={() => router.back()}
      onSubmit={(next) => {
        updateVisit(visit.id, {
          title: next.title.trim(),
          placeName: next.placeName.trim(),
          city: next.city.trim(),
          country: next.country.trim(),
          lat: next.lat,
          lng: next.lng,
          visitedAt: next.visitedAt,
          rating: next.rating,
          notes: next.notes.trim(),
          tags: next.tags
            .split(",")
            .map((tag) => tag.trim())
            .filter(Boolean),
          photos: next.photos,
          mood: next.mood,
        });
        router.back();
      }}
    />
  );
}
