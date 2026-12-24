// Stage 3 checks for js/models/earlyPayment.js.
import { earlyPayment } from '../../js/models/earlyPayment.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2%, 10 and 30 days: 2/98 = 2.040816%; 18.25 periods; 1.0204082^18.25 = 1.445853
  const h = earlyPayment({ d: 2, n1: 10, n2: 30 });
  near(h.r, 2.0408163265306123, 'r', 1e-05); near(h.e, 44.58529273124856, 'e', 1e-05); near(h.s, 37.244897959183675, 's', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { d: u(0.5, 4), n1: u(5, 15), n2: u(25, 70) }; let r; try { r = earlyPayment(v); } catch { continue; }
    near((100 - v.d) * (1 + r.e / 100) ** ((v.n2 - v.n1) / 365), 100, 'price after the days gained', 1e-9);
  }
  for (const bad of [{ d: 2, n1: 30, n2: 10 }]) { let threw = false; try { earlyPayment(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
