// Simple beam with live load that can stand anywhere: a uniform load of any length and one concentrated load.
//   L  span, m;  a  from the left support to the section C, m;  w  kN/m;  P  kN
// Pure function. peak, highest ordinate of the influence line for the moment at C, m;  V, largest positive shear and M, largest moment at C (kN, kN.m).
export function influenceAtSection({ L, a, w, P }) {
  if (!([L, a, w, P].every((x) => Number.isFinite(x) && x > 0) && a < L)) throw new RangeError('inputs out of range');
  const right = (L - a) / L; const peak = (a * (L - a)) / L; const areaV = (right * (L - a)) / 2; const areaM = (peak * L) / 2; return { right, peak, areaV, areaM, V: w * areaV + P * right, M: w * areaM + P * peak };
}
