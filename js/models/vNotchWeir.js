// Flow over a sharp V-notch weir: Q = (8/15) Cd sqrt(2g) tan(th/2) H^2.5.
//   H  head above the point of the notch, m;  th  angle of the notch, degrees;  Cd  discharge coefficient
// Pure function. Q in L/s;  top, width of the water in the notch, m;  A, area, m^2;  V, mean velocity through that area, m/s.
export function vNotchWeir({ H, th, Cd }) {
  if (!([H, th, Cd].every((x) => Number.isFinite(x) && x > 0) && th < 180)) throw new RangeError('inputs out of range');
  const t = Math.tan((th * Math.PI) / 360); const Q = (8000 / 15) * Cd * Math.sqrt(19.62) * t * H ** 2.5; const top = 2 * H * t; const A = (top * H) / 2;
  return { Q, top, A, V: Q / 1000 / A, flow: (h) => (8000 / 15) * Cd * Math.sqrt(19.62) * t * h ** 2.5 };
}
