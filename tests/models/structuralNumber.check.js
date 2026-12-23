// Stage 3 checks for js/models/structuralNumber.js.
import { structuralNumber } from '../../js/models/structuralNumber.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: SN 4, 0.44 x 100/25.4 = 1.7322835, 0.14 x 0.9 x 200/25.4 = 0.9921260; rest 1.2755906 over 0.099 = 12.884753 in = 327.27273 mm.
  const base = { SN: 4, a1: 0.44, D1: 100, a2: 0.14, m2: 0.9, D2: 200, a3: 0.11, m3: 0.9 }; near(structuralNumber(base).D3, 327.27273, 'D3');
  for (let i = 0; i < runs; i++) { const v = { ...base, SN: u(3.5, 6), D1: u(50, 120), D2: u(100, 200), m2: u(0.7, 1.2), m3: u(0.7, 1.2) }; const r = structuralNumber(v); near((v.a1 * v.D1 + v.a2 * v.m2 * v.D2 + v.a3 * v.m3 * r.D3) / 25.4, v.SN, 'sum'); }
  for (const bad of [{ SN: 1, a1: 0.44, D1: 100, a2: 0.14, m2: 0.9, D2: 200, a3: 0.11, m3: 0.9 }]) { let threw = false; try { structuralNumber(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
