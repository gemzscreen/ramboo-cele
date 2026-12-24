// Simple beam with a uniform load and an elastic prop at midspan that starts to work only when the beam has sagged by a gap. E = 200 GPa.
//   L  span, m;  w  kN/m;  I  10^6 mm^4;  k  stiffness of the prop, kN/mm;  g  gap, mm
// Pure function. d0, sag with no prop, d, sag at midspan, mm;  R, force in the prop, kN;  M, moment at midspan, Mp, largest sagging moment, kN m;  sag(x), mm, and mom(x), kN m, at x m.
export function propGap({ L, w, I, k, g }) {
  if (!([L, w, I, k, g].every((x) => Number.isFinite(x) && x >= 0) && L > 0 && w > 0 && I > 0 && k > 0)) throw new RangeError('inputs out of range');
  const EI = 200 * I; const d0 = (5000 * w * L ** 4) / (384 * EI); const f = (1000 * L ** 3) / (48 * EI); const R = Math.max(0, d0 - g) / (f + 1 / k); const xp = (L - R / w) / 2;
  const mom = (x) => (w * x * (L - x)) / 2 - (R * Math.min(x, L - x)) / 2;
  const sag = (x) => { const z = Math.min(x, L - x); return (1000 * w * x * (L ** 3 - 2 * L * x * x + x ** 3)) / (24 * EI) - (1000 * R * z * (3 * L * L - 4 * z * z)) / (48 * EI); };
  return { d0, R, d: d0 - R * f, M: mom(L / 2), Mp: (w * xp * xp) / 2, xp, sag, mom };
}
