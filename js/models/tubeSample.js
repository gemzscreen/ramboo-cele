// Soil from a sampling tube, weighed moist and dry.
//   V  volume, cm^3;  M, Md  moist and dry mass, g;  Gs  specific gravity of the solids
// Pure function. w, water content, %;  e, void ratio;  S, degree of saturation, %.
export function tubeSample({ V, M, Md, Gs }) {
  if (!([V, M, Md, Gs].every((x) => Number.isFinite(x) && x > 0) && M > Md && V > Md / Gs)) throw new RangeError('inputs out of range');
  const w = (100 * (M - Md)) / Md; const Vs = Md / Gs; const e = (V - Vs) / Vs; const S = (100 * (M - Md)) / (V - Vs); if (S > 100) throw new RangeError('more water than voids'); return { w, Vs, e, S };
}
