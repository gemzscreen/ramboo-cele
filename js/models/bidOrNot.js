// Expected gain of a bid.
//   B  cost of the bid, G  profit if the ground is good, L  loss if it is bad, thousand pesos;  w  chance to win, g  chance of good ground, %
// Pure function. J, expected result of the job once won, E, expected gain of the bid, thousand pesos.
export function bidOrNot({ B, w, g, G, L }) {
  if (!([B, w, g, G, L].every((x) => Number.isFinite(x) && x > 0) && w <= 100 && g <= 100)) throw new RangeError('inputs out of range');
  const J = (g * G - (100 - g) * L) / 100; return { J, E: (w * J) / 100 - B };
}
