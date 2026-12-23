// Stage 3 checks for js/models/developmentLength.js.
import { developmentLength } from '../../js/models/developmentLength.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 25 mm bars, 65 mm to the face, 110 mm apart, 28 and 420 MPa, top bars: cb = 55, ratio 2.2; ld = 420(1.3)(25)/(1.1 × 5.2915026 × 2.2) = 1065.95352; lap 1385.73958.
  const h = developmentLength({ db: 25, cover: 65, spacing: 110, fc: 28 });
  near(h.ratio, 2.2, 'ratio'); near(h.ld, 1065.95352, 'ld'); near(h.lap, 1385.73958, 'lap');
  for (let i = 0; i < runs; i++) {
    const v = { db: u(21, 36), cover: u(40, 90), spacing: u(70, 250), fc: u(21, 60), fy: u(275, 550) }; const r = developmentLength(v);
    // Average bond stress over ld that anchors the yield force, back to the coefficients of the code.
    if (r.ld > 300) near((v.fy * v.db) / (4 * r.ld), (1.1 * Math.sqrt(v.fc) * Math.min(2.5, Math.min(v.cover, v.spacing / 2) / v.db)) / (4 * 1.3), 'bond stress');
    near(developmentLength({ ...v, top: false }).ld <= r.ld ? 1 : 0, 1, 'bottom bars need no more');
  }
  for (const bad of [{ db: 16, cover: 65, spacing: 110, fc: 28 }]) { let threw = false; try { developmentLength(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
