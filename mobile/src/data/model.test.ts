import assert from "node:assert/strict";
import test from "node:test";
import { seedState } from "../domain/seed";
import type { Visit } from "../domain/types";
import {
  addVisit,
  deleteVisit,
  parseExport,
  parseStored,
  updateJournal,
} from "./model";

const sample = {
  title: "A bench",
  placeName: "Park",
  city: "Austin",
  country: "United States",
  lat: 1,
  lng: 2,
  visitedAt: "2026-01-01",
  rating: 4,
  notes: "",
  tags: ["nature"],
  photos: [],
  mood: "calm" as const,
};

test("missing and corrupt storage load the seed", () => {
  assert.equal(parseStored(null).visits.length, seedState.visits.length);
  assert.equal(parseStored("{").visits[0]?.id, seedState.visits[0]?.id);
  assert.equal(parseStored("{\"visits\":[]}").journal.length, seedState.journal.length);
});

test("addVisit stores the newest visit first", () => {
  const result = addVisit(parseStored(null), sample);
  assert.equal(result.state.visits[0]?.id, result.created.id);
  assert.equal(result.state.visits[1]?.id, seedState.visits[0]?.id);
  assert.ok(result.created.createdAt);
});

test("deleteVisit keeps the journal entry and clears its link", () => {
  const next = deleteVisit(parseStored(null), "v-millennium");
  const entry = next.journal.find((item) => item.id === "j-1");
  assert.equal(entry?.visitId, null);
  assert.equal(next.visits.some((visit) => visit.id === "v-millennium"), false);
});

test("updateJournal keeps the original created time", () => {
  const original = parseStored(null).journal[0];
  assert.ok(original);
  const next = updateJournal(parseStored(null), original.id, {
    title: "Renamed",
    visitId: null,
  });
  const updated = next.journal.find((entry) => entry.id === original.id);
  assert.equal(updated?.title, "Renamed");
  assert.equal(updated?.visitId, null);
  assert.equal(updated?.createdAt, original.createdAt);
});

test("export parser accepts schema 1 and rejects anything else", () => {
  const state = parseStored(null);
  const ok = parseExport(JSON.stringify({ schemaVersion: 1, ...state }));
  assert.equal(ok?.visits.length, state.visits.length);
  assert.equal(parseExport("nope"), null);
  assert.equal(parseExport(JSON.stringify({ schemaVersion: 2, visits: [], journal: [] })), null);
});

test("seed clone does not share visit arrays", () => {
  const first = parseStored(null);
  const visit = first.visits[0] as Visit;
  visit.tags.push("mutated");
  assert.equal(parseStored(null).visits[0]?.tags.includes("mutated"), false);
});
