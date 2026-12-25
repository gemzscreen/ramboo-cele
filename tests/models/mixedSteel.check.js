// Stage 3 checks for js/models/mixedSteel.js.
import { mixedSteel } from '../../js/models/mixedSteel.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: (1020 + 415)/17 = 84.41176; 0.9[1020(0.55779412) + 415(0.60779412)]; 0.9(1020)(0.57)
  const h = mixedSteel({ b: 400, p: 600, S: 600, f: 1700, A: 1000, c: 50 });
  near(h.a, 84.41176470588235, 'a', 1e-05); near(h.M, 739.0661029411765, 'M', 1e-05); near(h.O, 523.26, 'O', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { b: u(300, 600), p: u(500, 900), S: u(200, 800), f: u(1500, 1860), A: u(200, 1500), c: u(35, 70) }; let r; try { r = mixedSteel(v); } catch { continue; }
    used++;
    { const C = 0.85 * v.c * v.b * r.a; near(C, v.S * v.f + 415 * v.A, 'forces balance'); near((0.9 * (C * (v.p + 50 - r.a / 2) - v.S * v.f * 50)) / 1e6, r.M, 'moment about the bars'); }
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ b: 100, p: 200, S: 900, f: 1800, A: 1600, c: 35 }]) { let threw = false; try { mixedSteel(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
