// Stage 3 checks for js/models/archWithLoad.js.
import { archWithLoad } from '../../js/models/archWithLoad.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 40 m span, 8 m rise, 80 kN at 10 m: RA 60, H = 20(20)/8 = 50, M at 10 = 600 - 50(6) = 300; right half lowest at 30: 200 - 300 = -100
  const h = archWithLoad({ L: 40, h: 8, P: 80, x: 10, w: 0 });
  near(h.RA, 60, 'RA'); near(h.H, 50, 'H'); near(h.Mmax, 300, 'Mmax'); near(h.Mmin, -100, 'Mmin'); near(h.sMin, 30, 'sMin');
  for (let i = 0; i < runs; i++) {
    const v = { L: u(20, 60), h: u(3, 15), P: u(10, 300), x: 0, w: u(0, 20) }; v.x = u(0, v.L); const r = archWithLoad(v);
    // Virtual work: moments from the two halves separately, and the extremes by walking along the arch
    let load = 0; let turn = 0; const N = 400; for (let j = 0; j < N; j++) { const s = ((j + 0.5) * v.L) / N; load += (v.w * v.L) / N; if (s > v.L / 2) turn += ((v.w * v.L) / N) * (s - v.L / 2); } if (v.x > v.L / 2) turn += v.P * (v.x - v.L / 2);
    near(r.RA + r.RB, load + v.P, 'vertical'); near((r.RB * v.L) / 2 - turn - r.H * v.h, 0, 'crown from the right', 1e-3 * v.P * v.L); let hi = -1e9; let lo = 1e9; for (let j = 0; j <= 2000; j++) { const m = r.M((j * v.L) / 2000); hi = Math.max(hi, m); lo = Math.min(lo, m); near(r.H * (r.line((j * v.L) / 2000) - r.arch((j * v.L) / 2000)), m, 'thrust line'); }
    if (hi > r.Mmax + 1e-6 || r.Mmax - hi > 0.01 * v.P * v.L * 0.1 || lo < r.Mmin - 1e-6 || lo - r.Mmin > 0.001 * v.P * v.L) failures.push('extremes');
  }
  for (const bad of [{ L: 40, h: 0, P: 80, x: 10, w: 0 }, { L: 40, h: 8, P: 80, x: 41, w: 0 }]) { let threw = false; try { archWithLoad(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
