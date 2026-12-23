// Stage 3 checks for js/models/pileInClay.js.
import { pileInClay } from '../../js/models/pileInClay.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: b = 0.4, L = 15, c = 60, alpha = 0.7, FS = 3, P = 400: skin 0.7(60)(1.6)(15) = 1008; tip 9(60)(0.16) = 86.4; allowable 364.8; length (1200 - 86.4)/67.2 = 16.571429.
  const h = pileInClay({ b: 0.4, L: 15, c: 60, alpha: 0.7, FS: 3, P: 400 });
  near(h.skin, 1008, 'skin'); near(h.tip, 86.4, 'tip'); near(h.allow, 364.8, 'allow'); near(h.Lreq, 16.571429, 'Lreq');
  for (let i = 0; i < runs; i++) {
    const v = { b: u(0.25, 0.5), L: u(8, 25), c: u(30, 100), alpha: u(0.5, 1), FS: u(2, 3), P: u(200, 900) }; const r = pileInClay(v);
    let s = 0; for (let k = 0; k < 100; k++) s += v.alpha * v.c * 4 * v.b * (v.L / 100); near(r.skin, s, 'skin by slices');
    near(pileInClay({ ...v, L: r.Lreq > 0 ? r.Lreq : v.L }).allow, r.Lreq > 0 ? v.P : r.allow, 'length gives the load');
  }
  for (const bad of [{ b: 0, L: 15, c: 60, alpha: 0.7, FS: 3, P: 400 }]) { let threw = false; try { pileInClay(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
