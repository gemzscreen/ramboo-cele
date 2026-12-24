// Object that falls from rest with an air drag proportional to the square of its speed.
//   vt  largest speed, m/s;  t  s
// Pure function. v, speed after t, m/s;  y, distance fallen, m.
export function quadraticDrag({ vt, t }) {
  if (!([vt, t].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const q = (9.81 * t) / vt; return { q, v: vt * Math.tanh(q), y: ((vt * vt) / 9.81) * Math.log(Math.cosh(q)) };
}
