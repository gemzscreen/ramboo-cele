// Smooth upright wall with a level sand backfill: drained, with the drain closed and water to the surface, and with water part way up. Rankine.
//   H  height, m;  y, ys  unit weight drained and saturated, kN/m^3;  q  friction angle, degrees;  z  depth of the water, m
// Pure function. Ka;  P1, P2, P3, thrust drained, flooded and with water at depth z, kN/m.
export function floodedWall({ H, y, ys, q, z }) {
  if (!([H, y, ys, q].every((x) => Number.isFinite(x) && x > 0) && q < 50 && z >= 0 && z <= H && ys >= y)) throw new RangeError('inputs out of range');
  const Ka = Math.tan(((45 - q / 2) * Math.PI) / 180) ** 2; const yb = ys - 9.81; const h = H - z; const upper = (Ka * y * z * z) / 2; const block = Ka * y * z * h; const sub = (Ka * yb * h * h) / 2; const water = (9.81 * h * h) / 2; return { Ka, yb, h, P1: (Ka * y * H * H) / 2, soil: (Ka * yb * H * H) / 2, full: (9.81 * H * H) / 2, P2: (Ka * yb * H * H + 9.81 * H * H) / 2, upper, block, sub, water, P3: upper + block + sub + water };
}
