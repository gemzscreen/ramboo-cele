// Elastic buckling of a pinned steel column braced at midheight against the weak direction only.
//   L  height, m;  Ix, Iy  strong and weak moments of inertia, 10^6 mm^4;  FS  factor of safety
// Pure function (Euler), E = 200 GPa. Loads in kN.
export function bracedColumn({ L, Ix, Iy, FS, E = 200 }) {
  if (![L, Ix, Iy, FS, E].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const euler = (I, Le) => (Math.PI ** 2 * E * I) / (Le * Le);
  const strong = euler(Ix, L); const weak = euler(Iy, L / 2);
  return { strong, weak, safe: Math.min(strong, weak) / FS, governs: strong < weak ? 'strong' : 'weak' };
}
