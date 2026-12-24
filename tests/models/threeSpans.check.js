// Stage 3 checks for js/models/threeSpans.js.
import { threeSpans } from '../../js/models/threeSpans.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: three spans of 10 m, 6 + 4 kN/m: M = 10(100)/10 = 100, A = 0.4(100) = 40; center span: (6000 + 10 000)/200 = 80, 125 - 80 = 45
  const h = threeSpans({ L1: 10, L2: 10, D: 6, W: 4 });
  near(h.M, 100, 'M', 1e-05); near(h.A, 40, 'A', 1e-05); near(h.mid, 45, 'mid', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L1: u(4, 10), L2: u(4, 12), D: u(5, 30), W: u(5, 40) }; let r; try { r = threeSpans(v); } catch { continue; }
    const turn = (w, L) => (w * L ** 3) / 24; near(turn(v.D, v.L1) - (r.Mc * v.L1) / 3, -(turn(r.w, v.L2) - (r.Mc * v.L2) / 2), 'same rotation on both sides');
  }
  for (const bad of [{ L1: 0, L2: 10, D: 6, W: 4 }]) { let threw = false; try { threeSpans(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
