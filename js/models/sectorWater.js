// Sector gate, an arc about its hinge, with the water at any level.
//   R  radius, m;  q  angle of the sill below the level line of the hinge, degrees;  y  depth of the water above the sill, m;  b  width, m;  water at 9.81 kN/m^3
// Pure function. Fh, level push, Fv, upward push (negative means down), F, resultant, kN;  t, slope of the resultant, degrees;  e, water level above the hinge, m.
export function sectorWater({ R, q, y, b }) {
  if (!([R, q, y, b].every((x) => Number.isFinite(x) && x > 0) && q < 90 && y <= R * (1 + Math.sin((q * Math.PI) / 180)))) throw new RangeError('inputs out of range');
  const c = (q * Math.PI) / 180; const e = y - R * Math.sin(c); const k = e / R; const w = Math.asin(k); const part = (x) => x / 2 - Math.sin(2 * x) / 4 - k * Math.cos(x);
  const Fh = (9.81 * b * y * y) / 2; const Fv = 9.81 * b * R * R * (part(c) - part(-w)); return { e, Fh, Fv, F: Math.hypot(Fh, Fv), t: (Math.atan2(Fv, Fh) * 180) / Math.PI };
}
