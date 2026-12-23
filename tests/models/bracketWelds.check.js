// Stage 3 checks for js/models/bracketWelds.js.
import { bracketWelds } from '../../js/models/bracketWelds.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 240 and 120 mm, 200 mm, 90 kN: fd 187.5; 2.304 + 1.728 = 4.032; fx 18e6(120)/4.032e6 = 535.71429; fy 267.85714; f sqrt(535.71429^2 + 455.35714^2) = 703.09512; /153.3483 = 4.584955
  const h = bracketWelds({ Lw: 240, b: 120, e: 200, P: 90 });
  near(h.fd, 187.5, 'fd', 1e-5); near(h.Ip, 4.032, 'Ip', 1e-5); near(h.f, 703.09512, 'f', 1e-5); near(h.leg, 4.584955, 'leg', 1e-5);
  for (let i = 0; i < runs; i++) {
    const v = { Lw: u(120, 400), b: u(80, 300), e: u(100, 400), P: u(20, 150) }; let r; try { r = bracketWelds(v); } catch { continue; }
    let I = 0; const N = 4000; for (let j = 0; j < N; j++) { const y = -v.Lw / 2 + ((j + 0.5) * v.Lw) / N; I += (2 * (y * y + v.b ** 2 / 4) * v.Lw) / N; } near(I / 1e6, r.Ip, 'sum of short pieces', 1e-5); near(r.fx / r.fy, v.Lw / v.b, 'direction');
  }
  for (const bad of [{ Lw: 0, b: 120, e: 200, P: 90 }]) { let threw = false; try { bracketWelds(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
