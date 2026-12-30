// Stage 3 checks for js/models/onePipeForTwo.js.
import { onePipeForTwo } from '../../js/models/onePipeForTwo.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 600 m of 300, 400 m of 200 mm, 12 m, 0.02: 400(7.59375) = 3037.5; 300(1000/3637.5)^0.2 = 231.678; Q = 1000 sqrt[12 pi^2(9.81)(0.00243)/(0.16(3637.5))] = 69.6469
  const h = onePipeForTwo({ L: 600, D: 300, l: 400, d: 200, h: 12, f: 0.02 });
  near(h.e, 3037.5, 'e', 1e-05); near(h.Q, 69.64928202418383, 'Q', 1e-05); near(h.B, 231.71847109985927, 'B', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(200, 2000), D: u(250, 500), l: u(200, 2000), d: u(100, 240), h: u(3, 40), f: u(0.015, 0.03) }; let r; try { r = onePipeForTwo(v); } catch { continue; }
    const H = (B, L) => { const w = r.Q / 1000 / ((Math.PI * (B / 1000) ** 2) / 4); return (v.f * L * w * w * 1000) / (B * 19.62); }; near(H(v.D, v.L) + H(v.d, v.l), v.h, 'losses in both pipes'); near(H(r.B, v.L + v.l), v.h, 'loss in the one pipe');
  }
  for (const bad of [{ L: 600, D: 300, l: 0, d: 200, h: 12, f: 0.02 }]) { let threw = false; try { onePipeForTwo(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
