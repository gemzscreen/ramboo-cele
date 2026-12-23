// Tank that feeds a town through one main: level needed by day, pressure at night.
//   Q  flow by day, L/s;  D  main, mm;  L  its length, m;  f  Darcy friction factor;  z  tap above the main's outlet datum, m;  p  least pressure at the tap, kPa
// Pure function. V, m/s;  hf, m;  E, water level in the tank above the same datum, m;  night, pressure at the tap with no flow, kPa.
export function nightPressure({ Q, D, L, f, z, p }) {
  if (!([Q, D, L, f, p].every((x) => Number.isFinite(x) && x > 0) && Number.isFinite(z))) throw new RangeError('inputs out of range');
  const A = (Math.PI * (D / 1000) ** 2) / 4; const V = Q / 1000 / A; const hf = (f * (L / (D / 1000)) * V * V) / 19.62; const E = z + p / 9.81 + hf; return { V, hf, E, night: 9.81 * (E - z) };
}
