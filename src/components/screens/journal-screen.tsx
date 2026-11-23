"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { BottomPanel } from "@/components/bottom-panel";
import { useFootprints } from "@/lib/store";

export function JournalScreen() {
  const { journal, visits, addJournal, deleteJournal, ready } = useFootprints();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [visitId, setVisitId] = useState<string>("");

  function reset() {
    setTitle("");
    setBody("");
    setVisitId("");
  }

  return (
    <div className="relative flex min-h-0 flex-1 flex-col px-5">
      <div className="mb-3 flex items-end justify-between">
        <div>
          <h1 className="font-heading text-2xl">Journal</h1>
          <p className="text-sm text-[#8a7462]">
            Longer notes, optionally pinned to a visit.
          </p>
        </div>
        <Button
          size="sm"
          className="bg-[#8b3a2a] hover:bg-[#743124]"
          onClick={() => setOpen(true)}
        >
          New entry
        </Button>
      </div>
      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto pb-4">
        {!ready && <p className="text-sm text-[#8a7462]">Opening notebook…</p>}
        {ready && journal.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[#d9c7b2] bg-white/50 p-6 text-sm text-[#6f5b49]">
            The notebook is empty. Write a field note, then optionally attach it
            to a place on the map.
          </div>
        )}
        {journal.map((entry) => {
          const visit = visits.find((item) => item.id === entry.visitId);
          return (
            <article
              key={entry.id}
              className="rounded-2xl border border-[#eadccb] bg-white/80 p-4"
            >
              <p className="text-[11px] uppercase tracking-wide text-[#8a7462]">
                {new Date(entry.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
              <h2 className="font-heading text-xl">{entry.title}</h2>
              <p className="mt-1 text-sm leading-6 text-[#3d3126]">{entry.body}</p>
              {visit && (
                <Link
                  href={`/visits/${visit.id}`}
                  className="mt-3 inline-block text-sm text-[#8b3a2a]"
                >
                  Linked visit: {visit.placeName}
                </Link>
              )}
              <button
                type="button"
                className="mt-3 block text-xs text-[#a15b4a]"
                onClick={() => deleteJournal(entry.id)}
              >
                Delete entry
              </button>
            </article>
          );
        })}
      </div>
      <BottomPanel
        open={open}
        title="Field note"
        description="Write it, then optionally attach it to a visit."
      >
        <form
          className="flex flex-col gap-3"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            if (!title.trim() || !body.trim()) return;
            addJournal({
              title: title.trim(),
              body: body.trim(),
              visitId: visitId || null,
            });
            reset();
            setOpen(false);
          }}
        >
          <Input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <Textarea
            rows={5}
            placeholder="What happened, and why does it matter later?"
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
          <label className="text-sm text-[#6f5b49]">
            Attach to a visit
            <select
              className="mt-1 h-9 w-full rounded-lg border border-[#eadccb] bg-white px-2 text-sm"
              value={visitId}
              onChange={(e) => setVisitId(e.target.value)}
            >
              <option value="">Unlinked</option>
              {visits.map((visit) => (
                <option key={visit.id} value={visit.id}>
                  {visit.placeName} — {visit.city}
                </option>
              ))}
            </select>
          </label>
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => {
                reset();
                setOpen(false);
              }}
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1 bg-[#8b3a2a] hover:bg-[#743124]">
              Save entry
            </Button>
          </div>
        </form>
      </BottomPanel>
    </div>
  );
}
