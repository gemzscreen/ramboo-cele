// Stage 3 checks for js/models/stirrupsAlong.js.
import { stirrupsAlong } from '../../js/models/stirrupsAlong.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: b 300, d 500, f'c 25, 60 kN/m on 6 m: Vu = 60(2.5) = 150; Vc = 0.17(5)(150) = 127.5; need = 72.5; Av 157, fy 275, s 250: Vs = 86.35; φVn = 160.39; code spacing 250
  const h = stirrupsAlong({ ln: 6, w: 60, b: 300, d: 500, fc: 25, fy: 275, Av: 157, s: 250 });
  near(h.Vud, 150, 'Vud'); near(h.Vc, 127.5, 'Vc'); near(h.need, 72.5, 'need'); near(h.phiVn, 160.3875, 'phiVn'); near(h.sOk, 250, 'sOk'); near(h.sStrength, 297.759, 'sStrength', 1e-4);
  for (let i = 0; i < runs; i++) {
    const v = { ln: 6, w: u(20, 160), b: u(200, 400), d: u(350, 650), fc: u(21, 35), fy: 275, Av: 157, s: u(50, 400) }; const r = stirrupsAlong(v); if (r.small || r.need === 0) continue;
    // At the spacing for strength the design strength is the shear at d, and one more stirrup in the crack helps
    const q = stirrupsAlong({ ...v, s: r.sStrength }); near(q.phiVn, r.Vud, 'strength at the needed spacing'); if (r.sOk > r.sStrength + 1e-9 || r.sOk > v.d / 2 + 1e-9) failures.push('limits'); if (stirrupsAlong({ ...v, s: v.s * 0.8 }).phiVn < r.phiVn - 1e-9) failures.push('closer is weaker');
  }
  for (const bad of [{ ln: 6, w: 60, b: 300, d: 500, fc: 25, fy: 275, Av: 157, s: 0 }]) { let threw = false; try { stirrupsAlong(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
