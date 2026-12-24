// Stage 3 checks for js/models/webShear.js.
import { webShear } from '../../js/models/webShear.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1500 kN on 250 000: 6; slope 0.1(0.8) = 0.08; 1500 sin = 119.618; (1.45 + 1.8)(160) = 520; 0.75(639.618)
  const h = webShear({ P: 1500, A: 250000, L: 20, x: 2, a: 500, bw: 200, dp: 800, fc: 25 });
  near(h.fpc, 6, 'fpc', 1e-05); near(h.Vp, 119.61783342433499, 'Vp', 1e-05); near(h.V, 479.71337506825125, 'V', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(1000, 3000), A: u(200000, 400000), L: u(12, 30), x: u(0.5, 2), a: u(200, 700), bw: u(150, 250), dp: u(700, 1100), fc: u(35, 50) }; let r; try { r = webShear(v); } catch { continue; }
    const y = (t) => (4 * v.a * t * (v.L - t)) / v.L ** 2; near((y(v.x + 1e-4) - y(v.x - 1e-4)) / 0.2, r.s, 'slope', 1e-5); near(r.V / 0.75 - r.Vp, r.Vw, 'both parts');
  }
  for (const bad of [{ P: 1500, A: 250000, L: 20, x: 12, a: 500, bw: 200, dp: 800, fc: 25 }]) { let threw = false; try { webShear(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
