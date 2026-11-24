import { useRouter, useLocalSearchParams } from "expo-router";
import { VisitForm } from "@/features/visits/VisitForm";
import { emptyDraft } from "@/features/visits/draft";
import { useFootprints } from "@/data/repository";
import { DEFAULT_LAT, DEFAULT_LNG } from "@/domain/id";

export default function NewVisitRoute() {
  const params = useLocalSearchParams<{ lat?: string; lng?: string; geocode?: string }>();
  const router = useRouter();
  const { addVisit } = useFootprints();
  const lat = Number(params.lat);
  const lng = Number(params.lng);
  const draft = emptyDraft(
    Number.isFinite(lat) ? lat : DEFAULT_LAT,
    Number.isFinite(lng) ? lng : DEFAULT_LNG,
  );

  return (
    <VisitForm
      key={`${draft.lat}-${draft.lng}-${params.geocode ?? "0"}`}
      initial={draft}
      autoGeocode={params.geocode === "1"}
      submitLabel="Save visit"
      onCancel={() => router.back()}
      onSubmit={(next) => {
        const created = addVisit({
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
        router.replace(`/visit/${created.id}`);
      }}
    />
  );
}
