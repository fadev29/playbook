import { describe, expect, it } from "vitest";
import { daysLate, initialState, normalize, pass, statuses, toggleCheck, type State } from "./progress";

function passPhase(s: State, i: number): State {
  s.phases[i].checks.forEach((_, j) => (s = toggleCheck(s, i, j)));
  return pass(s, i);
}

describe("gerbang fase", () => {
  it("awal: fase 0 sedang, sisanya terkunci", () => {
    const st = statuses(initialState());
    expect(st[0]).toBe("sedang");
    expect(st.slice(1).every((x) => x === "terkunci")).toBe(true);
  });

  it("tidak bisa lolos sebelum semua syarat dicentang", () => {
    let s = toggleCheck(initialState(), 0, 0);
    s = pass(s, 0);
    expect(statuses(s)[0]).toBe("sedang");
    expect(statuses(s)[1]).toBe("terkunci");
  });

  it("lolos membuka fase berikutnya", () => {
    const s = passPhase(initialState(), 0);
    expect(statuses(s).slice(0, 3)).toEqual(["selesai", "sedang", "terkunci"]);
  });

  it("fase terkunci tidak bisa dicentang", () => {
    const s = initialState();
    expect(toggleCheck(s, 3, 0)).toBe(s);
  });

  it("mencabut centang mengunci ulang fase sesudahnya", () => {
    let s = passPhase(passPhase(initialState(), 0), 1);
    expect(statuses(s)[2]).toBe("sedang");
    s = toggleCheck(s, 0, 0);
    expect(statuses(s).slice(0, 3)).toEqual(["sedang", "terkunci", "terkunci"]);
  });
});

describe("tenggat", () => {
  it("hitung hari terlambat, abaikan fase selesai", () => {
    const p = { ...initialState().phases[0], due: "2026-12-12" };
    expect(daysLate(p, "sedang", "2026-12-14")).toBe(2);
    expect(daysLate(p, "selesai", "2026-12-14")).toBe(0);
    expect(daysLate({ ...p, due: "" }, "sedang", "2026-12-14")).toBe(0);
  });
});

describe("normalize", () => {
  it("data rusak jadi default, data valid dipertahankan", () => {
    expect(normalize("x")).toEqual(initialState());
    const s = normalize({ phases: [{ checks: [true, "ya"], passed: true, owner: "XX", due: "kemarin" }] });
    expect(s.phases[0]).toEqual({ checks: [true, false], passed: true, owner: "PL", due: "" });
    expect(s.phases).toHaveLength(14);
  });
});
