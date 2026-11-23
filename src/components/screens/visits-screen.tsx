"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { StarRating } from "@/components/star-rating";
import { useFootprints } from "@/lib/store";

export function VisitsScreen() {
  const { visits, ready } = useFootprints();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return visits;
    return visits.filter((visit) =>
      [visit.title, visit.placeName, visit.city, visit.country, ...visit.tags]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [query, visits]);

  return (
    <div className="flex min-h-0 flex-1 flex-col px-5">
      <h1 className="font-heading text-2xl">Visits</h1>
      <p className="mb-3 text-sm text-[#8a7462]">
        Search, open, edit, or delete any logged place.
      </p>
      <div className="relative mb-4">
        <Search className="absolute top-2.5 left-3 size-4 text-[#8a7462]" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search city, tag, or place"
          className="pl-9"
        />
      </div>
      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto pb-4">
        {!ready && (
          <p className="text-sm text-[#8a7462]">Loading visits…</p>
        )}
        {ready && filtered.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[#d9c7b2] bg-white/50 p-6 text-sm text-[#6f5b49]">
            {visits.length === 0
              ? "No visits yet. Open the map and tap a location to log your first footprint."
              : `Nothing matches “${query}”. Try a city name or a tag like food.`}
          </div>
        )}
        {filtered.map((visit) => (
          <Link
            key={visit.id}
            href={`/visits/${visit.id}`}
            className="block rounded-2xl border border-[#eadccb] bg-white/80 p-4 shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-wide text-[#8a7462]">
                  {visit.city}, {visit.country}
                </p>
                <h2 className="font-heading text-lg leading-tight">
                  {visit.title}
                </h2>
                <p className="text-sm text-[#6f5b49]">{visit.placeName}</p>
              </div>
              <StarRating value={visit.rating} size="sm" />
            </div>
            <p className="mt-2 line-clamp-2 text-sm text-[#5d4c3d]">
              {visit.notes || "No notes yet."}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-[#efe4d4] px-2 py-0.5 text-[11px] text-[#6f5b49]">
                {visit.visitedAt}
              </span>
              {visit.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[#efe4d4] px-2 py-0.5 text-[11px] text-[#6f5b49]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
