// Stage 3 checks for js/models/coneDrain.js.
import { coneDrain } from '../../js/models/coneDrain.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1.5 m, 2 m, 50 mm, 0.62: 0.00196350(0.62)(6.26418) = 7.62567 L/s; 4.71239(1.2)/0.00762567 = 741.55 s = 12.3592 min; 2(0.757858) = 1.51572
  const h = coneDrain({ R: 1.5, H: 2, d: 50, C: 0.62 });
  near(h.Q, 7.625811728386437, 'Q', 1e-05); near(h.T, 12.359048841563242, 'T', 1e-05); near(h.h, 1.515716566510398, 'h', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { R: u(0.5, 4), H: u(1, 5), d: u(20, 150), C: u(0.6, 0.8) }; let r; try { r = coneDrain(v); } catch { continue; }
    let t = 0; const n = 20000; let half = 0; for (let i = 0; i < n; i++) { const z = v.H * (1 - (i + 0.5) / n); const A = Math.PI * ((v.R * z) / v.H) ** 2; t += (A * (v.H / n)) / ((r.Q / 1000) * Math.sqrt(z / v.H)); if (!half && t >= r.T * 30) half = z; } near(t / 60, r.T, 'slice by slice', 1e-4); near(half, r.h, 'depth at half time', 1e-3);
  }
  for (const bad of [{ R: 1.5, H: 2, d: 0, C: 0.62 }]) { let threw = false; try { coneDrain(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
