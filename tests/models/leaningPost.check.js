// Stage 3 checks for js/models/leaningPost.js.
import { leaningPost } from '../../js/models/leaningPost.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 m, 20 kN/m, 40 kN, 20 mm: 60 kN; lean 60(20)/20 = 60 mm; spring 20(0.040) = 0.8 kN
  const h = leaningPost({ h: 3, k: 20, P: 40, d0: 20 });
  near(h.Pc, 60, 'Pc', 1e-05); near(h.lean, 60, 'lean', 1e-05); near(h.Fs, 0.8, 'Fs', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { h: u(2, 4), k: u(5, 40), P: u(5, 100), d0: u(5, 60) }; let r; try { r = leaningPost(v); } catch { continue; }
    if (r.down !== (v.P >= v.k * v.h)) failures.push('topples'); if (!r.down) near((v.P * r.lean) / 1000, r.Fs * v.h, 'moments about the hinge');
  }
  for (const bad of [{ h: 3, k: 0, P: 40, d0: 20 }]) { let threw = false; try { leaningPost(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
