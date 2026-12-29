// Stage 3 checks for js/models/doublyDesign.js.
import { doublyDesign } from '../../js/models/doublyDesign.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand: 300 by 435, fc 28: c = 163.125, a = 138.656, C = 0.85·28·300·138.656 = 990.005 kN, φM = 0.9·990.005·(0.435 − 0.069328) = 325.815; Mu 400: fs = 600·98.125/163.125 = 360.92; As' = 74.185e6/(0.9·360.92·370) = 617.25; As = 2357.16 + 530.41
  const h = doublyDesign({ Mu: 400, b: 300, d: 435, fc: 28 }); near(h.alone, 325.8155, 'alone', 1e-5); near(h.fs, 360.9195, 'fs', 1e-5); near(h.Ap, 617.25, 'pressed', 1e-4); near(h.As, 2887.57, 'pulled', 1e-4);
  for (let i = 0; i < runs; i++) { const v = { Mu: u(50, 800), b: u(250, 500), d: u(300, 700), fc: u(21, 42) }; const r = doublyDesign(v); const beta = v.fc <= 28 ? 0.85 : 0.85 - (0.05 * (v.fc - 28)) / 7; const C = 0.85 * v.fc * v.b * beta * r.c; const F = r.Ap * (r.fs || 0); near(C + F, 420 * r.As, 'forces'); near((0.9 * (C * (v.d - (beta * r.c) / 2) + F * (v.d - 65))) / 1e6, v.Mu, 'moment'); }
  let threw = false; try { doublyDesign({ Mu: 0, b: 1, d: 1, fc: 21 }); } catch { threw = true; } if (!threw) failures.push('accepted bad input');
  return failures;
}
