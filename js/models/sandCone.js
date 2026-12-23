// Sand-cone test on a compacted fill.
//   M  sand that ran out, kg;  Mc  part of it in the cone and base plate, kg;  p  density of the sand, kg/L;  W  moist soil from the hole, kg;  w  water content, percent;  dm  largest dry unit weight in the laboratory, kN/m^3
// Pure function. V  hole, L;  dry  dry unit weight, kN/m^3;  RC  percent.
export function sandCone({ M, Mc, p, W, w, dm }) {
  if (!([M, Mc, p, W, w, dm].every((x) => Number.isFinite(x) && x > 0) && M > Mc)) throw new RangeError('inputs out of range');
  const V = (M - Mc) / p; const moist = (9.81 * W) / V; const dry = moist / (1 + w / 100); return { V, moist, dry, RC: (100 * dry) / dm };
}
