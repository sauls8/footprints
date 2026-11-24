import type { Achievement, Visit } from "./types";

export function uniquePlaces(visits: Visit[], key: "country" | "city") {
  return new Set(
    visits
      .map((visit) => visit[key].trim().toLowerCase())
      .filter((value) => value.length > 0),
  ).size;
}

export function averageRating(visits: Visit[]) {
  if (visits.length === 0) return 0;
  return visits.reduce((sum, visit) => sum + visit.rating, 0) / visits.length;
}

export function visitsThisYear(
  visits: Visit[],
  year = new Date().getFullYear(),
) {
  return visits.filter((visit) => visit.visitedAt.startsWith(String(year)))
    .length;
}

export function computeAchievements(visits: Visit[]): Achievement[] {
  const countries = uniquePlaces(visits, "country");
  const parks = visits.filter(
    (visit) =>
      visit.tags.includes("nature") ||
      visit.placeName.toLowerCase().includes("park"),
  ).length;

  return [
    {
      id: "first-print",
      title: "First footprint",
      description: "Log your first visit.",
      unlocked: visits.length >= 1,
      progress: Math.min(visits.length, 1),
      goal: 1,
    },
    {
      id: "atlas-3",
      title: "Three-country atlas",
      description: "Record visits in three countries.",
      unlocked: countries >= 3,
      progress: Math.min(countries, 3),
      goal: 3,
    },
    {
      id: "field-notes",
      title: "Field notes",
      description: "Keep ten visits in the journaled map.",
      unlocked: visits.length >= 10,
      progress: Math.min(visits.length, 10),
      goal: 10,
    },
    {
      id: "open-sky",
      title: "Open sky",
      description: "Save three nature or park visits.",
      unlocked: parks >= 3,
      progress: Math.min(parks, 3),
      goal: 3,
    },
  ];
}
