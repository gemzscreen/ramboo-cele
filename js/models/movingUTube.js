// U-tube with two equal upright legs, open at the top, partly filled with water: accelerated along its base, then turned about one leg.
//   b  between the legs, m;  y  water in each leg above the base at rest, m;  a  acceleration, m/s^2;  N  speed, rpm
// Pure function. d1, d2  difference of the two levels, mm;  Nmax, speed that just empties the leg on the axis, rpm.
export function movingUTube({ b, y, a, N }) {
  if (!([b, y, a, N].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const w = (2 * Math.PI * N) / 60; const d1 = (1000 * a * b) / 9.81; const d2 = (1000 * (w * b) ** 2) / 19.62; if (d1 >= 2000 * y || d2 >= 2000 * y) throw new RangeError('a leg would be empty');
  const wmax = Math.sqrt(19.62 * 2 * y) / b; return { w, d1, d2, wmax, Nmax: (60 * wmax) / (2 * Math.PI) };
}
