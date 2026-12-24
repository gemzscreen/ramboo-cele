// Stage 3 checks for js/models/filledPipe.js.
import { filledPipe } from '../../js/models/filledPipe.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200 and 180 mm: As = 1900 pi, Ac = 8100 pi; 250 and 25 MPa: 475 pi + 192.375 pi = 667.375 pi; C3 = 0.98, so 0.9; Ec = 23 500; Is = 8.59750 x 10^6 pi, Ic = 16.4025 x 10^6 pi
  const h = filledPipe({ D: 200, t: 10, Fy: 250, fc: 25, KL: 4 });
  near(h.Po, 2096.6203971894884, 'Po', 1e-05); near(h.Pe, 4004.485583623987, 'Pe', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(150, 400), t: u(6, 14), Fy: u(240, 350), fc: u(21, 40), KL: u(3, 7) }; let r; try { r = filledPipe(v); } catch { continue; }
    if (r.Pn > r.Po || r.Pn > r.Pe) failures.push('above a limit'); near(r.Is, (Math.PI / 64) * (v.D ** 4 - r.i ** 4), 'ring', 1e-9);
  }
  for (const bad of [{ D: 20, t: 10, Fy: 250, fc: 25, KL: 4 }]) { let threw = false; try { filledPipe(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
