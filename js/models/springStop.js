// Block that slides from rest down an incline onto a spring.
//   m  kg;  a  incline, degrees;  u  friction coefficient;  d  distance to the spring, m;  k  spring, kN/m
// Pure function. F, force along the incline that drives it, N;  acc, m/s^2;  v, speed at the spring, m/s;  x, largest shortening of the spring, m, and mm;  S, its force, kN.
export function springStop({ m, a, u, d, k }) {
  if (!([m, a, d, k].every((x) => Number.isFinite(x) && x > 0) && a < 90 && u >= 0)) throw new RangeError('inputs out of range');
  const q = (a * Math.PI) / 180; const F = m * 9.81 * (Math.sin(q) - u * Math.cos(q)); if (!(F > 0)) throw new RangeError('the block stays'); const K = 1000 * k; const x = (F + Math.sqrt(F * F + 2 * K * F * d)) / K; return { F, acc: F / m, v: Math.sqrt((2 * F * d) / m), x, mm: 1000 * x, S: k * x };
}
