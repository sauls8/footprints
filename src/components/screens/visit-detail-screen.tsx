"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BottomPanel } from "@/components/bottom-panel";
import { StarRating } from "@/components/star-rating";
import { VisitMap } from "@/components/visit-map";
import {
  VisitForm,
  draftFromVisit,
  toVisitPayload,
} from "@/components/visit-form";
import { useFootprints } from "@/lib/store";

export function VisitDetailScreen({ id }: { id: string }) {
  const { visits, journal, updateVisit, deleteVisit, ready } = useFootprints();
  const visit = visits.find((item) => item.id === id);
  const entries = journal.filter((entry) => entry.visitId === id);
  const router = useRouter();
  const [editing, setEditing] = useState(false);

  if (!ready) {
    return (
      <div className="px-5 text-sm text-[#8a7462]">Opening this visit…</div>
    );
  }

  if (!visit) {
    return (
      <div className="px-5">
        <h1 className="font-heading text-2xl">Visit missing</h1>
        <p className="mt-2 text-sm text-[#6f5b49]">
          That footprint is not in local storage. It may have been deleted.
        </p>
        <Link
          href="/visits"
          className="mt-4 inline-flex h-8 items-center rounded-lg bg-[#8b3a2a] px-3 text-sm text-white"
        >
          Back to visits
        </Link>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-0 flex-1 flex-col overflow-y-auto px-5 pb-5">
      <Link
        href="/visits"
        className="mb-3 inline-flex items-center gap-1 text-sm text-[#8b3a2a]"
      >
        <ArrowLeft className="size-4" />
        Visits
      </Link>
      <p className="text-xs uppercase tracking-wide text-[#8a7462]">
        {visit.city}, {visit.country}
      </p>
      <h1 className="font-heading text-3xl leading-tight">{visit.title}</h1>
      <p className="text-[#6f5b49]">{visit.placeName}</p>
      <div className="mt-2 flex items-center gap-3">
        <StarRating value={visit.rating} />
        <span className="text-sm capitalize text-[#8a7462]">{visit.mood}</span>
      </div>
      <div className="mt-4 h-44 overflow-hidden rounded-2xl border border-[#eadccb]">
        <VisitMap
          visits={[visit]}
          focus={{ lat: visit.lat, lng: visit.lng }}
        />
      </div>
      <p className="mt-4 text-sm leading-6 text-[#3d3126]">
        {visit.notes || "No field notes attached to this visit yet."}
      </p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        <span className="rounded-full bg-[#efe4d4] px-2 py-0.5 text-[11px]">
          {visit.visitedAt}
        </span>
        {visit.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-[#efe4d4] px-2 py-0.5 text-[11px]">
            {tag}
          </span>
        ))}
      </div>
      {entries.length > 0 && (
        <section className="mt-5">
          <h2 className="mb-2 font-heading text-lg">Linked journal</h2>
          <div className="space-y-2">
            {entries.map((entry) => (
              <div
                key={entry.id}
                className="rounded-2xl border border-[#eadccb] bg-white/70 p-3"
              >
                <p className="font-medium">{entry.title}</p>
                <p className="text-sm text-[#5d4c3d]">{entry.body}</p>
              </div>
            ))}
          </div>
        </section>
      )}
      <div className="mt-5 flex gap-2">
        <Button
          variant="outline"
          className="flex-1"
          onClick={() => setEditing(true)}
        >
          Edit
        </Button>
        <Button
          variant="destructive"
          className="flex-1"
          onClick={() => {
            deleteVisit(visit.id);
            router.push("/visits");
          }}
        >
          Delete
        </Button>
      </div>
      <BottomPanel
        open={editing}
        title="Edit visit"
        description="Updates save on this device."
      >
        <VisitForm
          initial={draftFromVisit(visit)}
          submitLabel="Save changes"
          onCancel={() => setEditing(false)}
          onSubmit={(draft) => {
            updateVisit(visit.id, toVisitPayload(draft));
            setEditing(false);
          }}
        />
      </BottomPanel>
    </div>
  );
}
