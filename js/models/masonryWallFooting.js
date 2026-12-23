// Strip footing under a wall of hollow blocks, one meter of it. f'c = 21 MPa, fy = 420 MPa, phi 0.90.
//   D, Lv  dead and live load of the wall, kN/m;  t  wall, m;  B  width, m;  d  effective depth, m
// The critical section for moment is halfway between the middle and the face of a masonry wall.
// Pure function. wu, kN/m;  qu, factored soil pressure, kPa;  x, cantilever for the moment, m;  Mu, kN.m;  As, mm^2 for each meter;  a, depth of the stress block, mm;  xf, Mf, the same at the face.
export function masonryWallFooting({ D, Lv, t, B, d }) {
  if (!([D, Lv, t, B, d].every((x) => Number.isFinite(x) && x > 0) && B > t)) throw new RangeError('inputs out of range');
  const wu = 1.2 * D + 1.6 * Lv; const qu = wu / B; const x = B / 2 - t / 4; const Mu = (qu * x * x) / 2; const xf = (B - t) / 2; const dm = 1000 * d; const k = 0.85 * 21 * 1000; const steel = (M) => { const q = dm * dm - (2e6 * M) / (0.9 * k); return q > 0 ? (k * (dm - Math.sqrt(q))) / 420 : NaN; };
  const As = steel(Mu); return { wu, qu, x, Mu, As, a: (420 * As) / k, xf, Mf: (qu * xf * xf) / 2, steel };
}
