// Steel post: free to sway about its strong axis (fixed base, free top), held at base and top about its weak axis. E = 200 GPa.
//   Ix, Iy  10^6 mm^4;  L  m
// Pure function. Px, Py, buckling loads about the strong and the weak axis, kN;  s, largest distance of weak-axis braces for the same load, m.
export function bracedWeakAxis({ Ix, Iy, L }) {
  if (!([Ix, Iy, L].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const c = 200 * Math.PI ** 2; return { Px: (c * Ix) / (4 * L * L), Py: (c * Iy) / (L * L), s: 2 * L * Math.sqrt(Iy / Ix) };
}
