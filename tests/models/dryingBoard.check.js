// Stage 3 checks for js/models/dryingBoard.js.
import { dryingBoard } from '../../js/models/dryingBoard.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 250 mm, 45 to 15%, 8%: 15 of 30: 4% = 10 mm; 240 mm
  const h = dryingBoard({ W: 250, M1: 45, M2: 15, S: 8 });
  near(h.d, 10, 'd', 1e-05); near(h.W2, 240, 'W2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { W: u(100, 350), M1: u(32, 70), M2: u(8, 20), S: u(4, 10) }; let r; try { r = dryingBoard(v); } catch { continue; }
    near(dryingBoard({ ...v, M1: 30 }).d, r.d, 'no change above 30%');
  }
  for (const bad of [{ W: 250, M1: 45, M2: 35, S: 8 }]) { let threw = false; try { dryingBoard(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
