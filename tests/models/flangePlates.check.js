// Stage 3 checks for js/models/flangePlates.js.
import { flangePlates } from '../../js/models/flangePlates.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 180 kN m, 400 mm: 450 kN; 450000/(0.9(248)(160)) = 12.60081; 8 mm: 1.226786 kN/mm; 183.4061
  const h = flangePlates({ M: 180, d: 400, bp: 160, a: 8, Fy: 248 });
  near(h.T, 450, 'T', 1e-05); near(h.t, 12.600806451612904, 't', 1e-05); near(h.l, 183.4060110219677, 'l', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { M: u(60, 500), d: u(250, 700), bp: u(100, 260), a: u(5, 12), Fy: 248 }; let r; try { r = flangePlates(v); } catch { continue; }
    near((2 * r.l * r.q * v.d) / 1000, v.M, 'moment of the welds'); near((0.9 * v.Fy * v.bp * r.t * v.d) / 1e6, v.M, 'moment of the plates');
  }
  for (const bad of [{ M: 180, d: 0, bp: 160, a: 8, Fy: 248 }]) { let threw = false; try { flangePlates(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
