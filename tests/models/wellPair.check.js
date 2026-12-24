// Stage 3 checks for js/models/wellPair.js.
import { twoWells } from '../../js/models/twoWells.js';
import { wellPair } from '../../js/models/wellPair.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 L/s = 864 m3/day, kb = 200: c = 0.687549; ln 3000 = 8.006368, ln 6 = 1.791759: 5.504767 + 1.231922
  const h = wellPair({ Qa: 10, Qb: 10, k: 20, b: 10, x: 50, Ro: 300, rw: 100 });
  near(h.sa, 6.7366959161537965, 'sa', 1e-05); near(h.ab, 1.2319230658724165, 'ab', 1e-05); near(h.mid, 3.4169919244042877, 'mid', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Qa: u(2, 15), Qb: u(0, 15), k: 20, b: 10, x: u(10, 200), Ro: 300, rw: 100 }; let r; try { r = wellPair(v); } catch { continue; }
    const o = twoWells({ ...v, Q: v.Qa }); near(o.s1, r.sa - r.ab, 'one well'); near(o.s2, r.ba, 'on the neighbor'); near(r.at(v.x), r.sb, 'at the second well');
  }
  for (const bad of [{ Qa: 0, Qb: 10, k: 20, b: 10, x: 50, Ro: 300, rw: 100 }]) { let threw = false; try { wellPair(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
