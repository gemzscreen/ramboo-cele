// Corrections of a distance from an electronic distance meter.
//   S  slope distance shown, m;  k  prism constant to add, mm;  p  correction for the air, mm per km
// Pure function. air, correction for the air, c, both corrections, mm;  Sc, corrected slope distance, m.
export function edmLine({ S, k, p }) {
  if (!([S, k, p].every(Number.isFinite) && S > 0)) throw new RangeError('inputs out of range');
  const air = (S * p) / 1000; const c = k + air; return { air, c, Sc: S + c / 1000 };
}
