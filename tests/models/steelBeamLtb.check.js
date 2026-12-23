// Stage 3 checks for js/models/steelBeamLtb.js.
import { steelBeamLtb } from '../../js/models/steelBeamLtb.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: Zx 1800, Sx 1600, 2.4, 7.6, 5 m: Mp 446.4; 0.7FySx 277.76; Mn = 446.4 - 168.64(0.5) = 362.08; 325.872; 8(325.872)/100 = 26.06976
  const h = steelBeamLtb({ Zx: 1800, Sx: 1600, Lp: 2.4, Lr: 7.6, Lb: 5 });
  near(h.Mp, 446.4, 'Mp', 1e-05); near(h.design, 325.872, 'design', 1e-05); near(h.w, 26.06976, 'w', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Zx: u(1200, 2800), Sx: u(900, 1190), Lp: u(1.8, 2.6), Lr: u(6, 9), Lb: u(3, 6) }; let r; try { r = steelBeamLtb(v); } catch { continue; }
    near(steelBeamLtb({ ...v, Lb: v.Lp }).Mn, r.Mp, 'plastic moment at Lp'); near(steelBeamLtb({ ...v, Lb: v.Lr }).Mn, 0.7 * 0.248 * v.Sx, '0.7FySx at Lr'); if (!(r.Mn <= r.Mp)) failures.push('above the plastic moment');
  }
  for (const bad of [{ Zx: 1800, Sx: 1600, Lp: 2.4, Lr: 7.6, Lb: 8 }]) { let threw = false; try { steelBeamLtb(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
