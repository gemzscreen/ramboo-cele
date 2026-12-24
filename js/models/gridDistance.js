// Distance on the map grid from a distance measured on high ground.
//   D  level distance on the ground, m;  h  height above the ellipsoid, m;  k  scale factor of the grid
// Pure function. e, elevation factor;  G, grid distance, m;  c, ground minus grid, m.  Radius of the earth 6 371 000 m.
export function gridDistance({ D, h, k }) {
  if (!([D, h, k].every((x) => Number.isFinite(x) && x > 0) && k < 1.01 && k > 0.99)) throw new RangeError('inputs out of range');
  const e = 6371000 / (6371000 + h); const G = D * e * k; return { e, G, c: D - G };
}
