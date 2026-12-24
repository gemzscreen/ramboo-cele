// Upright hatch in the side of a closed tank with water below compressed air, hinged at its top edge.
//   p  gauge pressure of the air, kPa;  d  depth of the top edge below the water surface, m;  b, h  width and height of the hatch, m
// Pure function. q, pressure at the center, kPa;  F, force, kN;  e, center of pressure below the center, mm;  P, level force at the bottom edge that keeps it shut, kN.
export function hatchUnderAir({ p, d, b, h }) {
  if (!([p, d, b, h].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const q = p + 9.81 * (d + h / 2); const F = q * b * h; const e = (9.81 * h * h) / (12 * q); return { q, F, e: 1000 * e, P: (F * (h / 2 + e)) / h };
}
