// California bearing ratio from the loads at 2.5 and 5.0 mm of penetration. Standard loads 13.34 and 20.02 kN.
//   P1, P2  loads at 2.5 and 5.0 mm, kN
// Pure function. a, b, the two ratios, %;  cbr, the larger, %.
export function cbrValue({ P1, P2 }) {
  if (!([P1, P2].every((x) => Number.isFinite(x) && x > 0) && P2 > P1)) throw new RangeError('inputs out of range');
  const a = (100 * P1) / 13.34; const b = (100 * P2) / 20.02; return { a, b, cbr: Math.max(a, b) };
}
