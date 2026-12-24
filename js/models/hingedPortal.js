// Rigid frame of one bay on two hinges with a uniform load on the beam.
//   L  span, h  height, m;  q  ratio of the moment of inertia of the beam to that of a column;  w  load, kN/m
// Pure function. H, thrust at the feet, kN;  Mk, moment at the knee, Mm, at the middle of the beam, kN m;  x, distance from the column to the point of zero moment, m.
export function hingedPortal({ L, h, q, w }) {
  if (!([L, h, q, w].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const k = (q * h) / L; const H = (w * L * L) / (4 * h * (2 * k + 3)); const Mk = H * h; const Mm = (w * L * L) / 8 - Mk; return { k, H, Mk, Mm, x: L / 2 - Math.sqrt((2 * Mm) / w) };
}
