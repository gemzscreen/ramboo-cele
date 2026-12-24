// Stage 3 checks for js/models/greenSplit.js.
import { greenSplit } from '../../js/models/greenSplit.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 90 s, 4 s lost in each; 0.30, 0.20, 0.15: 78(0.30/0.65) = 36 s; 27/36 = 0.75
  const h = greenSplit({ C: 90, l: 4, y1: 0.3, y2: 0.2, y3: 0.15 });
  near(h.G, 78, 'G', 1e-05); near(h.g, 36, 'g', 1e-05); near(h.X, 0.75, 'X', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { C: u(60, 140), l: u(3, 5), y1: u(0.15, 0.35), y2: u(0.1, 0.3), y3: u(0.05, 0.2) }; let r; try { r = greenSplit(v); } catch { continue; }
    const o = greenSplit({ ...v, y1: v.y2, y2: v.y1 }); near(o.X, r.X, 'all phases equally full');
  }
  for (const bad of [{ C: 12, l: 4, y1: 0.3, y2: 0.2, y3: 0.15 }]) { let threw = false; try { greenSplit(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
