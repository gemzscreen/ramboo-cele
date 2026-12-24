// Stage 3 checks for js/models/balloonLoan.js.
import { balloonLoan } from '../../js/models/balloonLoan.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 121 and 60.5, 120 percent a year, 2 months: 60.5/1.21 = 50; 71(0.1)(1.21)/0.21
  const h = balloonLoan({ P: 121, B: 60.5, j: 120, n: 2 });
  near(h.pw, 50, 'pw', 1e-05); near(h.A, 40.909523809523805, 'A', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(500, 3000), B: u(100, 450), j: u(8, 18), n: u(24, 60) }; let r; try { r = balloonLoan(v); } catch { continue; }
    let b = v.P; for (let k = 0; k < Math.round(v.n); k++) b = b * (1 + r.i) - balloonLoan({ ...v, n: Math.round(v.n) }).A; near(b, v.B, 'balance at the end');
  }
  for (const bad of [{ P: 121, B: 130, j: 12, n: 2 }]) { let threw = false; try { balloonLoan(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
