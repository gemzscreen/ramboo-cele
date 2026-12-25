// Stage 3 checks for js/models/latticeTower.js.
import { latticeTower } from '../../js/models/latticeTower.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200/4 - 10 = 40; 5(2.5)/2; 60/24
  const h = latticeTower({ F: 10, h: 20, b: 2, a: 1.5, G: 40, s: 1.5 });
  near(h.U, 40, 'U', 1e-05); near(h.T, 6.25, 'T', 1e-05); near(h.V, 2.5, 'V', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { F: u(5, 20), h: u(15, 40), b: u(1, 3), a: u(0.5, 3), G: u(5, 40), s: u(1, 3) }; let r; try { r = latticeTower(v); } catch { continue; }
    used++;
    { const press = (v.F * v.h) / (2 * v.b) + v.G / 4; near(2 * press - 2 * r.U, v.G, 'the four legs carry the weight'); near((press + r.U) * v.b, v.F * v.h, 'moment at the foot'); near((r.T * v.b) / Math.hypot(v.a, v.b), v.F / 2, 'level part of the diagonal'); }
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ F: 1, h: 10, b: 2, a: 1.5, G: 40, s: 1.5 }]) { let threw = false; try { latticeTower(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
