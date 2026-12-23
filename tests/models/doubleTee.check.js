// Stage 3 checks for js/models/doubleTee.js.
import { doubleTee } from '../../js/models/doubleTee.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2400 by 100, ribs 150 by 400: 133.333333; 200 + 1666.6667 + 1600 + 3333.3333 = 6800; 6800/366.66667 = 18.5454545
  const h = doubleTee({ B: 2400, t: 100, b: 150, h: 400 });
  near(h.y, 133.333333, 'y', 1e-05); near(h.I, 6800, 'I', 1e-05); near(h.Sb, 18.5454545, 'Sb', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { B: u(1500, 3000), t: u(50, 150), b: u(100, 200), h: u(200, 600) }; let r; try { r = doubleTee(v); } catch { continue; }
    let A = 0; let Q = 0; let I = 0; const N = 6000; const H = v.t + v.h; const strip = (f) => { for (let j = 0; j < N; j++) { const y = ((j + 0.5) * H) / N; f(y, ((y < v.t ? v.B : 2 * v.b) * H) / N); } }; strip((y, a) => { A += a; Q += a * y; }); strip((y, a) => { I += a * (y - Q / A) ** 2; }); near(Q / A, r.y, 'strips', 2e-3); near(I / 1e6, r.I, 'inertia of strips', 5e-3);
  }
  for (const bad of [{ B: 2400, t: 0, b: 150, h: 400 }]) { let threw = false; try { doubleTee(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
