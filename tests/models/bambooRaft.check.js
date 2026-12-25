// Stage 3 checks for js/models/bambooRaft.js.
import { bambooRaft } from '../../js/models/bambooRaft.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 5.853982(8); 620/1256.637; 936.637 - 300
  const h = bambooRaft({ L: 8, D: 100, w: 2, n: 20, m: 300 });
  near(h.c, 46.83185307, 'c', 1e-05); near(h.s, 49.3380321, 's', 1e-05); near(h.x, 636.6370614, 'x', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { L: u(3, 12), D: u(80, 150), w: u(1, 4), n: u(20, 80), m: u(50, 300) }; let r; try { r = bambooRaft(v); } catch { continue; }
    used++;
    near(bambooRaft({ ...v, m: v.m + r.x }).s, 100, 'just under water');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ L: 6, D: 50, w: 3, n: 30, m: 500 }]) { let threw = false; try { bambooRaft(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
