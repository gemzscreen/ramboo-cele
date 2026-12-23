// Stage 3 checks for js/models/dropAndPlates.js.
import { dropAndPlates } from '../../js/models/dropAndPlates.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.072 N/m, 2 mm; 0.025 N/m, 40 mm; 0.5 mm: 288/2 = 144; 200/40 = 5; 144000/4905 = 29.3577982
  const h = dropAndPlates({ st: 0.072, d: 2, sb: 0.025, db: 40, g: 0.5 });
  near(h.pd, 144, 'pd', 1e-05); near(h.pb, 5, 'pb', 1e-05); near(h.h, 29.3577982, 'h', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { st: u(0.06, 0.08), d: u(0.5, 4), sb: u(0.02, 0.04), db: u(10, 80), g: u(0.2, 2) }; let r; try { r = dropAndPlates(v); } catch { continue; }
    near((r.pd * Math.PI * (v.d / 1000) ** 2) / 4, v.st * Math.PI * (v.d / 1000), 'half of the drop'); near((r.pb * Math.PI * (v.db / 1000) ** 2) / 4, 2 * v.sb * Math.PI * (v.db / 1000), 'half of the bubble, two skins'); near(9810 * (v.g / 1000) * (r.h / 1000), 2 * v.st, 'plates');
  }
  for (const bad of [{ st: 0.072, d: 0, sb: 0.025, db: 40, g: 0.5 }]) { let threw = false; try { dropAndPlates(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
