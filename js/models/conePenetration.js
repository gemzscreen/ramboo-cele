// Cone penetration test in saturated clay with the water table at the ground. Cone 10 cm^2, sleeve 150 cm^2.
//   Fc, Fs  forces on the cone and the sleeve, N;  z  depth, m;  g  saturated unit weight, kN/m^3;  Nk  cone factor
// Pure function. qc, resistance of the cone, fs, friction, kPa;  Rf, friction ratio, %;  su, undrained strength, so, total, se, effective overburden, kPa;  O, overconsolidation ratio from su/se = 0.22 O^0.8.
export function conePenetration({ Fc, Fs, z, g, Nk }) {
  if (!([Fc, Fs, z, g, Nk].every((x) => Number.isFinite(x) && x > 0) && g > 9.81)) throw new RangeError('inputs out of range');
  const qc = Fc; const fs = Fs / 15; const so = g * z; const se = (g - 9.81) * z; const su = (qc - so) / Nk; if (su <= 0) throw new RangeError('no strength'); return { qc, fs, Rf: (100 * fs) / qc, so, se, su, O: (su / se / 0.22) ** 1.25 };
}
