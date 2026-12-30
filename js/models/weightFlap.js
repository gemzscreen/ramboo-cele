// Flat gate that slopes over the water, hinged at its upper edge, held shut by its weight.
//   L  length along the slope, b  width, m;  t  slope, degrees;  y  water depth above the lower edge, m;  G  weight of the gate, kN
// Pure function. F, push of the water, kN;  a, its arm about the hinge, m;  W, least weight, kN;  S, force on the seat at the lower edge, at a right angle to the gate, kN.
export function weightFlap({ L, b, t, y, G }) {
  if (!([L, b, t, y, G].every((x) => Number.isFinite(x) && x > 0) && t < 90 && y <= L * Math.sin((t * Math.PI) / 180) * (1 + 1e-12))) throw new RangeError('inputs out of range');
  const s = Math.sin((t * Math.PI) / 180); const c = Math.cos((t * Math.PI) / 180); const F = (9.81 * b * y * y) / (2 * s); const a = L - y / (3 * s); const M = F * a; const W = (2 * M) / (L * c); return { F, a, M, W, S: ((G * L * c) / 2 - M) / L };
}
