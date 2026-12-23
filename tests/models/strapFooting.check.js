// Stage 3 checks for js/models/strapFooting.js.
import { strapFooting } from '../../js/models/strapFooting.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 600 and 900 kN, 6 m, 0.4, 2.4 m, 150: e 1; 720; 780; 2; sqrt 5.2 = 2.2803509
  const h = strapFooting({ P1: 600, P2: 900, S: 6, c: 0.4, B: 2.4, q: 150 });
  near(h.R1, 720, 'R1', 1e-6); near(h.R2, 780, 'R2', 1e-6); near(h.L1, 2, 'L1', 1e-6); near(h.side, 2.2803509, 'side', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { P1: u(300, 1000), P2: u(600, 1600), S: u(5, 8), c: u(0.3, 0.5), B: u(1.5, 2.5), q: u(100, 250) }; let r; try { r = strapFooting(v); } catch { continue; }
    near(r.R1 * r.e + r.R2 * v.S, v.P2 * v.S, 'moments about the outer column'); near((r.R1 / v.q + r.side ** 2) * v.q, v.P1 + v.P2, 'whole load on the soil');
  }
  for (const bad of [{ P1: 600, P2: 900, S: 6, c: 0.4, B: 0.3, q: 150 }]) { let threw = false; try { strapFooting(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
