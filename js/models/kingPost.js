// Timber beam with a post below its middle that rests on two sloping steel rods; the rods are tightened so that the middle stays level with the ends.
//   L  span, a  post from the beam axis to the rods, m;  w  load, kN/m;  b, d  beam, mm
// Pure function. R, force in the post, T, pull in a rod, N, push in the beam, kN;  M, moment over the post, kN m;  s, largest compression, MPa.
export function kingPost({ L, a, w, b, d }) {
  if (!([L, a, w, b, d].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const R = (5 * w * L) / 8; const N = (R * L) / (4 * a); const T = Math.hypot(R / 2, N); const M = (w * L * L) / 32; const sa = (1000 * N) / (b * d); const sb = (6e6 * M) / (b * d * d); return { R, T, N, M, sa, sb, s: sa + sb };
}
