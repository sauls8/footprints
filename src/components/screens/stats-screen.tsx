"use client";

import { Button } from "@/components/ui/button";
import {
  averageRating,
  computeAchievements,
  uniquePlaces,
  visitsThisYear,
} from "@/lib/stats";
import { useFootprints } from "@/lib/store";

export function StatsScreen() {
  const { visits, journal, resetDemo, ready } = useFootprints();
  const achievements = computeAchievements(visits);
  const countries = uniquePlaces(visits, "country");
  const cities = uniquePlaces(visits, "city");

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-5 pb-5">
      <h1 className="font-heading text-2xl">Exploration</h1>
      <p className="mb-4 text-sm text-[#8a7462]">
        Quiet stats and stamps. Not a leaderboard.
      </p>
      {!ready ? (
        <p className="text-sm text-[#8a7462]">Counting footprints…</p>
      ) : visits.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#d9c7b2] bg-white/50 p-6 text-sm text-[#6f5b49]">
          Stats appear after the first visit. Log a place on the map to start
          the atlas.
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Visits" value={String(visits.length)} />
            <Stat label="Countries" value={String(countries)} />
            <Stat label="Cities" value={String(cities)} />
            <Stat label="Avg rating" value={averageRating(visits).toFixed(1)} />
            <Stat label="This year" value={String(visitsThisYear(visits))} />
            <Stat label="Journal pages" value={String(journal.length)} />
          </div>
          <h2 className="mt-6 mb-3 font-heading text-lg">Stamps</h2>
          <div className="space-y-2">
            {achievements.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-[#eadccb] bg-white/80 p-4"
              >
                <div className="flex items-center justify-between">
                  <p className="font-medium">{item.title}</p>
                  <span className="text-xs text-[#8a7462]">
                    {item.unlocked ? "Earned" : `${item.progress}/${item.goal}`}
                  </span>
                </div>
                <p className="text-sm text-[#6f5b49]">{item.description}</p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#eadccb]">
                  <div
                    className="h-full bg-[#8b3a2a]"
                    style={{
                      width: `${Math.round((item.progress / item.goal) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </>
      )}
      <Button
        variant="outline"
        className="mt-6"
        onClick={() => {
          if (
            confirm(
              "Replace local data with the demo atlas used in Progress Report 5?"
            )
          ) {
            resetDemo();
          }
        }}
      >
        Restore demo atlas
      </Button>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-[#eadccb] bg-white/80 p-4">
      <p className="text-xs uppercase tracking-wide text-[#8a7462]">{label}</p>
      <p className="font-heading text-3xl">{value}</p>
    </div>
  );
}
