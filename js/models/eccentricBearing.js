// Rectangular footing on sand with a vertical load and a moment that tips it across its width. Effective-width method, Nq = 18.4, Ngamma = 15.7, no shape or depth factors.
//   B, L  width and length, m;  P  load at the base, kN;  M  moment, kN.m;  D  depth, m;  y  unit weight, kN/m^3
// Pure function. e and Be, eccentricity and effective width, m;  qu, ultimate bearing capacity, kPa;  FS, factor of safety of the load.
export function eccentricBearing({ B, L, P, M, D, y }) {
  if (!([B, L, P, M, D, y].every((x) => Number.isFinite(x) && x > 0) && M / P < B / 2 && L >= B - (2 * M) / P)) throw new RangeError('inputs out of range');
  const e = M / P; const Be = B - 2 * e; const qu = y * D * 18.4 + 0.5 * y * Be * 15.7; return { e, Be, qu, FS: (qu * Be * L) / P };
}
