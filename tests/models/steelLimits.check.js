// Stage 3 checks for js/models/steelLimits.js.
import { steelLimits } from '../../js/models/steelLimits.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 x 500, f'c 28: 1.4/420 governs, 500 mm²; most: 0.85(28)(0.85)(150000)(3/7)/420 = 3096.42857; tension: x 3/8 = 2709.375
  const h = steelLimits({ b: 300, d: 500, fc: 28 });
  near(h.least, 500, 'least', 1e-05); near(h.most, 3096.42857, 'most', 1e-05); near(h.tension, 2709.375, 'tension', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(200, 450), d: u(300, 700), fc: u(21, 50) }; let r; try { r = steelLimits(v); } catch { continue; }
    for (const [As, strain] of [[r.most, 0.004], [r.tension, 0.005]]) { const c = (As * 420) / (0.85 * v.fc * v.b) / r.beta1; near((0.003 * (v.d - c)) / c, strain, 'strain from equilibrium'); }
    near(r.least / (v.b * v.d) * 420, Math.max(1.4, Math.sqrt(v.fc) / 4), 'least steel');
  }
  for (const bad of [{ b: 0, d: 500, fc: 28 }]) { let threw = false; try { steelLimits(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
