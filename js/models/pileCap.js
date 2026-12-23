// Square column on a cap over six piles, three lines of two piles; moment about the axis along the middle line.
//   P  factored load with the cap, kN;  M  factored moment, kN.m;  s  between the lines, m;  c  side of the column, m
// Pure function. most, least, pile loads, kN;  Mu, moment in the cap at the face of the column on the loaded side, kN.m (weight of the cap left out).
export function pileCap({ P, M, s, c }) {
  if (!([P, M, s, c].every((x) => Number.isFinite(x) && x > 0) && c < 2 * s)) throw new RangeError('inputs out of range');
  const avg = P / 6; const turn = M / (4 * s); const most = avg + turn; return { avg, turn, most, least: avg - turn, arm: s - c / 2, Mu: 2 * most * (s - c / 2) };
}
