// Steel pipe strut, pinned at both ends between two walls that do not move, warmed until it buckles. E = 200 GPa, 12e-6 per C.
//   D  outside diameter, mm;  t  wall thickness, mm;  L  length, m
// Pure function. d, inside diameter, mm;  A, mm^2;  I, mm^4;  rad, radius of gyration, mm;  sl, L/r;  scr, MPa;  Pcr, kN;  dT, warming at buckling, C.
export function warmStrut({ D, t, L }) {
  if (!([D, t, L].every((x) => Number.isFinite(x) && x > 0) && 2 * t < D)) throw new RangeError('inputs out of range');
  const d = D - 2 * t; const A = (Math.PI * (D * D - d * d)) / 4; const I = (Math.PI * (D ** 4 - d ** 4)) / 64; const rad = Math.sqrt(I / A); const sl = (1000 * L) / rad; const scr = (Math.PI ** 2 * 200000) / sl ** 2;
  return { d, A, I, rad, sl, scr, Pcr: (scr * A) / 1000, dT: scr / 2.4 };
}
