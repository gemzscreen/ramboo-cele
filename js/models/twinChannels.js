// Column of two equal channels, backs facing each other, laced so that they act as one. Fy = 248 MPa, E = 200 GPa.
//   A  area of a channel, mm^2;  Ix, Iy  of a channel about its own axes, 10^6 mm^4;  x  back to centroid, mm;  L  effective length, m
// Pure function. s, clear distance between the backs that makes both moments of inertia equal, mm;  r, mm;  KLr;  Fe, Fcr, MPa;  Pu, design strength, kN.
export function twinChannels({ A, Ix, Iy, x, L }) {
  if (!([A, Ix, Iy, x, L].every((x) => Number.isFinite(x) && x > 0) && Ix > Iy + (A * x * x) / 1e6)) throw new RangeError('inputs out of range');
  const arm = Math.sqrt(((Ix - Iy) * 1e6) / A); const r = Math.sqrt((Ix * 1e6) / A); const KLr = (1000 * L) / r; const Fe = (Math.PI ** 2 * 200000) / KLr ** 2; const Fcr = 248 / Fe <= 2.25 ? 0.658 ** (248 / Fe) * 248 : 0.877 * Fe;
  return { arm, s: 2 * (arm - x), r, KLr, Fe, Fcr, Pu: (0.9 * Fcr * 2 * A) / 1000 };
}
