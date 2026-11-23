"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { StarRating } from "@/components/star-rating";
import type { Visit, VisitMood } from "@/lib/types";

const moods: VisitMood[] = ["wonder", "calm", "joy", "nostalgia", "adventure"];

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
}

export function emptyDraft(lat = 41.88, lng = -87.62): VisitDraft {
  return {
    title: "",
    placeName: "",
    city: "",
    country: "",
    lat,
    lng,
    visitedAt: new Date().toISOString().slice(0, 10),
    rating: 4,
    notes: "",
    tags: "",
    mood: "wonder",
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
  };
}

export function VisitForm({
  initial,
  submitLabel,
  onSubmit,
  onCancel,
}: {
  initial: VisitDraft;
  submitLabel: string;
  onSubmit: (draft: VisitDraft) => void;
  onCancel: () => void;
}) {
  const [draft, setDraft] = useState(initial);
  const [latText, setLatText] = useState(String(initial.lat));
  const [lngText, setLngText] = useState(String(initial.lng));
  const [error, setError] = useState<string | null>(null);

  return (
    <form
      className="flex flex-col gap-3"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        const lat = Number(latText);
        const lng = Number(lngText);
        if (!draft.title.trim() || !draft.placeName.trim()) {
          setError("Add a title and place name.");
          return;
        }
        if (!draft.city.trim() || !draft.country.trim()) {
          setError("Add a city and country.");
          return;
        }
        if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
          setError("Latitude and longitude need to be numbers.");
          return;
        }
        if (!draft.visitedAt) {
          setError("Pick the date you visited.");
          return;
        }
        setError(null);
        onSubmit({ ...draft, lat, lng });
      }}
    >
      {error && (
        <p className="rounded-lg bg-[#f4e1d8] px-3 py-2 text-sm text-[#8b3a2a]">
          {error}
        </p>
      )}
      <Field label="Memory title">
        <Input
          value={draft.title}
          placeholder="Sunset from the overlook"
          onChange={(e) => setDraft({ ...draft, title: e.target.value })}
        />
      </Field>
      <Field label="Place">
        <Input
          value={draft.placeName}
          placeholder="Place name"
          onChange={(e) => setDraft({ ...draft, placeName: e.target.value })}
        />
      </Field>
      <Field label="City">
        <Input
          value={draft.city}
          placeholder="Chicago"
          onChange={(e) => setDraft({ ...draft, city: e.target.value })}
        />
      </Field>
      <Field label="Country">
        <Input
          value={draft.country}
          placeholder="United States"
          onChange={(e) => setDraft({ ...draft, country: e.target.value })}
        />
      </Field>
      <Field label="Latitude">
        <Input
          inputMode="decimal"
          value={latText}
          onChange={(e) => setLatText(e.target.value)}
        />
      </Field>
      <Field label="Longitude">
        <Input
          inputMode="decimal"
          value={lngText}
          onChange={(e) => setLngText(e.target.value)}
        />
      </Field>
      <Field label="Visited">
        <Input
          type="date"
          value={draft.visitedAt}
          onChange={(e) => setDraft({ ...draft, visitedAt: e.target.value })}
        />
      </Field>
      <div className="flex items-center justify-between rounded-xl border border-[#eadccb] bg-white/70 px-3 py-2">
        <Label>Rating</Label>
        <StarRating
          value={draft.rating}
          onChange={(rating) => setDraft({ ...draft, rating })}
        />
      </div>
      <Field label="Mood">
        <div className="flex flex-wrap gap-1.5">
          {moods.map((mood) => (
            <button
              key={mood}
              type="button"
              onClick={() => setDraft({ ...draft, mood })}
              className={`rounded-full px-2.5 py-1 text-xs capitalize ${
                draft.mood === mood
                  ? "bg-[#8b3a2a] text-white"
                  : "bg-[#efe4d4] text-[#6f5b49]"
              }`}
            >
              {mood}
            </button>
          ))}
        </div>
      </Field>
      <Field label="Tags">
        <Input
          value={draft.tags}
          placeholder="food, weekend, nature"
          onChange={(e) => setDraft({ ...draft, tags: e.target.value })}
        />
      </Field>
      <Field label="Notes">
        <Textarea
          rows={4}
          value={draft.notes}
          placeholder="What do you want to remember?"
          onChange={(e) => setDraft({ ...draft, notes: e.target.value })}
        />
      </Field>
      <div className="flex gap-2 pt-1">
        <Button type="button" variant="outline" className="flex-1" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" className="flex-1 bg-[#8b3a2a] hover:bg-[#743124]">
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="text-[#6f5b49]">{label}</span>
      {children}
    </label>
  );
}

export function toVisitPayload(draft: VisitDraft) {
  return {
    title: draft.title.trim(),
    placeName: draft.placeName.trim(),
    city: draft.city.trim(),
    country: draft.country.trim(),
    lat: draft.lat,
    lng: draft.lng,
    visitedAt: draft.visitedAt,
    rating: draft.rating,
    notes: draft.notes.trim(),
    tags: draft.tags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean),
    photos: [] as string[],
    mood: draft.mood,
  };
}
