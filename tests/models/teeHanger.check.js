// Stage 3 checks for js/models/teeHanger.js.
import { teeHanger } from '../../js/models/teeHanger.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 400 kN: 100 a bolt; b' 40, a' 50; no prying: sqrt(16 x 10^6/36 000); 20 mm: 3600 kN mm; (4000 - 3600)/50 = 8; 0.78: 4(3600)(1.78)/40 = 640.8
  const h = teeHanger({ P: 400, b: 50, a: 40, p: 100, t: 20, db: 20, Fu: 400 });
  near(h.tn, 21.081851067789195, 'tn', 1e-05); near(h.B, 108, 'B', 1e-05); near(h.Pm, 640.8, 'Pm', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(300, 420), b: u(48, 60), a: u(35, 50), p: u(80, 100), t: 18, db: 20, Fu: 400 }; let r; try { r = teeHanger(v); } catch { continue; }
    near(teeHanger({ ...v, t: r.tn * (1 - 1e-9) }).B, r.T, 'no prying'); const m = teeHanger({ ...v, P: r.Pm * (1 - 1e-9) }); near(m.Q * m.a1, m.M1 * m.net, 'full moment at the bolts');
  }
  for (const bad of [{ P: 400, b: 50, a: 40, p: 100, t: 30, db: 20, Fu: 400 }]) { let threw = false; try { teeHanger(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
