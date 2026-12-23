// Stage 3 checks for js/models/planeSlide.js.
import { planeSlide } from '../../js/models/planeSlide.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved from coordinates: H = 6, 70°, plane 45°, c = 20, 15°, 18 kN/m³: wedge base 6 - 2.1838214 = 3.8161786 m, W = 18(6)(3.8161786)/2 = 206.07364; FS = 1.4325814.
  // Search over planes for the critical height: least 9.4603212 m, at 42.5°.
  const h = planeSlide({ H: 6, beta: 70, theta: 45, c: 20, phi: 15, g: 18 });
  near(h.W, 206.07364, 'W'); near(h.FS, 1.4325814, 'FS'); near(h.Hcr, 9.4603212, 'Hcr'); near(h.worst, 42.5, 'worst');
  for (let i = 0; i < runs; i++) {
    const v = { H: u(3, 12), beta: u(55, 88), c: u(8, 40), phi: u(5, 28), g: u(16, 21) }; v.theta = v.phi + (v.beta - v.phi) * u(0.3, 0.8); const r = planeSlide(v);
    const t = Math.PI / 180; near(r.W, 0.5 * v.g * v.H * (v.H / Math.tan(v.theta * t) - v.H / Math.tan(v.beta * t)), 'W from coordinates', 1e-7);
    near(planeSlide({ ...v, H: r.Hcr, theta: r.worst }).FS, 1, 'critical height gives 1'); if (planeSlide({ ...v, H: r.Hcr }).FS < 1 - 1e-9) throw new Error('another plane is worse');
  }
  for (const bad of [{ H: 6, beta: 40, theta: 45, c: 20, phi: 15, g: 18 }]) { let threw = false; try { planeSlide(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
