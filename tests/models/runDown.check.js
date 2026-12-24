// Stage 3 checks for js/models/runDown.js.
import { runDown } from '../../js/models/runDown.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 50, 10, 0.5, 300 rpm: 10 pi rad/s: 100 ln(1 + pi/2) = 94.42
  const h = runDown({ I: 50, c: 10, k: 0.5, n: 300 });
  near(h.w0, 31.41592653589793, 'w0', 1e-05); near(h.t, 94.42157056960554, 't', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { I: u(10, 200), c: u(5, 40), k: u(0.1, 1.5), n: u(100, 700) }; let r; try { r = runDown(v); } catch { continue; }
    let w = r.w0; const h = r.t / 20000; for (let i = 0; i < 20000; i++) { const m = w - (h / 2) * ((v.c + v.k * w) / v.I); w -= h * ((v.c + v.k * m) / v.I); } near(1 + w / r.w0, 1, 'speed at the end', 1e-4);
  }
  for (const bad of [{ I: 50, c: 10, k: 0, n: 300 }]) { let threw = false; try { runDown(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
