// Stage 3 checks for js/models/twoPoleDecay.js.
import { twoPoleDecay } from '../../js/models/twoPoleDecay.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20/[(s + 1)(s + 3)] at 0.5: 10(0.60653066 - 0.22313016)
  const h = twoPoleDecay({ K: 20, a: 1, b: 3, t: 0.5 });
  near(h.y, 3.834005, 'y', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { K: u(5, 60), a: u(0.5, 3), b: u(3.5, 7), t: u(0.1, 1) }; let r; try { r = twoPoleDecay(v); } catch { continue; }
    // Transform it back: the integral of e^(-st) y dt at s = 1.
    let I = 0; const n = 6000; const T = 40; for (let i = 0; i < n; i++) { const t = ((i + 0.5) * T) / n; I += Math.exp(-t) * twoPoleDecay({ ...v, t }).y * (T / n); } near(I, v.K / ((1 + v.a) * (1 + v.b)), 'transform', 1e-3);
  }
  for (const bad of [{ K: 20, a: 3, b: 3, t: 1 }]) { let threw = false; try { twoPoleDecay(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
