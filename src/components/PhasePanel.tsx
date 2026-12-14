"use client";

import { useEffect, useRef } from "react";
import { PHASES, PROMPTS, ROLES, type Role } from "@/lib/playbook";
import { daysLate, pass, setDue, setOwner, statuses, toggleCheck } from "@/lib/progress";
import { update, useProgress, useToday } from "@/lib/store";
import { Bar, CopyButton, LateBadge, pad, STAGE_CHIP, StatusChip } from "./bits";

type Props = { index: number | null; onClose: () => void; onSelect: (i: number) => void };

// Panel kartu: <dialog> asli, jadi fokus, Esc, dan backdrop ditangani browser.
export function PhasePanel({ index, onClose, onSelect }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (index !== null && !d.open) d.showModal();
    if (index === null && d.open) d.close();
    d.scrollTop = 0; // pindah fase: mulai dari atas panel
  }, [index]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      aria-label="Detail fase"
      className="m-0 ml-auto h-dvh max-h-dvh w-full max-w-[560px] bg-white p-0 text-ink backdrop:bg-ink/50 max-sm:mt-auto max-sm:h-auto max-sm:max-h-[88dvh] max-sm:max-w-none max-sm:rounded-t-3xl"
    >
      {index !== null && (
        <PanelBody key={index} i={index} onSelect={onSelect} onClose={() => ref.current?.close()} />
      )}
    </dialog>
  );
}

function PanelBody({ i, onSelect, onClose }: { i: number; onSelect: (i: number) => void; onClose: () => void }) {
  const s = useProgress();
  const st = statuses(s);
  const ph = PHASES[i];
  const p = s.phases[i];
  const status = st[i];
  const locked = status === "terkunci";
  const done = p.checks.filter(Boolean).length;
  const all = done === p.checks.length;
  const current = st.indexOf("sedang");
  const late = daysLate(p, status, useToday());
  const prompt = ph.prompt ? PROMPTS[ph.prompt] : null;
  const last = i === PHASES.length - 1;

  return (
    <div className="flex flex-col gap-5 p-6 sm:p-8">
      <div className="mx-auto -mt-2 h-1 w-10 rounded-full bg-line sm:hidden" />
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-widest text-primary">
            FASE {pad(i)} · TAHAP {ph.stage.toUpperCase()}
          </p>
          <h2 className="mt-2 text-2xl font-extrabold">{ph.name}</h2>
          <p className="mt-1 text-sm text-muted">Rincian ada di {ph.section} playbook.</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup panel"
          className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-muted hover:bg-bg"
        >
          ✕
        </button>
      </div>

      <div className="flex flex-wrap items-end gap-3">
        <StatusChip status={status} />
        <label className="flex flex-col gap-1 text-xs font-semibold text-muted">
          Penanggung jawab
          <select
            value={p.owner}
            onChange={(e) => update((x) => setOwner(x, i, e.target.value as Role))}
            className="rounded-lg border border-line bg-white px-2 py-1.5 text-sm font-semibold text-ink"
          >
            {Object.entries(ROLES).map(([k, v]) => (
              <option key={k} value={k}>
                {k} · {v}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-xs font-semibold text-muted">
          Tenggat
          <input
            type="date"
            value={p.due}
            onChange={(e) => update((x) => setDue(x, i, e.target.value))}
            className="rounded-lg border border-line bg-white px-2 py-1 text-sm font-semibold text-ink"
          />
        </label>
        <LateBadge days={late} />
      </div>

      {locked && (
        <div className="rounded-2xl border border-dashed border-danger bg-danger-soft p-4 text-sm text-danger">
          <p className="font-bold">Terkunci sampai Fase {pad(current)} lolos.</p>
          <p className="mt-1">
            {s.phases[current].checks.filter((c) => !c).length} syarat Fase {pad(current)} belum dicentang.
          </p>
          <button
            type="button"
            onClick={() => onSelect(current)}
            className="mt-3 rounded-lg bg-white px-3 py-1.5 font-bold text-danger"
          >
            Buka Fase {pad(current)} →
          </button>
        </div>
      )}

      <section aria-labelledby="syarat">
        <div className="flex items-baseline justify-between">
          <h3 id="syarat" className="font-bold">
            Syarat lanjut
          </h3>
          <span className={`text-sm font-semibold ${all ? "text-rawat" : "text-rilis"}`}>
            {done} dari {p.checks.length} lolos
          </span>
        </div>
        <div className="mt-2">
          <Bar value={done} max={p.checks.length} tone={all ? "bg-rawat" : "bg-primary"} />
        </div>
        <ul className="mt-3 flex flex-col gap-1 rounded-2xl bg-bg p-1">
          {ph.gates.map((g, j) => (
            <li key={g}>
              <label
                className={`flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-sm ${locked ? "opacity-60" : "cursor-pointer"}`}
              >
                <input
                  type="checkbox"
                  checked={p.checks[j]}
                  disabled={locked}
                  onChange={() => update((x) => toggleCheck(x, i, j))}
                  className="size-5 shrink-0 accent-rawat"
                />
                <span className={p.checks[j] ? "text-muted line-through" : ""}>{g}</span>
              </label>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="hasil">
        <h3 id="hasil" className="font-bold">
          Hasil wajib
        </h3>
        <ul className="mt-2 flex flex-wrap gap-2">
          {ph.outputs.map((o) => (
            <li key={o} className={`rounded-full px-3 py-1 text-xs font-semibold ${STAGE_CHIP[ph.stage]}`}>
              {o}
            </li>
          ))}
        </ul>
      </section>

      {status === "sedang" && (
        <div>
          <button
            type="button"
            disabled={!all}
            onClick={() => {
              update((x) => pass(x, i));
              if (!last) onSelect(i + 1);
            }}
            className="w-full rounded-xl bg-primary px-4 py-4 font-bold text-white disabled:cursor-not-allowed disabled:bg-line disabled:text-muted"
          >
            {last ? "Tandai proyek selesai" : `Tandai lolos & buka Fase ${pad(i + 1)} →`}
          </button>
          {!all && (
            <p className="mt-2 text-center text-sm text-muted">
              Aktif setelah {p.checks.length} syarat dicentang.
            </p>
          )}
        </div>
      )}
      {status === "selesai" && (
        <p className="rounded-xl bg-rawat-soft px-4 py-3 text-sm text-rawat">
          <b>✓ Fase ini sudah lolos.</b> Cabut satu centang untuk membuka ulang; fase sesudahnya ikut terkunci.
        </p>
      )}

      {prompt && (
        <section aria-labelledby="prompt" className="rounded-2xl border border-line p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 id="prompt" className="font-bold">
              Prompt: {prompt.title} <span className="font-normal text-muted">({prompt.tool})</span>
            </h3>
            <CopyButton text={prompt.text} />
          </div>
          <pre className="mt-3 overflow-x-auto rounded-xl bg-bg p-3 font-mono text-xs leading-relaxed whitespace-pre-wrap">
            {prompt.text}
          </pre>
        </section>
      )}
    </div>
  );
}
