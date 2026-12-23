// Asphalt content of a paving mix by extraction.
//   W  mix, g;  A  clean dry aggregate, g;  c  fine dust caught from the solvent, g
// Pure function. asphalt, g;  P, percent of the mix;  onAgg, percent of the aggregate.
export function asphaltExtraction({ W, A, c }) {
  if (!([W, A, c].every((x) => Number.isFinite(x) && x > 0) && A + c < W)) throw new RangeError('inputs out of range');
  const asphalt = W - A - c; return { asphalt, P: (100 * asphalt) / W, onAgg: (100 * asphalt) / (A + c) };
}
