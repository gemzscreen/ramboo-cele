// Turbine at the end of a long penstock. Only pipe friction is counted.
//   H  gross head, m;  D  diameter, mm;  L  length, m;  f  friction factor;  Q  discharge, m^3/s;  eff  efficiency, percent
// Pure function. V, m/s;  hf, m;  P, output, kW;  Qm, discharge that brings the most power to the turbine, m^3/s.
export function turbinePower({ H, D, L, f, Q, eff }) {
  if (!([H, D, L, f, Q, eff].every((x) => Number.isFinite(x) && x > 0) && eff <= 100)) throw new RangeError('inputs out of range');
  const A = (Math.PI * D * D) / 4e6; const V = Q / A; const hf = (f * L * 1000 * V * V) / (D * 19.62); if (hf >= H) throw new RangeError('friction takes the whole head'); return { A, V, hf, P: (9.81 * Q * (H - hf) * eff) / 100, Qm: Q * Math.sqrt(H / 3 / hf) };
}
