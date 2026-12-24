// Ray of light that meets a calm water surface from below.
//   h  depth of the lamp, m;  q  angle of the ray to the upright, degrees;  n  refractive index of the water
// Pure function. qc, limit angle, degrees;  out, true when some light leaves;  t, angle in the air, degrees (90 when none leaves);  R, light sent back into the water, %;  D, diameter of the bright circle, x, place where the ray meets the surface, m.
import { lampUnderWater } from './lampUnderWater.js';

export function waterRay({ h, q, n }) {
  if (!([h, n].every((x) => Number.isFinite(x) && x > 0) && n > 1 && q >= 0 && q < 90)) throw new RangeError('inputs out of range');
  const a = (q * Math.PI) / 180; const s = n * Math.sin(a); const o = lampUnderWater({ h, n }); const x = h * Math.tan(a); if (s >= 1) return { qc: o.a, out: false, t: 90, R: 100, D: o.D, x };
  const t = Math.asin(s); const [c, d] = [Math.cos(a), Math.cos(t)]; const R = 50 * (((n * c - d) / (n * c + d)) ** 2 + ((n * d - c) / (n * d + c)) ** 2); return { qc: o.a, out: true, t: (t * 180) / Math.PI, R, D: o.D, x };
}
