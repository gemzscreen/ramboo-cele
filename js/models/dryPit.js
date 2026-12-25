// Rectangular pit in sand over clay kept dry by wells, taken as one large round well (free surface).
//   L, B  sides of the pit, H  water above the clay before, h  at the edge of the pit, R  radius of influence, x  distance of a house from the center, m;  K  permeability, m/day
// Pure function. r, radius of the equal circle, m;  Q, flow, L/s;  y, water above the clay below the house, s, its lowering, m.
export function dryPit({ L, B, K, H, h, R, x }) {
  if (!([L, B, K, H, h, R, x].every((x) => Number.isFinite(x) && x > 0) && h < H)) throw new RangeError('inputs out of range');
  const r = Math.sqrt((L * B) / Math.PI); if (!(R > x && x > r)) throw new RangeError('inputs out of range'); const c = (H * H - h * h) / Math.log(R / r); const y = Math.sqrt(H * H - c * Math.log(R / x)); return { r, Q: (Math.PI * K * c) / 86.4, y, s: H - y };
}
