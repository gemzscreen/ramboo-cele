// Conventional benefit-cost ratio of a public project.
//   C  first cost, million pesos;  B, O  yearly benefits and upkeep, million pesos;  i  rate, %;  n  life, years
// Pure function. A, yearly cost of the first cost;  ratio = B/(A + O).
export function benefitCost({ C, B, O, i, n }) {
  if (!([C, B, O, i, n].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const q = i / 100; const crf = q / (1 - (1 + q) ** -n); const A = C * crf; return { crf, A, ratio: B / (A + O), modified: (B - O) / A };
}
