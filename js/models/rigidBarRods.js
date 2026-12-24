// Stiff level bar on a hinge, held by two equal steel rods, with a load at its end. E = 200 GPa.
//   P  kN;  a, b, L  distances of the rods and of the load from the hinge, m;  A  area of a rod, mm^2;  s  length of a rod, m
// Pure function. F1, F2, forces in the near and the far rod, kN;  y, drop of the loaded end, mm;  R, hinge (upward positive), kN.
export function rigidBarRods({ P, a, b, L, A, s }) {
  if (!([P, a, b, L, A, s].every((x) => Number.isFinite(x) && x > 0) && a < b && b <= L)) throw new RangeError('inputs out of range');
  const k = (P * L) / (a * a + b * b); const F1 = k * a; const F2 = k * b; return { F1, F2, y: ((F2 * 1e6 * s) / (200000 * A)) * (L / b), R: P - F1 - F2 };
}
