// Stage 3 checks for js/models/thickPipe.js.
import { thickPipe } from '../../js/models/thickPipe.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 30 and 60 mm, 30 MPa: 30(4500)/2700 = 50; 60(900)/2700 = 20; for 50 MPa: sqrt(80/20) = 2, so 30 mm
  const h = thickPipe({ di: 60, t: 30, p: 30, S: 50 });
  near(h.si, 50, 'si', 1e-05); near(h.so, 20, 'so', 1e-05); near(h.tm, 30, 'tm', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { di: u(50, 200), t: u(15, 80), p: u(10, 50), S: u(80, 200) }; let r; try { r = thickPipe(v); } catch { continue; }
    near(thickPipe({ ...v, t: r.tm }).si, v.S, 'least wall'); let s = 0; const n = 2000; for (let i = 0; i < n; i++) { const x = r.a + ((i + 0.5) * v.t) / n; s += (((v.p * r.a ** 2) / r.k) * (1 + r.b ** 2 / x ** 2) * v.t) / n; } near(s, v.p * r.a, 'balances the pressure', 1e-5);
  }
  for (const bad of [{ di: 60, t: 30, p: 60, S: 50 }]) { let threw = false; try { thickPipe(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
