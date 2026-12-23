// Shrinkage limit test: a wet pat of soil fills a dish and is dried.
//   M1, M2  mass wet and dry, g;  V1, V2  volume wet and dry, cm^3
// Pure function. w1, water content of the wet pat, percent;  SL, shrinkage limit, percent;  SR, shrinkage ratio;  G, specific gravity of the solids.
export function dryingPat({ M1, M2, V1, V2 }) {
  if (!([M1, M2, V1, V2].every((x) => Number.isFinite(x) && x > 0) && M1 > M2 && V1 > V2 && M1 - M2 > V1 - V2)) throw new RangeError('inputs out of range');
  const w1 = (100 * (M1 - M2)) / M2; const SL = w1 - (100 * (V1 - V2)) / M2; const SR = M2 / V2; const Vs = V1 - (M1 - M2); if (!(Vs > 0)) throw new RangeError('no solids'); return { w1, SL, SR, Vs, G: M2 / Vs };
}
