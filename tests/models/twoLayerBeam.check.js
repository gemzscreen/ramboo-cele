// Stage 3 checks for js/models/twoLayerBeam.js.
import { twoLayerBeam } from '../../js/models/twoLayerBeam.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 x 600, 3 + 2 of 25, 65 and 50 mm, 28, 420: d = 600 - 425/5 = 515; As 2454.369; a = 144.3746; M = 0.9(1030.835)(442.8127)/1000 = 410.822
  const h = twoLayerBeam({ b: 300, h: 600, n1: 3, n2: 2, D: 25, c1: 65, g: 50, fc: 28, fy: 420 });
  near(h.d, 515, 'd', 1e-05); near(h.a, 144.37466238923682, 'a', 1e-05); near(h.M, 410.8201533554768, 'M', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(250, 450), h: u(500, 800), n1: 3 + Math.floor(u(0, 3)), n2: 2, D: u(16, 28), c1: u(55, 75), g: u(45, 60), fc: u(21, 28), fy: 420 }; let r; try { r = twoLayerBeam(v); } catch { continue; }
    near(0.85 * v.fc * v.b * r.a, r.As * v.fy, 'forces'); near((v.n1 * (r.dt - r.d)) / v.n2, r.d - (r.dt - v.g), 'center of the bars');
  }
  for (const bad of [{ b: 300, h: 600, n1: 3, n2: 2, D: 25, c1: 65, g: 50, fc: 35, fy: 420 }]) { let threw = false; try { twoLayerBeam(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
