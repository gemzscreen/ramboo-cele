// Wooden post held at its foot by a hinge on the bed of a river. It leans in shallow water and stands upright once the water is deep enough.
//   L  length, h  depth of the water, m;  s  specific gravity;  A  cross section, cm^2;  water at 9.81 kN/m^3
// Pure function. hs, depth at which it stands up, wet, length under water, m;  q, angle with the level, degrees;  T, pull of the hinge, N;  up, sunk, states.
export function riverPost({ L, h, s, A }) {
  if (!([L, h, s, A].every((x) => Number.isFinite(x) && x > 0) && s < 1)) throw new RangeError('inputs out of range');
  const hs = L * Math.sqrt(s); const up = h >= hs; const wet = Math.min(L, up ? h : hs); const q = up ? 90 : (Math.asin(h / hs) * 180) / Math.PI; return { hs, up, sunk: h >= L, wet, q, T: 0.981 * A * (wet - s * L), tip: up ? L - h : L * Math.sin((q * Math.PI) / 180) - h };
}
