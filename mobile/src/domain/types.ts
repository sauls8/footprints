export type VisitMood =
  | "wonder"
  | "calm"
  | "joy"
  | "nostalgia"
  | "adventure";

export interface Visit {
  id: string;
  title: string;
  placeName: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
  visitedAt: string;
  rating: number;
  notes: string;
  tags: string[];
  photos: string[];
  mood: VisitMood;
  createdAt: string;
}

export interface JournalEntry {
  id: string;
  visitId: string | null;
  title: string;
  body: string;
  createdAt: string;
}

export interface FootprintsState {
  visits: Visit[];
  journal: JournalEntry[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
  progress: number;
  goal: number;
}

export interface ExportDocument {
  schemaVersion: 1;
  visits: Visit[];
  journal: JournalEntry[];
}
