// Land between a simple curve and its two tangents.
//   R  radius, m;  I  angle of intersection, degrees
// Pure function. T, tangent, m;  K, area of the two right triangles, S, area of the sector, A, land between, m^2.
export function curveCorner({ R, I }) {
  if (!([R, I].every((x) => Number.isFinite(x) && x > 0) && I < 180)) throw new RangeError('inputs out of range');
  const h = (I * Math.PI) / 360; const T = R * Math.tan(h); return { T, K: R * T, S: R * R * h, A: R * T - R * R * h };
}
