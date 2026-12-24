// Sector (Tainter) gate that is an arc of a circle about its hinge. The water surface is level with the hinge.
//   R  radius, m;  q  angle from the level line down to the sill, degrees;  b  width, m;  water at 9.81 kN/m^3
// Pure function. h, depth at the sill, m;  Fh, level part, Fv, upward part, F, resultant, kN;  A, area between the arc and the vertical, m^2.
export function sectorGate({ R, q, b }) {
  if (!([R, q, b].every((x) => Number.isFinite(x) && x > 0) && q < 90)) throw new RangeError('inputs out of range');
  const t = (q * Math.PI) / 180; const h = R * Math.sin(t); const Fh = (9.81 * h * h * b) / 2; const A = ((R * R) / 2) * (t - Math.sin(t) * Math.cos(t)); const Fv = 9.81 * A * b; return { h, Fh, A, Fv, F: Math.hypot(Fh, Fv) };
}
