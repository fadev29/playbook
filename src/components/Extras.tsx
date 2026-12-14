"use client";

import { useState } from "react";
import { GO_LIVE, LESSONS, PHASES } from "@/lib/playbook";
import { initialState, statuses, toggleGoLive } from "@/lib/progress";
import { update, useProgress } from "@/lib/store";
import { Bar } from "./bits";

const LINKS = [
  ["#proyek", "Alur"],
  ["#prinsip", "Prinsip"],
  ["#golive", "Go-live"],
  ["#prompt", "Prompt"],
  ["#pelajaran", "Pelajaran"],
];

export function TopNav() {
  const s = useProgress();
  const passed = statuses(s).filter((x) => x === "selesai").length;
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-5 py-3 sm:px-10">
        <a href="#mulai" className="shrink-0 font-extrabold">
          Playbook<span className="text-primary">.</span>
        </a>
        <nav className="flex flex-1 gap-1 overflow-x-auto text-sm font-semibold text-muted">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} className="shrink-0 rounded-lg px-3 py-2 hover:bg-bg hover:text-ink">
              {label}
            </a>
          ))}
        </nav>
        <div className="hidden w-36 shrink-0 sm:block">
          <p className="text-right text-xs font-semibold text-muted">
            {passed}/{PHASES.length} fase lolos
          </p>
          <div className="mt-1">
            <Bar value={passed} max={PHASES.length} tone="bg-primary" />
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            if (confirm("Hapus semua progres proyek di browser ini? Tidak bisa dibatalkan.")) update(() => initialState());
          }}
          className="shrink-0 rounded-lg border border-line px-3 py-2 text-xs font-semibold text-muted hover:text-danger"
        >
          Reset
        </button>
      </div>
    </header>
  );
}

export function GoLiveChecklist() {
  const s = useProgress();
  const done = s.goLive.filter(Boolean).length;
  return (
    <div className="rounded-3xl border border-line bg-white p-5 sm:p-8">
      <div className="flex items-baseline justify-between">
        <p className="font-bold">
          {done} dari {GO_LIVE.length} beres
        </p>
        <p className="text-sm text-muted">Dipakai di Fase 12</p>
      </div>
      <div className="mt-2">
        <Bar value={done} max={GO_LIVE.length} />
      </div>
      <ul className="mt-4 grid gap-1 md:grid-cols-2">
        {GO_LIVE.map((item, j) => (
          <li key={item}>
            <label className="flex cursor-pointer items-start gap-3 rounded-xl px-3 py-2.5 text-sm hover:bg-bg">
              <input
                type="checkbox"
                checked={s.goLive[j]}
                onChange={() => update((x) => toggleGoLive(x, j))}
                className="mt-0.5 size-5 shrink-0 accent-rawat"
              />
              <span className={s.goLive[j] ? "text-muted line-through" : ""}>{item}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Lessons() {
  const areas = ["Semua", ...new Set(LESSONS.map((l) => l[1]))];
  const [area, setArea] = useState("Semua");
  const shown = LESSONS.filter((l) => area === "Semua" || l[1] === area);
  return (
    <div>
      <div role="group" aria-label="Saring area" className="flex flex-wrap gap-2">
        {areas.map((a) => (
          <button
            key={a}
            type="button"
            aria-pressed={area === a}
            onClick={() => setArea(a)}
            className={`rounded-full border px-3 py-1.5 text-sm font-semibold ${area === a ? "border-ink bg-ink text-white" : "border-line bg-white text-muted"}`}
          >
            {a}
          </button>
        ))}
      </div>
      <ul className="mt-4 grid gap-3 md:grid-cols-2">
        {shown.map(([problem, tag, rule]) => (
          <li key={problem} className="rounded-2xl border border-line bg-white p-4">
            <p className="text-xs font-bold tracking-wider text-muted">{tag.toUpperCase()}</p>
            <p className="mt-1 text-sm text-muted">{problem}</p>
            <p className="mt-2 font-semibold">→ {rule}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
