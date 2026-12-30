// Pinned bay with two crossing rods; a rod takes tension only. Rod steel Fu = 400 MPa, E = 200 GPa.
//   V  factored side force, W  the same without load factors, kN;  L  width, h  height, m;  d  rod in place, mm
// Pure function. T, pull in the rod, kN;  dm, least rod by 0.75(0.75 Fu) A, mm;  s, side movement of the top from the stretch of the rod under W, mm;  l, rod length, m.
export function rodBay({ V, W, L, h, d }) {
  if (!([V, W, L, h, d].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const l = Math.hypot(L, h); const T = (V * l) / L; const A = (Math.PI * d * d) / 4; return { l, T, A, An: (1000 * T) / 225, dm: Math.sqrt((4000 * T) / (225 * Math.PI)), e: (W * l * l * 5) / (L * A), s: (W * l ** 3 * 5) / (L * L * A) };
}
