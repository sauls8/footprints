import assert from "node:assert/strict";
import test from "node:test";
import { seedState } from "./seed";
import {
  averageRating,
  computeAchievements,
  uniquePlaces,
  visitsThisYear,
} from "./stats";
import type { Visit } from "./types";

test("seed stats match a hand count", () => {
  const { visits } = seedState;
  assert.equal(visits.length, 6);
  assert.equal(uniquePlaces(visits, "country"), 3);
  assert.equal(uniquePlaces(visits, "city"), 6);
  assert.equal(averageRating(visits).toFixed(1), "4.7");
  assert.equal(visitsThisYear(visits, 2026), 4);
  assert.equal(visitsThisYear(visits, 2025), 2);
});

test("open sky counts a nature tag or a park name once per visit", () => {
  const extra: Visit = {
    ...seedState.visits[0],
    id: "both",
    placeName: "City Park",
    tags: ["nature"],
  };
  const stamps = computeAchievements([...seedState.visits, extra]);
  const openSky = stamps.find((item) => item.id === "open-sky");
  assert.equal(openSky?.progress, 3);
  assert.equal(openSky?.unlocked, true);
});

test("this year follows the year argument, including the device year by default", () => {
  const year = new Date().getFullYear();
  const visit: Visit = {
    ...seedState.visits[0],
    visitedAt: `${year}-02-02`,
  };
  assert.equal(visitsThisYear([visit]), 1);
});
