// Fine soil on the plasticity chart.
//   w  water content, LL, PL  limits, c  clay (finer than 0.002 mm), %
// Pure function. PI, plasticity index, a, value of the A-line, up, height above the A-line, %;  LI, liquidity index;  A, activity.
export function plasticityChart({ w, LL, PL, c }) {
  if (!([w, LL, PL, c].every((x) => Number.isFinite(x) && x > 0) && LL > PL && LL > 20)) throw new RangeError('inputs out of range');
  const PI = LL - PL; const a = 0.73 * (LL - 20); return { PI, a, up: PI - a, LI: (w - PL) / PI, A: PI / c };
}
