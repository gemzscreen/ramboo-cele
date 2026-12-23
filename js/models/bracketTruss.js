// Two-bar steel bracket: a level bar and an inclined tie from a wall, with a load at the joint.
//   P  load, kN;  x  length of the level bar, h  height of the tie at the wall, m;  A1, A2  areas of bar and tie, mm^2
// Pure function, E = 200 GPa. T tension of the tie, C compression of the bar, kN; changes of length and drop in mm.
export function bracketTruss({ P, x, h, A1, A2, E = 200 }) {
  if (![P, x, h, A1, A2, E].every((k) => Number.isFinite(k) && k > 0)) throw new RangeError('inputs must be positive');
  const tie = Math.hypot(x, h); const T = (P * tie) / h; const C = (P * x) / h;
  const e2 = (T * tie * 1000) / (A2 * E); const e1 = (C * x * 1000) / (A1 * E);
  return { tie, T, C, e1, e2, drop: (T * e2 + C * e1) / P };
}
