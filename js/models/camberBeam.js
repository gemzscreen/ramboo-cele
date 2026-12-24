// Simple rectangular beam with a parabolic tendon, at mid-depth at the ends. Concrete weighs 24 kN/m^3.
//   L  m;  b, h  mm;  P  prestress, kN;  e  eccentricity at midspan, mm;  E  GPa
// Pure function. up, rise from the prestress alone, net, camber with the weight of the beam, mm;  w, more load that makes the beam level, kN/m.
export function camberBeam({ L, b, h, P, e, E }) {
  if (!([L, b, h, P, e, E].every((x) => Number.isFinite(x) && x > 0) && e < h / 2)) throw new RangeError('inputs out of range');
  const I = (b * h ** 3) / 12; const EI = (E * I) / 1e6; const wp = (8 * P * e) / (1000 * L * L); const g = (24 * b * h) / 1e6; const k = (5000 * L ** 4) / (384 * EI); return { I, EI, wp, g, up: wp * k, net: (wp - g) * k, w: wp - g };
}
