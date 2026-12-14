"use client";

import { useState } from "react";
import { PHASES, ROLES, STAGES, type Role } from "@/lib/playbook";
import { daysLate, formatDate, statuses, type State, type Status } from "@/lib/progress";
import { update, useProgress, useToday } from "@/lib/store";
import { Avatar, Bar, LateBadge, pad, PhaseNumber, STAGE_CHIP, StatusChip } from "./bits";
import { PhasePanel } from "./PhasePanel";

type View = "bagan" | "pipeline" | "daftar";
type Row = { i: number; status: Status; late: number; done: number };

function rows(s: State, today: string): Row[] {
  const st = statuses(s);
  return s.phases.map((p, i) => ({
    i,
    status: st[i],
    late: daysLate(p, st[i], today),
    done: p.checks.filter(Boolean).length,
  }));
}

export function ProjectApp() {
  const s = useProgress();
  const [view, setView] = useState<View>("pipeline");
  const [sel, setSel] = useState<number | null>(null);
  const today = useToday();
  const all = rows(s, today);
  const passed = all.filter((r) => r.status === "selesai").length;
  const current = all.find((r) => r.status === "sedang");
  const lateCount = all.filter((r) => r.late > 0).length;

  return (
    <>
      <section id="mulai" className="bg-bg px-5 py-14 sm:px-10 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-bold tracking-widest text-primary">PLAYBOOK WEBSITE · 14 FASE</p>
          <h1 className="mt-3 max-w-3xl text-4xl leading-tight font-extrabold sm:text-5xl">
            Dari kickoff sampai operasi harian, satu gerbang sekali lewat.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Centang syarat lanjut tiap fase. Fase berikutnya baru terbuka setelah semuanya lolos. Progres
            tersimpan otomatis di browser ini.
          </p>

          <label className="mt-8 flex max-w-md flex-col gap-1 text-sm font-semibold text-muted">
            Nama proyek
            <input
              value={s.project}
              maxLength={120}
              placeholder="Misalnya: Website toko kopi"
              onChange={(e) => update((x) => ({ ...x, project: e.target.value }))}
              className="rounded-xl border border-line bg-white px-4 py-3 text-base font-semibold text-ink"
            />
          </label>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <Stat label="Fase sekarang" value={current ? `${pad(current.i)} · ${PHASES[current.i].name}` : "Semua lolos"} />
            <Stat label="Sudah lolos" value={`${passed} dari ${PHASES.length} fase`} />
            <Stat label="Lewat tenggat" value={`${lateCount} fase`} danger={lateCount > 0} />
          </div>

          {current && (
            <button
              type="button"
              onClick={() => setSel(current.i)}
              className="mt-6 rounded-xl bg-primary px-6 py-4 font-bold text-white hover:opacity-90"
            >
              Buka Fase {pad(current.i)} →
            </button>
          )}
        </div>
      </section>

      <section id="proyek" className="px-5 py-14 sm:px-10 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-widest text-primary">ALUR PROYEK</p>
              <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
                {s.project.trim() || "Proyek website"}
              </h2>
              <p className="mt-2 text-muted">
                {PHASES.length} fase · {passed} lolos · klik fase mana saja untuk membuka panelnya
              </p>
            </div>
            <div role="group" aria-label="Tampilan" className="flex rounded-xl bg-gray-soft p-1">
              {(["bagan", "pipeline", "daftar"] as View[]).map((v) => (
                <button
                  key={v}
                  type="button"
                  aria-pressed={view === v}
                  onClick={() => setView(v)}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold capitalize ${view === v ? "bg-white text-ink shadow-sm" : "text-muted"}`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
            {Object.entries(ROLES).map(([k, v]) => (
              <span key={k} className="flex items-center gap-1.5">
                <Avatar role={k as Role} /> {v}
              </span>
            ))}
            <span className="flex items-center gap-1.5">
              <LateBadge days={1} /> fase melewati tenggat
            </span>
          </p>

          <div className="mt-8">
            {view === "bagan" && <Bagan rows={all} passed={passed} onOpen={setSel} />}
            {view === "pipeline" && <Pipeline rows={all} s={s} onOpen={setSel} />}
            {view === "daftar" && <Daftar rows={all} s={s} onOpen={setSel} />}
          </div>
        </div>
      </section>

      <PhasePanel index={sel} onClose={() => setSel(null)} onSelect={setSel} />
    </>
  );
}

function Stat({ label, value, danger }: { label: string; value: string; danger?: boolean }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-4">
      <p className="text-xs font-semibold text-muted">{label}</p>
      <p className={`mt-1 font-bold ${danger ? "text-danger" : ""}`}>{value}</p>
    </div>
  );
}

function dueText(due: string, status: Status) {
  if (!due) return "Tenggat belum diatur";
  return `${status === "selesai" ? "Tenggat" : "Target"} ${formatDate(due)}`;
}

function Bagan({ rows, passed, onOpen }: { rows: Row[]; passed: number; onOpen: (i: number) => void }) {
  return (
    <div className="rounded-3xl bg-bg p-5 sm:p-8">
      <div className="mx-auto w-fit rounded-2xl bg-ink px-6 py-4 text-center text-white">
        <p className="font-bold">Proyek website</p>
        <p className="text-sm opacity-80">
          {PHASES.length} fase · {passed} lolos
        </p>
      </div>
      <div className="mx-auto h-6 w-px bg-gray" />
      <div className="grid gap-4 md:grid-cols-4">
        {STAGES.map((stage) => {
          const list = rows.filter((r) => PHASES[r.i].stage === stage);
          return (
            <div key={stage} className="rounded-2xl border border-line bg-white p-4">
              <div className="flex items-center justify-between">
                <span className={`rounded-full px-3 py-1 text-sm font-bold ${STAGE_CHIP[stage]}`}>{stage}</span>
                <span className="text-xs font-semibold text-muted">
                  {list.filter((r) => r.status === "selesai").length}/{list.length} lolos
                </span>
              </div>
              <ul className="mt-3 flex flex-col gap-1 border-l-2 border-line pl-3">
                {list.map((r) => (
                  <li key={r.i}>
                    <button
                      type="button"
                      onClick={() => onOpen(r.i)}
                      className={`flex w-full items-center gap-2 rounded-xl px-2 py-2 text-left text-sm hover:bg-bg ${r.status === "sedang" ? "bg-primary-soft font-bold" : ""}`}
                    >
                      <PhaseNumber n={r.i} status={r.status} />
                      <span className="flex-1">{PHASES[r.i].name}</span>
                      {r.status === "terkunci" && <span aria-label="terkunci">🔒</span>}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Pipeline({ rows, s, onOpen }: { rows: Row[]; s: State; onOpen: (i: number) => void }) {
  return (
    <div className="-mx-5 flex snap-x gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0 md:grid md:grid-cols-4">
      {STAGES.map((stage) => {
        const list = rows.filter((r) => PHASES[r.i].stage === stage);
        return (
          <div key={stage} className="w-[300px] shrink-0 snap-start rounded-2xl bg-bg p-3 md:w-auto">
            <div className="flex items-center justify-between px-1 pb-3">
              <span className={`text-sm font-bold ${STAGE_CHIP[stage].split(" ")[1]}`}>
                ● {stage} {list.length}
              </span>
              <span className="text-xs font-semibold text-muted">
                {list.filter((r) => r.status === "selesai").length}/{list.length} lolos
              </span>
            </div>
            <div className="flex flex-col gap-3">
              {list.map((r) => (
                <Card key={r.i} r={r} s={s} onOpen={onOpen} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Card({ r, s, onOpen }: { r: Row; s: State; onOpen: (i: number) => void }) {
  const ph = PHASES[r.i];
  const p = s.phases[r.i];
  const nextGate = ph.gates.find((_, j) => !p.checks[j]) ?? ph.gates[0];
  return (
    <button
      type="button"
      onClick={() => onOpen(r.i)}
      className={`w-full rounded-2xl border bg-white p-4 text-left transition-shadow hover:shadow-md ${r.status === "sedang" ? "border-primary ring-1 ring-primary" : "border-line"} ${r.status === "terkunci" ? "opacity-80" : ""}`}
    >
      <span className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold tracking-widest text-muted">FASE {pad(r.i)}</span>
        <StatusChip status={r.status} />
      </span>
      <span className="mt-2 block font-bold">{ph.name}</span>
      <span className="mt-1 block text-sm text-muted">{ph.outputs.join(", ")}</span>
      <span className="mt-3 block rounded-lg bg-bg px-3 py-2 text-xs">
        <b className={STAGE_CHIP[ph.stage].split(" ")[1]}>Gerbang</b> {r.done}/{ph.gates.length} lolos · {nextGate}
      </span>
      <span className="mt-3 flex items-center gap-2 text-xs text-muted">
        <Avatar role={p.owner} />
        <span className="flex-1">{dueText(p.due, r.status)}</span>
        <LateBadge days={r.late} />
      </span>
      {r.status === "sedang" && (
        <span className="mt-3 block rounded-lg bg-primary-soft py-2 text-center text-sm font-bold text-primary">
          Cek syarat lanjut
        </span>
      )}
    </button>
  );
}

type Filter = "semua" | Status | "lewat";

function Daftar({ rows, s, onOpen }: { rows: Row[]; s: State; onOpen: (i: number) => void }) {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<Filter>("semua");
  const [owner, setOwnerFilter] = useState<Role | "semua">("semua");
  const [sort, setSort] = useState<"fase" | "tenggat">("fase");

  const count = (f: Filter) =>
    f === "semua" ? rows.length : rows.filter((r) => (f === "lewat" ? r.late > 0 : r.status === f)).length;

  const shown = rows
    .filter((r) => (filter === "semua" ? true : filter === "lewat" ? r.late > 0 : r.status === filter))
    .filter((r) => owner === "semua" || s.phases[r.i].owner === owner)
    .filter((r) => {
      const t = q.trim().toLowerCase();
      return !t || `${r.i} ${PHASES[r.i].name} ${PHASES[r.i].stage}`.toLowerCase().includes(t);
    })
    .sort((a, b) => {
      if (sort === "fase") return a.i - b.i;
      // Tanpa tenggat ditaruh paling bawah.
      return (s.phases[a.i].due || "9999") < (s.phases[b.i].due || "9999") ? -1 : 1;
    });

  const filters: [Filter, string][] = [
    ["semua", "Semua"],
    ["sedang", "Sedang"],
    ["terkunci", "Terkunci"],
    ["selesai", "Selesai"],
    ["lewat", "Lewat tenggat"],
  ];

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Cari fase…"
          aria-label="Cari fase"
          className="w-full rounded-xl border border-line bg-white px-4 py-2.5 text-sm sm:w-64"
        />
        <div role="group" aria-label="Saring status" className="flex flex-wrap gap-1 rounded-xl border border-line p-1">
          {filters.map(([f, label]) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-lg px-3 py-1.5 text-sm font-semibold ${filter === f ? "bg-ink text-white" : f === "lewat" ? "text-danger" : "text-muted"}`}
            >
              {label} {count(f)}
            </button>
          ))}
        </div>
        <div className="flex gap-2 sm:ml-auto">
          <select
            value={owner}
            onChange={(e) => setOwnerFilter(e.target.value as Role | "semua")}
            aria-label="Saring penanggung jawab"
            className="rounded-xl border border-line bg-white px-3 py-2.5 text-sm font-semibold"
          >
            <option value="semua">PJ: Semua</option>
            {Object.entries(ROLES).map(([k, v]) => (
              <option key={k} value={k}>
                PJ: {v}
              </option>
            ))}
          </select>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as "fase" | "tenggat")}
            aria-label="Urutkan"
            className="rounded-xl border border-line bg-white px-3 py-2.5 text-sm font-semibold"
          >
            <option value="fase">Urutkan: Fase</option>
            <option value="tenggat">Urutkan: Tenggat</option>
          </select>
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border border-line">
        <table className="w-full text-left text-sm">
          <thead className="bg-bg text-xs font-bold tracking-wider text-muted">
            <tr>
              <th className="px-4 py-3">FASE</th>
              <th className="hidden px-4 py-3 md:table-cell">TAHAP</th>
              <th className="px-4 py-3">STATUS</th>
              <th className="hidden px-4 py-3 md:table-cell">PENANGGUNG JAWAB</th>
              <th className="hidden px-4 py-3 sm:table-cell">TENGGAT</th>
              <th className="hidden px-4 py-3 lg:table-cell">SYARAT LANJUT</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => {
              const ph = PHASES[r.i];
              const p = s.phases[r.i];
              return (
                <tr
                  key={r.i}
                  onClick={() => onOpen(r.i)}
                  className={`cursor-pointer border-t border-line hover:bg-bg ${r.status === "sedang" ? "bg-primary-soft/50" : ""}`}
                >
                  <td className="px-4 py-3">
                    <button type="button" className="flex items-center gap-3 text-left font-semibold">
                      <PhaseNumber n={r.i} status={r.status} />
                      {ph.name}
                    </button>
                  </td>
                  <td className="hidden px-4 py-3 md:table-cell">
                    <span className={`rounded-md px-2 py-0.5 text-xs font-bold ${STAGE_CHIP[ph.stage]}`}>{ph.stage}</span>
                  </td>
                  <td className="px-4 py-3">
                    <StatusChip status={r.status} />
                  </td>
                  <td className="hidden px-4 py-3 md:table-cell">
                    <span className="flex items-center gap-2">
                      <Avatar role={p.owner} /> {ROLES[p.owner]}
                    </span>
                  </td>
                  <td className={`hidden px-4 py-3 sm:table-cell ${r.late > 0 ? "font-semibold text-danger" : "text-muted"}`}>
                    {p.due ? formatDate(p.due) : "—"}
                    {r.late > 0 && ` · lewat ${r.late} hari`}
                  </td>
                  <td className="hidden px-4 py-3 lg:table-cell">
                    <span className="flex items-center gap-3">
                      <span className="w-24">
                        <Bar
                          value={r.done}
                          max={ph.gates.length}
                          tone={r.done === ph.gates.length ? "bg-rawat" : "bg-primary"}
                        />
                      </span>
                      {r.done}/{ph.gates.length}
                    </span>
                  </td>
                </tr>
              );
            })}
            {shown.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-muted">
                  Tidak ada fase yang cocok.
                </td>
              </tr>
            )}
          </tbody>
        </table>
        <p className="flex flex-wrap justify-between gap-2 border-t border-line bg-bg px-4 py-3 text-xs text-muted">
          <span>
            Menampilkan {shown.length} dari {rows.length} fase
          </span>
          <span>Klik baris untuk membuka panel kartu</span>
        </p>
      </div>
    </div>
  );
}
