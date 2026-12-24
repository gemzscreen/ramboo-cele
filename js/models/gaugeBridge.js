// Wheatstone bridge with one strain gauge, small strains.
//   Vs  supply, V;  k  gauge factor;  s  stress, MPa;  E  GPa
// Pure function. e, strain, 10^-6;  V, output, mV.
export function gaugeBridge({ Vs, k, s, E }) {
  if (!([Vs, k, s, E].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const e = (1000 * s) / E; return { e, V: (Vs * k * e) / 4000 };
}
