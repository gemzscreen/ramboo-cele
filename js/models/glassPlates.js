// Water between two clean, vertical, parallel glass plates (angle of contact 0).
//   s  surface tension, N/m;  b  gap, w  width of the plates, mm
// Pure function. h, rise between the plates, ht, in a tube with this bore, mm;  F, pull that brings the plates together, mN.
export function glassPlates({ s, b, w }) {
  if (!([s, b, w].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const h = (2e6 * s) / (9810 * b); return { h, ht: 2 * h, F: (9810 * (h / 1000) ** 2 * w) / 2 };
}
