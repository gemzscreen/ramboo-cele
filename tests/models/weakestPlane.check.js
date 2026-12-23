// Weakest plane, against a scan of all planes and Culmann's critical height.
import { weakestPlane } from '../../js/models/weakestPlane.js';
import { planeSlide } from '../../js/models/planeSlide.js';

export function check(rng, runs) {
  const failures = []; const u = (lo, hi) => lo + (hi - lo) * rng();
  // At Culmann's critical height, 9.4603212 m for this cut, the weakest plane is at (70 + 15)/2 = 42.5 degrees with a factor of 1.
  const h = weakestPlane({ H: 9.4603212, beta: 70, c: 20, phi: 15, g: 18 });
  if (Math.abs(h.theta - 42.5) > 0.01 || Math.abs(h.FS - 1) > 1e-6) failures.push(`critical height: ${h.theta}, ${h.FS}`);
  // Found by hand on a grid: with much cohesion and a flat face the weakest plane lies below the friction angle of 31 degrees.
  const low = weakestPlane({ H: 4, beta: 51, c: 29, phi: 31, g: 18 }); if (Math.abs(low.theta - 29.3) > 0.1 || Math.abs(low.FS - 4.53) > 0.01) failures.push(`flat plane: ${low.theta}, ${low.FS}`);
  for (let i = 0; i < Math.min(runs, 100); i++) {
    const v = { H: u(3, 12), beta: u(50, 85), c: u(5, 40), phi: u(5, 35), g: 18 }; const r = weakestPlane(v);
    for (let k = 1; k < 60; k++) if (planeSlide({ ...v, theta: (v.beta * k) / 60 }).FS < r.FS - 1e-9) { failures.push(`a weaker plane exists for ${JSON.stringify(v)}`); break; }
  }
  let threw = false; try { weakestPlane({ H: 0, beta: 70, c: 20, phi: 15, g: 18 }); } catch { threw = true; } if (!threw) failures.push('accepts no height');
  return failures.slice(0, 8);
}
