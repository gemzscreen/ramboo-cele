// Unit price contract where the work beyond a limit is paid at a lower rate.
//   Q  estimated, A  measured quantity;  p  rate;  x  limit over the estimate, r  cut of the rate beyond it, percent
// Pure function. limit, quantity;  over, quantity;  B, payment.
export function overrunBill({ Q, A, p, x, r }) {
  if (!([Q, A, p].every((x) => Number.isFinite(x) && x > 0) && x >= 0 && r >= 0 && r < 100 && A > Q * (1 + x / 100))) throw new RangeError('inputs out of range');
  const limit = Q * (1 + x / 100); const over = A - limit; const low = p * (1 - r / 100); return { limit, over, low, B: limit * p + over * low };
}
