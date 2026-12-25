// Stage 3 checks for js/models/gearWinch.js.
import { gearWinch } from '../../js/models/gearWinch.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1200/25 = 48; 48(0.2 pi); 9(0.16 pi)/0.75
  const h = gearWinch({ n: 1200, a: 20, b: 100, c: 15, d: 75, D: 200, W: 9, e: 75 });
  near(h.N, 48, 'N', 1e-05); near(h.v, 30.159289474462014, 'v', 1e-05); near(h.P, 6.031857894892403, 'P', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { n: u(500, 2000), a: u(10, 25), b: u(40, 120), c: u(10, 25), d: u(40, 120), D: u(100, 400), W: u(1, 20), e: u(50, 100) }; let r; try { r = gearWinch(v); } catch { continue; }
    used++;
    { const w = (r.N * Math.PI) / 30; near((r.P * v.e) / 100, (v.W * v.D * w) / 2000, 'torque times speed of the drum'); }
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ n: 960, a: 16, b: 0, c: 18, d: 72, D: 250, W: 6, e: 90 }]) { let threw = false; try { gearWinch(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
