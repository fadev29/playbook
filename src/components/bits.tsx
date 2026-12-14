"use client";

import { useState } from "react";
import type { Role, Stage } from "@/lib/playbook";
import type { Status } from "@/lib/progress";

export const STAGE_CHIP: Record<Stage, string> = {
  Rencana: "bg-rencana-soft text-rencana",
  Bangun: "bg-bangun-soft text-bangun",
  Rilis: "bg-rilis-soft text-rilis",
  Rawat: "bg-rawat-soft text-rawat",
};

export const pad = (n: number) => String(n).padStart(2, "0");

export function StatusChip({ status }: { status: Status }) {
  const style = {
    selesai: "bg-rawat-soft text-rawat",
    sedang: "bg-primary-soft text-primary",
    terkunci: "bg-gray-soft text-muted",
  }[status];
  const label = { selesai: "✓ Selesai", sedang: "● Sedang jalan", terkunci: "Terkunci" }[status];
  return <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-bold ${style}`}>{label}</span>;
}

export function PhaseNumber({ n, status }: { n: number; status: Status }) {
  const style = {
    selesai: "bg-rawat-soft text-rawat",
    sedang: "bg-primary text-white",
    terkunci: "bg-gray-soft text-muted",
  }[status];
  return (
    <span className={`grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold ${style}`}>{n}</span>
  );
}

export function Avatar({ role }: { role: Role }) {
  return (
    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary-soft text-[11px] font-bold text-primary">
      {role}
    </span>
  );
}

export function LateBadge({ days }: { days: number }) {
  if (days <= 0) return null;
  return (
    <span className="shrink-0 rounded-full bg-danger-soft px-2 py-0.5 text-xs font-bold text-danger">
      Lewat {days} hari
    </span>
  );
}

export function Bar({ value, max, tone = "bg-rawat" }: { value: number; max: number; tone?: string }) {
  return (
    <span className="block h-1.5 w-full overflow-hidden rounded-full bg-line">
      <span className={`block h-full rounded-full ${tone}`} style={{ width: `${(value / max) * 100}%` }} />
    </span>
  );
}

export function CopyButton({ text, label = "⧉ Salin prompt" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        } catch {
          // Clipboard diblokir browser: teks tetap bisa diseleksi manual.
        }
      }}
      className="rounded-xl border border-line bg-white px-4 py-2 text-sm font-bold text-ink hover:bg-bg"
    >
      <span aria-live="polite">{copied ? "✓ Tersalin" : label}</span>
    </button>
  );
}
