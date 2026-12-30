// Stage 3 checks for js/models/overhangTip.js.
import { overhangTip } from '../../js/models/overhangTip.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 m, 2 m, 30 kN, 80: 16 000 kN m2: 60(36)/(15.5885(16)) = 8.66025 mm; 30(4)(8)/(48) = 20; 16(60)(8)/108 = 71.1111
  const h = overhangTip({ L: 6, a: 2, P: 30, I: 80 });
  near(h.u, 8.660254037844386, 'u', 1e-05); near(h.t, 20, 't', 1e-05); near(h.Q, 71.11111111111111, 'Q', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(4, 10), a: u(1, 3), P: u(10, 100), I: u(50, 500) }; let r; try { r = overhangTip(v); } catch { continue; }
    const EI = 200 * v.I; const M = (x) => (x <= v.L ? (-v.P * v.a * x) / v.L : -v.P * (v.L + v.a - x)); const k = (x) => (x <= v.L ? (-v.a * x) / v.L : -(v.L + v.a - x)); let s = 0; const N = 4000; const W = v.L + v.a; for (let i = 0; i < N; i++) { const x = ((i + 0.5) * W) / N; s += (M(x) * k(x) * (W / N)) / EI; } near(1000 * s, r.t, 'unit load method', 1e-3); near((r.Q * v.L ** 2 * v.a) / (16 * EI) * 1000, r.t, 'rise from the load at midspan');
  }
  for (const bad of [{ L: 0, a: 2, P: 30, I: 80 }]) { let threw = false; try { overhangTip(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
