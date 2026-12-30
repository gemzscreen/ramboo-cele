// Bent with hinged feet, a beam pinned to the tops of two posts, and two knee braces. Both feet take the same level force.
//   F  side force at the beam, kN;  h  height, c  drop from the beam to the brace on the post, s  its distance along the beam, L  span, m
// Pure function. V, upright reaction, kN;  M, largest moment in a post, kN m;  H, level part of the brace force, B, brace force, kN.
export function kneeBent({ F, h, c, s, L }) {
  if (!([F, h, c, s, L].every((x) => Number.isFinite(x) && x > 0) && c < h && 2 * s < L)) throw new RangeError('inputs out of range');
  const H = (F * h) / (2 * c); return { V: (F * h) / L, M: (F * (h - c)) / 2, H, l: Math.hypot(c, s), B: (H * Math.hypot(c, s)) / s };
}
