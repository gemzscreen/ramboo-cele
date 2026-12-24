// Distance between the inlets of a gutter when each lets a part of the water pass.
//   Q  flow that the gutter may carry, L/s;  C  runoff coefficient;  i  rain, mm/h;  w  width that drains to the gutter, m;  E  part that an inlet catches, %
// Pure function. q, water from one metre of road, L/s;  L1, distance to the first inlet, L, between the later ones, m.
export function inletSpacing({ Q, C, i, w, E }) {
  if (!([Q, C, i, w, E].every((x) => Number.isFinite(x) && x > 0) && E <= 100)) throw new RangeError('inputs out of range');
  const q = (C * i * w) / 3600; return { q, L1: Q / q, L: (E * Q) / (100 * q) };
}
