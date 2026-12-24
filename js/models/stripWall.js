// Fill held by a thin facing with level steel strips: one strip at a depth z (Rankine, sliding wedge from the foot of the wall).
//   H  wall, z  depth of the strip, sv, sh  spacing up and along, L  length of the strip, m;  g  kN/m^3;  q  friction angle of the fill, a  between fill and strip, degrees;  w  width, t  thickness, mm;  fy  MPa
// Pure function. Ka;  T, pull in the strip, kN;  Fb, safety against yielding;  le, length behind the wedge, m;  Fp, safety against pulling out.
export function stripWall({ H, z, sv, sh, L, g, q, a, w, t, fy }) {
  if (!([H, z, sv, sh, L, g, q, a, w, t, fy].every((x) => Number.isFinite(x) && x > 0) && z <= H && q < 60 && L > (H - z) * Math.tan(((45 - q / 2) * Math.PI) / 180))) throw new RangeError('inputs out of range');
  const k = Math.tan(((45 - q / 2) * Math.PI) / 180); const Ka = k * k; const T = Ka * g * z * sv * sh; const le = L - (H - z) * k; const Tp = (2 * w * le * g * z * Math.tan((a * Math.PI) / 180)) / 1000; return { Ka, T, Fb: (w * t * fy) / 1000 / T, le, Tp, Fp: Tp / T };
}
