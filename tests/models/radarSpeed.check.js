// Stage 3 checks for js/models/radarSpeed.js.
import { radarSpeed } from '../../js/models/radarSpeed.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 24 GHz, 3.2 kHz, 20 degrees: 20 m/s; 72/0.939693 = 76.6208
  const h = radarSpeed({ f: 24, D: 3.2, a: 20 });
  near(h.u, 20, 'u', 1e-05); near(h.V, 76.62079961826566, 'V', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { f: u(10, 40), D: u(1, 8), a: u(0, 40) }; let r; try { r = radarSpeed(v); } catch { continue; }
    const w = (r.V / 3.6) * Math.cos((v.a * Math.PI) / 180); near((2 * w * v.f * 1e9) / 3e8 / 1000, v.D, 'change of frequency');
  }
  for (const bad of [{ f: 0, D: 3.2, a: 20 }]) { let threw = false; try { radarSpeed(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
