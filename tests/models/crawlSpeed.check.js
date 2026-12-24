// Stage 3 checks for js/models/crawlSpeed.js.
import { crawlSpeed } from '../../js/models/crawlSpeed.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 t: 196.2 kN; 5% and 10 N/kN: 9.81 + 1.962 = 11.772 kN; 117.72 kW: 10 m/s = 36
  const h = crawlSpeed({ m: 20, P: 117.72, G: 5, f: 10 });
  near(h.F, 11.772, 'F', 1e-05); near(h.v, 36, 'v', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { m: u(10, 40), P: u(80, 300), G: u(3, 9), f: u(6, 15) }; let r; try { r = crawlSpeed(v); } catch { continue; }
    near(((v.m * 9.81 * (v.G / 100 + v.f / 1000)) * r.v) / 3.6, v.P, 'power');
  }
  for (const bad of [{ m: 0, P: 100, G: 5, f: 10 }]) { let threw = false; try { crawlSpeed(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
