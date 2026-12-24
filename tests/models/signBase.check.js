// Stage 3 checks for js/models/signBase.js.
import { signFooting } from '../../js/models/signFooting.js';
import { signBase } from '../../js/models/signBase.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 + 24(3)(2)(0.5) = 92 kN; 10 kN at 6.9 m: M = 69, e = 0.75, contact 3(1.5 - 0.75) = 2.25 m, q = 184/4.5 = 40.8889, F = 138/69 = 2
  const h = signBase({ Ws: 20, H: 10, z: 6.9, B: 3, L: 2, t: 0.5 });
  near(h.W, 92, 'W', 1e-05); near(h.e, 0.75, 'e', 1e-05); near(h.c, 2.25, 'c', 1e-05); near(h.q, 40.888888888888886, 'q', 1e-05); near(h.F, 2, 'F', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Ws: 15, H: u(5, 40), z: u(3.8, 8.8), B: u(1.5, 5), L: 2, t: 0.8 }; let r; try { r = signBase(v); } catch { continue; }
    if (r.tips !== (r.F <= 1)) failures.push('tips when the safety is 1'); if (!r.tips) { near(((r.q + r.qm) / 2) * r.c * v.L, r.W, 'soil carries the weight'); if (r.e > v.B / 6) { const o = signFooting({ ...v, W: r.W }); near(o.q, r.q, 'partly lifted'); near(o.F, r.F, 'safety'); } }
  }
  for (const bad of [{ Ws: 20, H: 10, z: 6.9, B: 0, L: 2, t: 0.5 }]) { let threw = false; try { signBase(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
