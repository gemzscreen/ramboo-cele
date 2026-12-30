// Stage 3 checks for js/models/trapBeam.js.
import { trapBeam } from '../../js/models/trapBeam.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200 and 400 mm, 500, 430, 1500 mm2: k = 0.4; Q = 26 155.5; a = (sqrt(40 000 + 20 924.4) - 200)/0.4 = 117.07
  const h = trapBeam({ t: 200, b: 400, h: 500, d: 430, A: 1500 });
  near(h.a, 117.07156061867714, 'a', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { t: u(150, 250), b: u(300, 500), h: u(400, 700), d: u(350, 399), A: u(800, 2000) }; let r; try { r = trapBeam(v); } catch { continue; }
    let S = 0; let F = 0; for (let i = 0; i < 1000; i++) { const y = ((i + 0.5) * r.a) / 1000; const f = 0.85 * 28 * (v.t + r.k * y) * (r.a / 1000); F += f; S += f * y; } near(F, v.A * 415, 'block balances the steel', 1e-5); near((0.9 * F * v.d - 0.9 * S) / 1e6, r.M, 'moment by strips', 1e-5);
  }
  for (const bad of [{ t: 200, b: 400, h: 500, d: 530, A: 1500 }]) { let threw = false; try { trapBeam(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
