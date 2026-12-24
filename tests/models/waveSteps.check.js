// Stage 3 checks for js/models/waveSteps.js.
import { waveSteps } from '../../js/models/waveSteps.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: T with L0 = 100 m (T = 8.003162 s), 10 m deep: 100 tanh 0.2 pi = 55.68933; 100 tanh(62.83185/55.68933) = 81.04
  const h = waveSteps({ T: Math.sqrt((200 * Math.PI) / 9.81), d: 10 });
  near(h.L0, 100, 'L0', 1e-05); near(h.L1, 55.689330690021066, 'L1', 1e-05); near(h.L2, 81.04217318447454, 'L2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { T: u(3, 10), d: u(2, 15) }; let r; try { r = waveSteps(v); } catch { continue; }
    let L = r.L0; for (let i = 0; i < 400; i++) L = (L + r.L0 * Math.tanh((2 * Math.PI * v.d) / L)) / 2; if (!((r.L1 - L) * (r.L2 - L) <= 1e-9)) failures.push('the steps fall on both sides of the root');
  }
  for (const bad of [{ T: 0, d: 10 }]) { let threw = false; try { waveSteps(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
