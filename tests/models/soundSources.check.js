// Stage 3 checks for js/models/soundSources.js.
import { soundSources } from '../../js/models/soundSources.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 90 dB at 5 m, 50 m, 4 machines: 90 - 20 + 6.0206 = 76.0206
  const h = soundSources({ L1: 90, r1: 5, r2: 50, n: 4 });
  near(h.L, 76.0206, 'L', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L1: u(80, 105), r1: u(3, 10), r2: u(20, 200), n: Math.round(u(2, 6)) }; let r; try { r = soundSources(v); } catch { continue; }
    const I = v.n * 10 ** (v.L1 / 10) * (v.r1 / v.r2) ** 2; near(10 * Math.log10(I), r.L, 'sum of intensities');
  }
  for (const bad of [{ L1: 90, r1: 0, r2: 50, n: 4 }]) { let threw = false; try { soundSources(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
