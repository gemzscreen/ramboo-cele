// Static force procedure, NSCP 2015 Section 208.5, for n equal storeys with equal floor weights.
//   n  storeys   h  storey height (m)   W  total seismic weight (kN)
//   Ca, Cv  seismic coefficients   R  response factor   I  importance factor
//   ZNv  zone factor times Nv, for the Zone 4 minimum
// Pure function. T = 0.0731 hn^(3/4) (concrete moment frames, Method A); no top force when T <= 0.7 s.
export function staticBaseShear({ n, h, W, Ca, Cv, R, I, ZNv }) {
  if (![h, W, Ca, Cv, R, I, ZNv].every((x) => Number.isFinite(x) && x > 0) || !(Number.isInteger(n) && n >= 1)) throw new RangeError('invalid building input');
  const hn = n * h; const T = 0.0731 * hn ** 0.75;
  const V1 = (Cv * I * W) / (R * T); const Vmax = (2.5 * Ca * I * W) / R;
  const Vmin = Math.max(0.11 * Ca * I * W, (0.8 * ZNv * I * W) / R);
  const V = Math.max(Math.min(V1, Vmax), Vmin);
  const Ft = T <= 0.7 ? 0 : Math.min(0.07 * T * V, 0.25 * V);
  return { hn, T, V1, Vmax, Vmin, V, Ft, roof: Ft + ((V - Ft) * 2) / (n + 1) };
}
