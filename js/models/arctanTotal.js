// Total of a rate that falls as q0/(1 + (t/c)^2), from t = 0 to T.
//   q0  rate at the start, L per hour;  c  time at which the rate is half, T  end, hours
// Pure function. u = T/c;  V, total, L;  Vm, total if it never stops, L.
export function arctanTotal({ q0, c, T }) {
  if (!([q0, c, T].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const u = T / c; return { u, V: q0 * c * Math.atan(u), Vm: (q0 * c * Math.PI) / 2 };
}
