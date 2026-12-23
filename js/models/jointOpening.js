// Opening of a contraction joint of a concrete pavement.
//   L  joint spacing, m;  dT  fall in temperature, C;  a  thermal coefficient, 1e-6/C;  e  drying shrinkage, 1e-6;  C  factor for the drag of the subbase
// Pure function. heat, dry, parts, mm;  w, opening, mm.
export function jointOpening({ L, dT, a, e, C }) {
  if (!([L, dT, a, e, C].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const heat = (C * L * a * dT) / 1000; const dry = (C * L * e) / 1000; return { heat, dry, w: heat + dry };
}
