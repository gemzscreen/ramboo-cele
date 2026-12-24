// Rent paid at the start of every month: its value today.
//   R  rent, thousand;  i  interest, % per year compounded monthly;  n  months
// Pure function. P, value today with payments at the start, E, at the end of each month, thousand.
export function rentAhead({ R, i, n }) {
  if (!([R, i, n].every((x) => Number.isFinite(x) && x > 0) && Number.isInteger(n))) throw new RangeError('inputs out of range');
  const q = i / 1200; const E = (R * (1 - (1 + q) ** -n)) / q; return { q, E, P: E * (1 + q) };
}
