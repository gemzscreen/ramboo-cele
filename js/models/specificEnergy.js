// Specific energy in a rectangular channel.
//   q  discharge per metre of width (m2/s)   y  depth (m)
// Pure function. `alternate` is the other depth with the same specific energy.
export function specificEnergy({ q, y, g = 9.81 }) {
  if (![q, y, g].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid channel input');
  const V = q / y; const E = y + (V * V) / (2 * g); const yc = Math.cbrt((q * q) / g);
  // y^3 - E y^2 + q^2/2g = 0 has the root y; the rest is y2^2 - (E - y) y2 - (E - y) y = 0.
  const h = E - y;
  return { V, E, yc, Emin: 1.5 * yc, Fr: V / Math.sqrt(g * y), alternate: (h + Math.sqrt(h * h + 4 * h * y)) / 2 };
}
