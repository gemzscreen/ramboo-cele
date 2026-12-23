// Stage 3 checks for js/models/prestressNominal.js.
import { prestressNominal } from '../../js/models/prestressNominal.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 x 500, 600 mm², f'c 35: rho 0.004, beta1 0.80, fps = 1860(1 - 0.0744) = 1721.616; a = 1032969.6/8925 = 115.738891; phiMn = 411.03668.
  const h = prestressNominal({ b: 300, dp: 500, Aps: 600, fc: 35 });
  near(h.fps, 1721.616, 'fps'); near(h.a, 115.738891, 'a'); near(h.phiMn, 411.03668, 'phiMn');
  for (let i = 0; i < runs; i++) {
    const v = { b: u(250, 450), dp: u(400, 700), Aps: u(300, 900), fc: u(28, 55) }; const r = prestressNominal(v);
    const C = (0.85 * v.fc * v.b * r.a) / 1000; near(C, (v.Aps * r.fps) / 1000, 'C = T'); near((C * (v.dp - r.a / 2)) / 1000, r.Mn, 'moment of the couple'); near(r.eps / 0.003, v.dp / r.c - 1, 'strains');
  }
  for (const bad of [{ b: 0, dp: 500, Aps: 600, fc: 35 }]) { let threw = false; try { prestressNominal(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
