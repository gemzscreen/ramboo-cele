// Heat of a thick pour: warmest fresh concrete that keeps the core below a limit.
//   C  cement, kg/m^3;  H  heat of the cement, kJ/kg;  c  specific heat of concrete, kJ/(kg K);  m  concrete, kg/m^3;  Tm  limit, degrees C
// Pure function. dT, rise with no heat lost, Tp, highest placing temperature, degrees C.
export function hotCore({ C, H, c, m, Tm }) {
  if (!([C, H, c, m, Tm].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const dT = (C * H) / (m * c); if (dT >= Tm) throw new RangeError('too hot at any placing temperature'); return { dT, Tp: Tm - dT };
}
