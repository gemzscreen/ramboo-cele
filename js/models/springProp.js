// Simple beam with a uniform load and an elastic prop at midspan that just touches it before the load comes. E = 200 GPa.
//   L  span, m;  w  kN/m;  I  10^6 mm^4;  k  stiffness of the prop, kN/mm
// Pure function. d0, sag with no prop, d, sag with the prop, mm;  R, force in the prop, kN;  M, moment at midspan, kN m (positive when the beam sags).
export function springProp({ L, w, I, k }) {
  if (!([L, w, I, k].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const EI = 200 * I; const d0 = (5000 * w * L ** 4) / (384 * EI); const f = (1000 * L ** 3) / (48 * EI); const R = d0 / (f + 1 / k); return { d0, f, R, d: R / k, M: (w * L * L) / 8 - (R * L) / 4 };
}
