import { createId } from "../domain/id";
import { seedState } from "../domain/seed";
import type {
  ExportDocument,
  FootprintsState,
  JournalEntry,
  Visit,
} from "../domain/types";

export function cloneState(state: FootprintsState): FootprintsState {
  return {
    visits: state.visits.map((visit) => ({ ...visit, tags: [...visit.tags], photos: [...visit.photos] })),
    journal: state.journal.map((entry) => ({ ...entry })),
  };
}

export function parseStored(raw: string | null): FootprintsState {
  if (!raw) return cloneState(seedState);
  try {
    const parsed = JSON.parse(raw) as Partial<FootprintsState>;
    if (!Array.isArray(parsed.visits) || !Array.isArray(parsed.journal)) {
      return cloneState(seedState);
    }
    return {
      visits: parsed.visits,
      journal: parsed.journal,
    };
  } catch {
    return cloneState(seedState);
  }
}

export function addVisit(
  state: FootprintsState,
  visit: Omit<Visit, "id" | "createdAt">,
): { state: FootprintsState; created: Visit } {
  const created: Visit = {
    ...visit,
    tags: [...visit.tags],
    photos: [...visit.photos],
    id: createId(),
    createdAt: new Date().toISOString(),
  };
  return {
    created,
    state: { ...state, visits: [created, ...state.visits] },
  };
}

export function updateVisit(
  state: FootprintsState,
  id: string,
  patch: Partial<Visit>,
): FootprintsState {
  return {
    ...state,
    visits: state.visits.map((visit) =>
      visit.id === id ? { ...visit, ...patch, id: visit.id, createdAt: visit.createdAt } : visit,
    ),
  };
}

export function deleteVisit(state: FootprintsState, id: string): FootprintsState {
  return {
    visits: state.visits.filter((visit) => visit.id !== id),
    journal: state.journal.map((entry) =>
      entry.visitId === id ? { ...entry, visitId: null } : entry,
    ),
  };
}

export function addJournal(
  state: FootprintsState,
  entry: Omit<JournalEntry, "id" | "createdAt">,
): FootprintsState {
  const created: JournalEntry = {
    ...entry,
    id: createId(),
    createdAt: new Date().toISOString(),
  };
  return { ...state, journal: [created, ...state.journal] };
}

export function updateJournal(
  state: FootprintsState,
  id: string,
  patch: Partial<Pick<JournalEntry, "title" | "body" | "visitId">>,
): FootprintsState {
  return {
    ...state,
    journal: state.journal.map((entry) =>
      entry.id === id
        ? {
            ...entry,
            ...patch,
            id: entry.id,
            createdAt: entry.createdAt,
          }
        : entry,
    ),
  };
}

export function deleteJournal(state: FootprintsState, id: string): FootprintsState {
  return {
    ...state,
    journal: state.journal.filter((entry) => entry.id !== id),
  };
}

export function parseExport(raw: string): ExportDocument | null {
  try {
    const parsed = JSON.parse(raw) as Partial<ExportDocument>;
    if (parsed.schemaVersion !== 1) return null;
    if (!Array.isArray(parsed.visits) || !Array.isArray(parsed.journal)) return null;
    return {
      schemaVersion: 1,
      visits: parsed.visits,
      journal: parsed.journal,
    };
  } catch {
    return null;
  }
}
