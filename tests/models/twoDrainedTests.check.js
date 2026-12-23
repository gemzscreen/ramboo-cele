// Stage 3 checks for js/models/twoDrainedTests.js.
import { twoDrainedTests } from '../../js/models/twoDrainedTests.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 50 and 140, 150 and 310: N = 270/100 = 2.7; 2(58.67569) - 90; 55/3.28633535; 140 + 1.7(200)
  const h = twoDrainedTests({ s1: 50, d1: 140, s2: 150, d2: 310, s3: 250 });
  near(h.N, 2.7, 'N', 0.0001); near(h.phi, 27.352233, 'phi', 0.0001); near(h.c, 16.7359669, 'c', 0.0001); near(h.d3, 480, 'd3', 0.0001);
  for (let i = 0; i < runs; i++) {
    const v = { s1: u(30, 80), d1: u(100, 250), s2: u(100, 200), d2: u(260, 450), s3: u(210, 400) }; let r; try { r = twoDrainedTests(v); } catch { continue; }
    // Both circles touch the line tau = c + s tan(phi).
    const f = (r.phi * Math.PI) / 180; for (const [s, d] of [[v.s1, v.d1], [v.s2, v.d2], [v.s3, r.d3]]) near((s + d / 2) * Math.sin(f) + r.c * Math.cos(f), d / 2, 'circle touches the envelope', 1e-6);
  }
  for (const bad of [{ s1: 150, d1: 140, s2: 50, d2: 310, s3: 250 }]) { let threw = false; try { twoDrainedTests(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
