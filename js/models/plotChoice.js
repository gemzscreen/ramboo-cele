// Lot around a rectangular building of a fixed area with open strips, for any width of the building.
//   A  building, m^2;  w  its width, a  strip at each side, b  strip at the front and at the rear, m
// Pure function. d, depth of the building, m;  S, lot, m^2;  best, least lot (lotMargin);  extra, % above it.
import { lotMargin } from './lotMargin.js';

export function plotChoice({ A, w, a, b }) {
  if (!(Number.isFinite(w) && w > 0)) throw new RangeError('inputs out of range');
  const best = lotMargin({ A, a, b }); const at = (x) => (x + 2 * a) * (A / x + 2 * b); const S = at(w); return { d: A / w, S, best, at, extra: 100 * (S / best.S - 1) };
}
