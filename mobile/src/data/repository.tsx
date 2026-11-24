import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { STORAGE_KEY, seedState } from "@/domain/seed";
import type { FootprintsState, JournalEntry, Visit } from "@/domain/types";
import {
  addJournal,
  addVisit,
  cloneState,
  deleteJournal,
  deleteVisit,
  parseStored,
  updateJournal,
  updateVisit,
} from "./model";

interface Snapshot {
  ready: boolean;
  visits: Visit[];
  journal: JournalEntry[];
}

let snapshot: Snapshot = { ready: false, visits: [], journal: [] };
const listeners = new Set<() => void>();
let tail: Promise<void> = Promise.resolve();
let booted = false;

function emit() {
  listeners.forEach((listener) => listener());
}

function commit(next: FootprintsState) {
  snapshot = { ready: true, visits: next.visits, journal: next.journal };
  emit();
  const saved = next;
  tail = tail
    .then(() => AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(saved)))
    .catch(() => undefined);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return snapshot;
}

function boot() {
  if (booted) return;
  booted = true;
  AsyncStorage.getItem(STORAGE_KEY)
    .then((raw) => {
      const next = parseStored(raw);
      snapshot = { ready: true, visits: next.visits, journal: next.journal };
      emit();
    })
    .catch(() => {
      const next = cloneState(seedState);
      snapshot = { ready: true, visits: next.visits, journal: next.journal };
      emit();
    });
}

interface StoreValue extends Snapshot {
  addVisit: (visit: Omit<Visit, "id" | "createdAt">) => Visit;
  updateVisit: (id: string, patch: Partial<Visit>) => void;
  deleteVisit: (id: string) => void;
  addJournal: (entry: Omit<JournalEntry, "id" | "createdAt">) => void;
  updateJournal: (
    id: string,
    patch: Partial<Pick<JournalEntry, "title" | "body" | "visitId">>,
  ) => void;
  deleteJournal: (id: string) => void;
  resetDemo: () => void;
  replaceAll: (next: FootprintsState) => void;
}

const StoreContext = createContext<StoreValue | null>(null);

export function FootprintsProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    boot();
  }, []);

  const state = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  const value = useMemo<StoreValue>(() => {
    return {
      ready: state.ready,
      visits: state.visits,
      journal: state.journal,
      addVisit: (visit) => {
        const result = addVisit(
          { visits: snapshot.visits, journal: snapshot.journal },
          visit,
        );
        commit(result.state);
        return result.created;
      },
      updateVisit: (id, patch) => {
        commit(updateVisit({ visits: snapshot.visits, journal: snapshot.journal }, id, patch));
      },
      deleteVisit: (id) => {
        commit(deleteVisit({ visits: snapshot.visits, journal: snapshot.journal }, id));
      },
      addJournal: (entry) => {
        commit(addJournal({ visits: snapshot.visits, journal: snapshot.journal }, entry));
      },
      updateJournal: (id, patch) => {
        commit(
          updateJournal({ visits: snapshot.visits, journal: snapshot.journal }, id, patch),
        );
      },
      deleteJournal: (id) => {
        commit(deleteJournal({ visits: snapshot.visits, journal: snapshot.journal }, id));
      },
      resetDemo: () => {
        commit(cloneState(seedState));
      },
      replaceAll: (next) => {
        commit(cloneState(next));
      },
    };
  }, [state.ready, state.visits, state.journal]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useFootprints() {
  const value = useContext(StoreContext);
  if (!value) {
    throw new Error("useFootprints must be used inside FootprintsProvider");
  }
  return value;
}
