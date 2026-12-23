// Stage 3 checks for js/models/skidSpeed.js.
import { skidSpeed } from '../../js/models/skidSpeed.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 30 m, 0.6, -5%, 40 km/h: 254(30)(0.55) = 4191; √(5791) = 76.0986
  const h = skidSpeed({ s: 30, f: 0.6, G: -5, V: 40 });
  near(h.U, 76.09862022402245, 'U', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { s: u(10, 60), f: u(0.3, 0.8), G: u(-8, 8), V: u(0, 60) }; let r; try { r = skidSpeed(v); } catch { continue; }
    let w = r.U / 3.6; const N = 20000; for (let i = 0; i < N; i++) { const k = w * w - (2 * (127 / 12.96) * (v.f + v.G / 100) * v.s) / N; w = Math.sqrt(Math.max(0, k)); } near(w * 3.6, v.V, 'small steps', 1e-3);
  }
  for (const bad of [{ s: 30, f: 0.05, G: -8, V: 40 }]) { let threw = false; try { skidSpeed(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
