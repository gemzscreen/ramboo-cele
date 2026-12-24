// Storm flow q = Qp (t/tp) e^(1 - t/tp).
//   Qp  peak, m^3/s;  tp  time of the peak, min
// Pure function. V, whole volume from t = 0 on, m^3;  half, part that passes before the peak, m^3.
export function stormVolume({ Qp, tp }) {
  if (!([Qp, tp].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const s = 60 * Qp * tp; return { V: s * Math.E, half: s * (Math.E - 2) };
}
