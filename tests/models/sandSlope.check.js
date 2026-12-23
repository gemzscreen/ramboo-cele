// Stage 3 checks for js/models/sandSlope.js.
import { sandSlope } from '../../js/models/sandSlope.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20, 34 deg, 20 kN/m3, 1.25: tan 34 0.67450852, tan 20 0.36397023: 1.8532080; k 0.5095; 0.94420948; atan(0.27492967) = 15.372505
  const h = sandSlope({ b: 20, phi: 34, gs: 20, F: 1.25 });
  near(h.Fd, 1.853208, 'Fd', 1e-5); near(h.Fw, 0.94420948, 'Fw', 1e-5); near(h.bmax, 15.372505, 'bmax', 1e-5);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(10, 30), phi: u(28, 40), gs: u(18, 22), F: u(1, 1.6) }; let r; try { r = sandSlope(v); } catch { continue; }
    // A block of the slope 1 m long and 2 m deep: weight, water pressure under it, friction.
    const q = (v.b * Math.PI) / 180; const W = v.gs * 2 * Math.cos(q); const N = W * Math.cos(q) - 9.81 * 2 * Math.cos(q) ** 2; near((N * Math.tan((v.phi * Math.PI) / 180)) / (W * Math.sin(q)), r.Fw, 'block with water'); near(sandSlope({ ...v, b: r.bmax }).Fw, v.F, 'steepest slope');
  }
  for (const bad of [{ b: 20, phi: 34, gs: 9, F: 1.25 }]) { let threw = false; try { sandSlope(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
