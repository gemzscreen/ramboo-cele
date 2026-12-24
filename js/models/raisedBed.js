// Rectangular channel with a smooth rise of the bed; slow (subcritical) flow, no loss of energy.
//   Q  m^3/s;  b  width, y  depth before the rise, m
// Pure function. v, velocity, m/s;  E, specific energy, yc, critical depth, z, highest rise that does not raise the water upstream, m.
export function raisedBed({ Q, b, y }) {
  if (!([Q, b, y].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const q = Q / b; const v = q / y; const yc = Math.cbrt((q * q) / 9.81); if (yc >= y) throw new RangeError('the flow is not subcritical'); const E = y + (v * v) / 19.62; return { q, v, E, yc, Ec: 1.5 * yc, z: E - 1.5 * yc };
}
