// Temperature of a copper winding from its resistance (copper: zero at -234.5 degrees Celsius).
//   A  resistance cold, B  resistance hot, ohm;  T  temperature when cold, degrees Celsius
// Pure function. H, temperature when hot, R, its rise, degrees Celsius.
export function windingHeat({ A, B, T }) {
  if (!([A, B, T].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const H = (B / A) * (234.5 + T) - 234.5; return { H, R: H - T };
}
