// Pressure wave in a steel pipe (E = 200 GPa) when a valve shuts at once; water with a bulk modulus of 2.2 GPa and 1000 kg/m^3.
//   D  inside diameter, t  wall, mm;  V  m/s;  L  m
// Pure function. a, wave speed, m/s;  p, rise of pressure, kPa;  T, longest closing time that still gives the whole rise, s;  s, hoop stress from the rise, MPa.
export function waterHammer({ D, t, V, L }) {
  if (!([D, t, V, L].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const k = (2.2 * D) / (200 * t); const a = Math.sqrt(2.2e6 / (1 + k)); const p = a * V; return { k, a, p, T: (2 * L) / a, s: (p * D) / (2000 * t) };
}
