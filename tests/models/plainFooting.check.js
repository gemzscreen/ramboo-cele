// Stage 3 checks for js/models/plainFooting.js.
import { plainFooting } from '../../js/models/plainFooting.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 400 and 325 kN: 1000; 2 m: 250; 0.8 m: 250(2)(0.32) = 160; 25 MPa: 1.26 MPa: sqrt(960 000/2.52) = 617.213
  const h = plainFooting({ PD: 400, PL: 325, B: 2, c: 400, fc: 25 });
  near(h.qu, 250, 'qu', 1e-05); near(h.Mu, 160, 'Mu', 1e-05); near(h.h, 667.2133998483677, 'h', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { PD: u(100, 500), PL: u(50, 300), B: u(1, 2), c: u(200, 400), fc: u(17, 28) }; let r; try { r = plainFooting(v); } catch { continue; }
    const S = (v.B * 1000 * (r.h - 50) ** 2) / 6; near((0.6 * 0.42 * Math.sqrt(v.fc) * S) / 1e6, r.Mu, 'strength');
  }
  for (const bad of [{ PD: 400, PL: 325, B: 2, c: 2000, fc: 25 }]) { let threw = false; try { plainFooting(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
