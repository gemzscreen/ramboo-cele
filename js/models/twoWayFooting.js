// Footing with moments in both directions: effective area (Meyerhof) and safety.
//   B  width, L  length, m;  Q  kN;  Mb  moment across the width, Ml  along the length, kN m;  qu  ultimate pressure on the effective area, kPa
// Pure function. eb, el, m;  B1, L1, effective sides, m;  A, effective area, m^2;  F, safety.
export function twoWayFooting({ B, L, Q, Mb, Ml, qu }) {
  if (!([B, L, Q, Mb, Ml, qu].every((x) => Number.isFinite(x) && x > 0) && (2 * Mb) / Q < B && (2 * Ml) / Q < L)) throw new RangeError('inputs out of range');
  const eb = Mb / Q; const el = Ml / Q; const B1 = B - 2 * eb; const L1 = L - 2 * el; const A = B1 * L1; return { eb, el, B1, L1, A, F: (qu * A) / Q };
}
