import { DEFAULT_LAT, DEFAULT_LNG, roundCoord } from "@/domain/id";
import type { Visit, VisitMood } from "@/domain/types";

export const moods: VisitMood[] = [
  "wonder",
  "calm",
  "joy",
  "nostalgia",
  "adventure",
];

export interface VisitDraft {
  title: string;
  placeName: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
  visitedAt: string;
  rating: number;
  notes: string;
  tags: string;
  mood: VisitMood;
  photos: string[];
}

export function emptyDraft(lat = DEFAULT_LAT, lng = DEFAULT_LNG): VisitDraft {
  return {
    title: "",
    placeName: "",
    city: "",
    country: "",
    lat: roundCoord(lat),
    lng: roundCoord(lng),
    visitedAt: new Date().toISOString().slice(0, 10),
    rating: 4,
    notes: "",
    tags: "",
    mood: "wonder",
    photos: [],
  };
}

export function draftFromVisit(visit: Visit): VisitDraft {
  return {
    title: visit.title,
    placeName: visit.placeName,
    city: visit.city,
    country: visit.country,
    lat: visit.lat,
    lng: visit.lng,
    visitedAt: visit.visitedAt,
    rating: visit.rating,
    notes: visit.notes,
    tags: visit.tags.join(", "),
    mood: visit.mood,
    photos: [...visit.photos],
  };
}

export function validateDraft(draft: VisitDraft, latText: string, lngText: string) {
  const lat = Number(latText);
  const lng = Number(lngText);
  if (!draft.title.trim() || !draft.placeName.trim()) {
    return "Add a title and place name.";
  }
  if (!draft.city.trim() || !draft.country.trim()) {
    return "Add a city and country.";
  }
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    return "Latitude and longitude need to be numbers.";
  }
  if (!draft.visitedAt.trim()) {
    return "Pick the date you visited.";
  }
  return null;
}

export function toVisitPayload(draft: VisitDraft, latText: string, lngText: string) {
  return {
    title: draft.title.trim(),
    placeName: draft.placeName.trim(),
    city: draft.city.trim(),
    country: draft.country.trim(),
    lat: Number(latText),
    lng: Number(lngText),
    visitedAt: draft.visitedAt.trim(),
    rating: draft.rating,
    notes: draft.notes.trim(),
    tags: draft.tags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean),
    photos: [...draft.photos],
    mood: draft.mood,
  };
}
