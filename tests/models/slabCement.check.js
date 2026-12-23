// Stage 3 checks for js/models/slabCement.js.
import { slabCement } from '../../js/models/slabCement.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12 x 8 x 0.125 = 12 m³; 12(9)(1.05) = 113.4, so 114 bags.
  const h = slabCement({ L: 12, W: 8, t: 125, f: 9, waste: 5 }); near(h.bags, 113.4, 'bags'); near(h.count, 114, 'count');
  for (let i = 0; i < runs; i++) { const v = { L: u(4, 30), W: u(3, 15), t: u(80, 250), f: u(6, 12), waste: u(1, 10) }; const r = slabCement(v); const inPlace = (r.count / v.f) * (100 / (100 + v.waste)); if (inPlace < r.volume - 1e-6 || inPlace - r.volume > 1 / v.f) failures.push('count is not the least that is enough'); }
  for (const bad of [{ L: 12, W: 8, t: 0, f: 9, waste: 5 }]) { let threw = false; try { slabCement(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
