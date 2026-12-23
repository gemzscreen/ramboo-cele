// Metacentric height against the righting moment of the tilted water wedges.
import { boxStability } from '../../js/models/boxStability.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what) => { if (Math.abs(a - b) > 1e-6 * Math.max(1, Math.abs(b)) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: B = 6, d = 1.5, KG = 2: KB = 0.75, BM = 36/18 = 2, GM = 0.75.
  const h = boxStability({ B: 6, d: 1.5, KG: 2 });
  near(h.KB, 0.75, 'KB'); near(h.BM, 2, 'BM'); near(h.GM, 0.75, 'GM');
  for (let i = 0; i < runs; i++) {
    const v = { B: u(3, 12), d: u(0.5, 3), KG: u(0.3, 6) };
    const r = boxStability(v);
    // A small tilt t moves a wedge of area B^2 t / 8 over a distance 2B/3.
    const t = 1e-3; const wedge = ((v.B * v.B * t) / 8) * ((2 * v.B) / 3);
    near(r.BM, wedge / (v.B * v.d * t), 'BM'); near(r.GM, v.d / 2 + r.BM - v.KG, 'GM');
  }
  return failures;
}
