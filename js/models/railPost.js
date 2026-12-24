// Post of a railing with a level line load on the top rail, and the bolts of its base plate.
//   q  kN/m;  H  height of the rail above the plate, s  posts apart, m;  D  pipe outside, t  wall, z  from the bolts to the pressed edge of the plate, mm
// Pure function. M, moment at the base, kN m;  f, bending stress in the pipe, MPa;  T, tension in one of two bolts, kN.
export function railPost({ q, H, s, D, t, z }) {
  if (!([q, H, s, D, t, z].every((x) => Number.isFinite(x) && x > 0) && 2 * t < D)) throw new RangeError('inputs out of range');
  const M = q * H * s; const S = (Math.PI * (D ** 4 - (D - 2 * t) ** 4)) / (32 * D); return { M, S, f: (1e6 * M) / S, T: (1000 * M) / (2 * z) };
}
