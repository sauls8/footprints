"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BottomPanel } from "@/components/bottom-panel";
import { VisitMap } from "@/components/visit-map";
import {
  VisitForm,
  emptyDraft,
  toVisitPayload,
  type VisitDraft,
} from "@/components/visit-form";
import { useFootprints } from "@/lib/store";

export function MapScreen() {
  const { visits, addVisit, ready } = useFootprints();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<VisitDraft>(emptyDraft());
  const latest = visits[0];

  const hint = useMemo(() => {
    if (!ready) return "Loading your map…";
    if (visits.length === 0) return "Tap the map to drop your first footprint.";
    return `${visits.length} places remembered`;
  }, [ready, visits.length]);

  return (
    <div className="relative flex min-h-0 flex-1 flex-col">
      <div className="flex items-end justify-between px-5 pb-3">
        <div>
          <h1 className="font-heading text-2xl">Your map</h1>
          <p className="text-sm text-[#8a7462]">{hint}</p>
        </div>
        <Button
          size="sm"
          className="bg-[#8b3a2a] hover:bg-[#743124]"
          onClick={() => {
            setDraft(emptyDraft(latest?.lat ?? 41.88, latest?.lng ?? -87.62));
            setOpen(true);
          }}
        >
          <Plus className="size-4" />
          Log visit
        </Button>
      </div>
      <div className="relative min-h-0 flex-1 overflow-hidden border-y border-[#eadccb]">
        {ready ? (
          <VisitMap
            visits={visits}
            onSelect={(id) => router.push(`/visits/${id}`)}
            onPickLocation={(lat, lng) => {
              setDraft(emptyDraft(Number(lat.toFixed(5)), Number(lng.toFixed(5))));
              setOpen(true);
            }}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-[#8a7462]">
            Drawing the atlas…
          </div>
        )}
      </div>
      <p className="px-5 py-3 text-xs text-[#8a7462]">
        Tap a pin to open the memory. Tap empty map to add a visit at that
        coordinate — no account required, everything stays on this device.
      </p>
      <BottomPanel
        open={open}
        title="New footprint"
        description="Place, date, rating, and a few notes."
      >
        <VisitForm
          key={`${draft.lat}-${draft.lng}-${open}`}
          initial={draft}
          submitLabel="Save visit"
          onCancel={() => setOpen(false)}
          onSubmit={(next) => {
            const created = addVisit(toVisitPayload(next));
            setOpen(false);
            router.push(`/visits/${created.id}`);
          }}
        />
      </BottomPanel>
    </div>
  );
}
