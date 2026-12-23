// Stage 3 checks for js/models/bisectSteps.js.
import { bisectSteps } from '../../js/models/bisectSteps.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 m to 5 mm: 400; 2^8 = 256, 2^9 = 512: 9; 3.90625
  const h = bisectSteps({ w: 2, e: 5 });
  near(h.n, 9, 'n', 1e-05); near(h.left, 3.90625, 'left', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { w: u(0.5, 6), e: u(1, 20) }; let r; try { r = bisectSteps(v); } catch { continue; }
    let a = 0; let b = 1000 * v.w; let k = 0; while (b - a > v.e * (1 + 1e-9)) { b = (a + b) / 2; k++; } if (k !== r.n) failures.push('halving by hand');
  }
  for (const bad of [{ w: 0, e: 5 }]) { let threw = false; try { bisectSteps(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
