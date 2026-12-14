import { GO_LIVE, PHASES, ROLES, type Role } from "./playbook";

export type PhaseState = {
  checks: boolean[];
  passed: boolean;
  owner: Role;
  due: string; // "YYYY-MM-DD" atau "" kalau belum diatur
};

export type State = {
  project: string;
  phases: PhaseState[];
  goLive: boolean[];
};

export type Status = "selesai" | "sedang" | "terkunci";

export function initialState(): State {
  return {
    project: "",
    phases: PHASES.map((p) => ({
      checks: p.gates.map(() => false),
      passed: false,
      owner: p.owner,
      due: "",
    })),
    goLive: GO_LIVE.map(() => false),
  };
}

const isDate = (v: unknown): v is string => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v);
const bools = (v: unknown, n: number) =>
  Array.from({ length: n }, (_, i) => Array.isArray(v) && v[i] === true);

// Data dari localStorage tidak dipercaya: ambil hanya bentuk yang valid, sisanya default.
export function normalize(raw: unknown): State {
  const base = initialState();
  if (!raw || typeof raw !== "object") return base;
  const r = raw as Record<string, unknown>;
  const phases = Array.isArray(r.phases) ? r.phases : [];
  return {
    project: typeof r.project === "string" ? r.project.slice(0, 120) : "",
    phases: base.phases.map((def, i) => {
      const p = (phases[i] ?? {}) as Record<string, unknown>;
      return {
        checks: bools(p.checks, def.checks.length),
        passed: p.passed === true,
        owner: typeof p.owner === "string" && p.owner in ROLES ? (p.owner as Role) : def.owner,
        due: isDate(p.due) ? p.due : "",
      };
    }),
    goLive: bools(r.goLive, GO_LIVE.length),
  };
}

const allChecked = (p: PhaseState) => p.checks.every(Boolean);

// Gerbang: fase terbuka hanya kalau semua fase sebelumnya lolos.
export function statuses(s: State): Status[] {
  let open = true;
  return s.phases.map((p) => {
    if (!open) return "terkunci";
    if (p.passed && allChecked(p)) return "selesai";
    open = false;
    return "sedang";
  });
}

export function daysLate(p: PhaseState, status: Status, today: string): number {
  if (status === "selesai" || !p.due || p.due >= today) return 0;
  return Math.round((Date.parse(today) - Date.parse(p.due)) / 86_400_000);
}

function setPhase(s: State, i: number, patch: Partial<PhaseState>): State {
  return { ...s, phases: s.phases.map((p, k) => (k === i ? { ...p, ...patch } : p)) };
}

export function toggleCheck(s: State, i: number, j: number): State {
  if (statuses(s)[i] === "terkunci") return s;
  const checks = s.phases[i].checks.map((c, k) => (k === j ? !c : c));
  // Mencabut centang membatalkan "lolos" fase ini; fase sesudahnya otomatis terkunci lagi.
  return setPhase(s, i, { checks, passed: s.phases[i].passed && checks.every(Boolean) });
}

export function pass(s: State, i: number): State {
  if (statuses(s)[i] !== "sedang" || !allChecked(s.phases[i])) return s;
  return setPhase(s, i, { passed: true });
}

export function setOwner(s: State, i: number, owner: Role): State {
  return setPhase(s, i, { owner });
}

export function setDue(s: State, i: number, due: string): State {
  return setPhase(s, i, { due: isDate(due) ? due : "" });
}

export function toggleGoLive(s: State, j: number): State {
  return { ...s, goLive: s.goLive.map((c, k) => (k === j ? !c : c)) };
}

export function todayISO(d = new Date()): string {
  return d.toLocaleDateString("sv-SE"); // tanggal lokal, format YYYY-MM-DD
}

export function formatDate(iso: string): string {
  return new Date(iso + "T00:00:00").toLocaleDateString("id-ID", { day: "numeric", month: "short" });
}
