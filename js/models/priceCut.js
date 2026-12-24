// Rise of the number sold that keeps the profit when the price is cut.
//   P  price, V  variable cost of one, pesos;  c  cut of the price, %
// Pure function. m0, m1, margins before and after, pesos;  x, rise of the number sold, %.
export function priceCut({ P, V, c }) {
  if (!([P, V, c].every((x) => Number.isFinite(x) && x > 0) && P * (1 - c / 100) > V)) throw new RangeError('inputs out of range');
  const m0 = P - V; const m1 = P * (1 - c / 100) - V; return { m0, m1, x: 100 * (m0 / m1 - 1) };
}
