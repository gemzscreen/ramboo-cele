// Model of an oil pipe tested with water (1.0 x 10^-6 m^2/s) at the same Reynolds number.
//   D1  oil pipe, mm;  V1  m/s;  n1  viscosity of the oil, 10^-6 m^2/s;  s  specific gravity of the oil;  D2  model, mm;  dp  pressure drop of the model over a length to scale, kPa
// Pure function. Re;  V2  m/s;  Q2  L/s;  dp1  pressure drop of the oil pipe, kPa.
export function reynoldsPipe({ D1, V1, n1, s, D2, dp }) {
  if (!([D1, V1, n1, s, D2, dp].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const V2 = (V1 * D1) / (D2 * n1); return { Re: (V1 * D1 * 1000) / n1, V2, Q2: (Math.PI * D2 * D2 * V2) / 4000, dp1: (dp * s * V1 * V1) / (V2 * V2) };
}
