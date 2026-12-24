// Stage 3 checks for js/models/patrolChase.js.
import { patrolChase } from '../../js/models/patrolChase.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 90 km/h, 2 s, 2.5 m/s2: same 10, gap 50 + 125 = 175; t = 10 + sqrt(140) = 21.83216; U = 196.4894
  const h = patrolChase({ V: 90, w: 2, a: 2.5 });
  near(h.gap, 175, 'gap', 1e-05); near(h.t, 21.83215956619923, 't', 1e-05); near(h.U, 196.48943609579308, 'U', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { V: u(60, 140), w: u(1, 10), a: u(1, 4) }; let r; try { r = patrolChase(v); } catch { continue; }
    near(r.v * (v.w + r.t), r.D, 'same place'); let g = 0; for (let i = 0; i <= 2000; i++) { const t = (i * r.t) / 2000; g = Math.max(g, r.v * (v.w + t) - (v.a * t * t) / 2); } near(g, r.gap, 'largest gap', 1e-4);
  }
  for (const bad of [{ V: 0, w: 2, a: 2.5 }]) { let threw = false; try { patrolChase(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
