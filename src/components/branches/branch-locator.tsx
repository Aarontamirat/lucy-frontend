"use client";

import { useMemo, useState } from "react";
import { MapPinned, Phone, ExternalLink, Search, Mail } from "lucide-react";
import type { Branch } from "@/types/cms";
import { Input } from "@/components/ui/input";

export function BranchLocator({ branches }: { branches: Branch[] }) {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState<"all" | Branch["region"]>("all");
  const visible = useMemo(
    () =>
      branches.filter(
        (branch) =>
          (region === "all" || branch.region === region) &&
          `${branch.name} ${branch.address}`
            .toLowerCase()
            .includes(query.toLowerCase()),
      ),
    [branches, query, region],
  );
  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="flex gap-2"
          role="group"
          aria-label="Branch region filter">
          {(["all", "addis-ababa", "regional"] as const).map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setRegion(value)}
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${region === value ? "bg-[var(--action)] text-white" : "bg-[var(--surface-muted)] text-[var(--ink-muted)] hover:text-[var(--ink)]"}`}>
              {value === "all"
                ? "All locations"
                : value === "addis-ababa"
                  ? "Addis Ababa"
                  : "Regional"}
            </button>
          ))}
        </div>
        <label className="relative block w-full sm:max-w-xs">
          <span className="sr-only">Search branches</span>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--ink-muted)]"
          />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by branch or area"
            className="pl-9"
          />
        </label>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((branch) => (
          <article
            key={branch.documentId}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <span className="flex size-10 items-center justify-center rounded-xl bg-[var(--surface-muted)] text-[var(--action)]">
              <MapPinned className="size-5" />
            </span>
            <h2 className="mt-5 font-serif text-xl font-bold text-[var(--ink)]">
              {branch.name}
            </h2>
            <p className="mt-2 text-sm leading-6 text-(--ink-muted)">
              {branch.address}
            </p>
            <div className="mt-5 space-y-2 text-sm">
              {branch.phone ? (
                <a
                  href={`tel:${branch.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-2 font-semibold text-(--ink) transition hover:text-(--action)">
                  <Phone className="size-4 text-(--action)" />
                  {branch.phone}
                </a>
              ) : null}
              {branch.email ? (
                <a
                  href={`tel:${branch.email.replace(/\s/g, "")}`}
                  className="flex items-center gap-2 font-semibold text-[var(--ink)] transition hover:text-[var(--action)]">
                  <Mail className="size-4 text-[var(--action)]" />
                  {branch.email}
                </a>
              ) : null}
              {branch.mapUrl ? (
                <a
                  href={branch.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 font-semibold text-[var(--action)]">
                  <ExternalLink className="size-4" />
                  View on map
                </a>
              ) : null}
            </div>
            {branch.openingHours ? (
              <p className="mt-5 border-t border-[var(--border)] pt-4 text-xs text-[var(--ink-muted)]">
                {branch.openingHours}
              </p>
            ) : null}
          </article>
        ))}
      </div>
      {!visible.length ? (
        <p className="rounded-2xl bg-[var(--surface-muted)] p-6 text-sm text-[var(--ink-muted)]">
          No branches match your search.
        </p>
      ) : null}
    </div>
  );
}
