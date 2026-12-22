// Factored axial loads on a column, NSCP 2015 Section 203.3.1 (strength design).
//   D, L, Lr  dead, floor live and roof live load, compression (kN)
//   E  earthquake effect, either direction (kN)
// Pure function; f1 = 0.5 on the floor live load in the combinations that carry it. Compression positive.
export function columnCombos({ D, L, Lr, E }) {
  if (![D, L, Lr, E].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('loads must be positive');
  const f1 = 0.5;
  const c1 = 1.4 * D; const c2 = 1.2 * D + 1.6 * L + 0.5 * Lr; const c3 = 1.2 * D + 1.6 * Lr + f1 * L;
  const c5 = 1.2 * D + E + f1 * L; const c7 = 0.9 * D - E;
  return { c1, c2, c3, c5, c7, gravity: Math.max(c1, c2, c3), quake: c5, uplift: -c7 };
}
