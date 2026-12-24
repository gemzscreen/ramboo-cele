// Main that gives off its whole flow evenly along its length (Darcy, constant f).
//   Q  flow at the start, L/s;  L  length, m;  D  mm;  f  friction factor
// Pure function. V, velocity at the start, m/s;  h1, loss if the whole flow ran to the end, h, real loss, h2, loss over the first half, m.
export function serviceMain({ Q, L, D, f }) {
  if (!([Q, L, D, f].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const V = (4 * Q) / 1000 / (Math.PI * (D / 1000) ** 2); const h1 = (f * L * V * V) / ((D / 1000) * 19.62); return { V, h1, h: h1 / 3, h2: (h1 / 3) * (1 - 1 / 8) };
}
