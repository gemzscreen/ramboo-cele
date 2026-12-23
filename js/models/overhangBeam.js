// Beam on supports A and B with an overhang past B, uniform load over its whole length and a load at the free end.
//   L  span AB   c  overhang (m)   w  uniform load (kN/m)   P  end load (kN)
// Pure function. MB is the size of the hogging moment at B; Mpos the largest sagging moment between A and B.
export function overhangBeam({ L, c, w, P }) {
  if (![L, c, w, P].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid beam input');
  const total = L + c; const W = w * total;
  const RB = ((W * total) / 2 + P * total) / L; const RA = W + P - RB;
  if (RA <= 0) throw new RangeError('support A would lift');
  const x = RA / w;
  return { W, RA, RB, x, Mpos: (RA * RA) / (2 * w), MB: (w * c * c) / 2 + P * c, VB: RA - w * L };
}
