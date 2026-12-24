// Pinned frame of one bay with one steel brace; only the brace changes its length. E = 200 GPa.
//   H  side force at the top, kN;  b  bay, h  height, m;  A  brace, mm^2
// Pure function. s, length of the brace, m;  F, brace force, C, force in the far column, kN;  e, stretch, y, sideways movement, mm.
export function bracedDrift({ H, b, h, A }) {
  if (!([H, b, h, A].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const s = Math.hypot(b, h); const F = (H * s) / b; const e = (5 * F * s) / A; return { s, F, C: (H * h) / b, e, y: (e * s) / b };
}
