// Clay liner under a landfill, with free drainage below it.
//   t  thickness, h  water on it, m;  k  10^-9 m/s;  ne  porosity through which the water moves;  Qm  allowed leak, m^3 per hectare and day
// Pure function. Q, leak, m^3 per hectare and day;  T, time to pass the liner, years of 365 days;  tm, least thickness for Qm, m.
export function clayLiner({ t, h, k, ne, Qm }) {
  if (!([t, h, k, ne, Qm].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const k1 = 0.864 * k; if (Qm <= k1) throw new RangeError('no thickness is enough'); const i = (h + t) / t; return { i, k1, Q: k1 * i, T: (ne * t) / (k * 1e-9 * i * 31536000), tm: (k1 * h) / (Qm - k1) };
}
