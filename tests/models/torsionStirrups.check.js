// Stage 3 checks for js/models/torsionStirrups.js.
import { torsionStirrups } from '../../js/models/torsionStirrups.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 by 500, 45 mm, 25 and 275 MPa, 10 mm, 20 kN.m: Tth 0.31125(14062500) = 4.37695313; Aoh 86100; 1.275(86100)(78.5398163)(275)/20e6 = 118.550
  const h = torsionStirrups({ b: 300, h: 500, co: 45, fc: 25, fyt: 275, db: 10, Tu: 20 });
  near(h.Tth, 4.37695313, 'Tth', 2e-5); near(h.Aoh, 86100, 'Aoh', 2e-5); near(h.s, 118.55005, 's', 2e-5);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(250, 450), h: u(400, 700), co: 45, fc: u(21, 35), fyt: 275, db: 10, Tu: u(8, 50) }; let r; try { r = torsionStirrups(v); } catch { continue; }
    // Shear flow around the tube, and one leg of each stirrup across a 45 degree crack.
    const q = (1e6 * v.Tu) / 0.75 / (2 * 0.85 * r.Aoh); near((r.At * v.fyt) / r.s, q, 'flow'); near(r.Tth, 0.75 * 0.083 * Math.sqrt(v.fc) * (v.b * v.h) ** 2 / (2 * (v.b + v.h)) / 1e6, 'threshold');
  }
  for (const bad of [{ b: 300, h: 500, co: 150, fc: 25, fyt: 275, db: 10, Tu: 20 }]) { let threw = false; try { torsionStirrups(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
