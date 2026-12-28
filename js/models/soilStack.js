// Water that falls down a vertical soil stack as a ring on its wall (Wyly and Eaton, NBS Monograph 31; coefficients changed to SI).
//   Q  L/s;  D  inside, mm
// Pure function. v  terminal speed, m/s;  Lt  fall needed to reach it, m;  r  share of the pipe that is water;  film  thickness of the ring, mm;  Qmax  flow at 7/24 full, L/s.
const K = 3 * 0.3048 * ((15.8503 * 25.4) ** 0.4);
export function soilStack({ Q, D }) {
  if (!([Q, D].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const v = K * (Q / D) ** 0.4; const A = (Math.PI * D * D) / 4000; const r = Q / (A * v);
  if (r >= 1) throw new RangeError('inputs out of range');
  return { v, Lt: (0.052 * v * v) / 0.3048, r, film: (D / 2) * (1 - Math.sqrt(1 - r)), Qmax: ((7 / 24) * A * K * D ** -0.4) ** (5 / 3) };
}
