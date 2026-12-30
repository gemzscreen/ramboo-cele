// Floor on parallel compact steel beams, Fy = 345 MPa, braced by the slab, simple spans.
//   L  span, m;  Z  plastic modulus, 10^3 mm^3;  I  moment of inertia, 10^6 mm^4;  D, W  dead and live load, kPa
// Pure function. M, design moment, kN m;  s, widest spacing by strength, k, by a live-load deflection of L/360, m.
export function beamSpacing({ L, Z, I, D, W }) {
  if (!([L, Z, I, D, W].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const M = (0.9 * 345 * Z) / 1000; const q = 1.2 * D + 1.6 * W; return { M, q, s: (8 * M) / (q * L * L), k: (384 * 200 * I) / (5 * 360 * W * L ** 3) };
}
