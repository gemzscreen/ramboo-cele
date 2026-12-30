// Stage 3 checks for js/models/quickTests.js.
import { quickTests } from '../../js/models/quickTests.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 with 78, 200 with 82, 300 kPa, 16 kN/m3: 40; 380; 10
  const h = quickTests({ s: 100, q: 78, t: 200, r: 82, p: 300, g: 16 });
  near(h.c, 40, 'c', 1e-05); near(h.A, 380, 'A', 1e-05); near(h.H, 10, 'H', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { s: u(50, 150), q: u(40, 150), t: u(160, 250), r: u(40, 150), p: u(260, 400), g: u(15, 20) }; let r; try { r = quickTests(v); } catch { continue; }
    near((v.g * r.H ** 2) / 2 - 2 * r.c * r.H + 1, 1, 'no push of the soil at this height');
  }
  for (const bad of [{ s: 100, q: 78, t: 200, r: 82, p: 300, g: 0 }]) { let threw = false; try { quickTests(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
