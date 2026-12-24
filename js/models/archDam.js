// Arch dam as a set of level rings (cylinder theory).
//   B  chord of the center line between the rock walls, h  water above the ring, m;  q  central angle, degrees;  s  allowable compression, MPa
// Pure function. r, radius, m;  p, pressure, kPa;  T, thrust in a ring 1 m high, kN;  t, thickness, m;  l, length of the arc, m.
export function archDam({ B, q, h, s }) {
  if (!([B, q, h, s].every((x) => Number.isFinite(x) && x > 0) && q < 180)) throw new RangeError('inputs out of range');
  const f = (q * Math.PI) / 360; const r = B / (2 * Math.sin(f)); const p = 9.81 * h; const T = p * r; return { r, p, T, t: T / (1000 * s), l: 2 * f * r };
}
