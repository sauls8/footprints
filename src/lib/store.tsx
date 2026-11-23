"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { seedState, STORAGE_KEY } from "./seed";
import type { FootprintsState, JournalEntry, Visit } from "./types";

interface StoreValue {
  ready: boolean;
  visits: Visit[];
  journal: JournalEntry[];
  addVisit: (visit: Omit<Visit, "id" | "createdAt">) => Visit;
  updateVisit: (id: string, patch: Partial<Visit>) => void;
  deleteVisit: (id: string) => void;
  addJournal: (entry: Omit<JournalEntry, "id" | "createdAt">) => void;
  deleteJournal: (id: string) => void;
  resetDemo: () => void;
}

const StoreContext = createContext<StoreValue | null>(null);

function readStorage(): FootprintsState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedState;
    const parsed = JSON.parse(raw) as FootprintsState;
    if (!Array.isArray(parsed.visits) || !Array.isArray(parsed.journal)) {
      return seedState;
    }
    return parsed;
  } catch {
    return seedState;
  }
}

let memory = seedState;
const listeners = new Set<() => void>();

if (typeof window !== "undefined") {
  memory = readStorage();
}

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return memory;
}

function getServerSnapshot() {
  return seedState;
}

function write(next: FootprintsState) {
  memory = next;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  emit();
}

export function FootprintsProvider({ children }: { children: ReactNode }) {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const addVisit = useCallback((visit: Omit<Visit, "id" | "createdAt">) => {
    const created: Visit = {
      ...visit,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    write({ ...memory, visits: [created, ...memory.visits] });
    return created;
  }, []);

  const updateVisit = useCallback((id: string, patch: Partial<Visit>) => {
    write({
      ...memory,
      visits: memory.visits.map((visit) =>
        visit.id === id ? { ...visit, ...patch } : visit
      ),
    });
  }, []);

  const deleteVisit = useCallback((id: string) => {
    write({
      visits: memory.visits.filter((visit) => visit.id !== id),
      journal: memory.journal.map((entry) =>
        entry.visitId === id ? { ...entry, visitId: null } : entry
      ),
    });
  }, []);

  const addJournal = useCallback(
    (entry: Omit<JournalEntry, "id" | "createdAt">) => {
      const created: JournalEntry = {
        ...entry,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      };
      write({ ...memory, journal: [created, ...memory.journal] });
    },
    []
  );

  const deleteJournal = useCallback((id: string) => {
    write({
      ...memory,
      journal: memory.journal.filter((entry) => entry.id !== id),
    });
  }, []);

  const resetDemo = useCallback(() => {
    write(seedState);
  }, []);

  const value = useMemo(
    () => ({
      ready: true,
      visits: state.visits,
      journal: state.journal,
      addVisit,
      updateVisit,
      deleteVisit,
      addJournal,
      deleteJournal,
      resetDemo,
    }),
    [
      state.visits,
      state.journal,
      addVisit,
      updateVisit,
      deleteVisit,
      addJournal,
      deleteJournal,
      resetDemo,
    ]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useFootprints() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useFootprints must be used inside FootprintsProvider");
  }
  return ctx;
}
