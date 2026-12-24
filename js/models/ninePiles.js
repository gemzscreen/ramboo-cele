// Stiff cap on nine piles in a square grid, with a column load away from the middle.
//   P  load, kN;  s  spacing, m;  x, y  place of the load from the middle of the group, m
// Pure function. loads, kN, row by row from (-s, -s);  most, least, kN;  at, index of the most loaded pile.
export function ninePiles({ P, s, x, y }) {
  if (!(Number.isFinite(x) && Number.isFinite(y) && [P, s].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const loads = []; for (const j of [-1, 0, 1]) for (const i of [-1, 0, 1]) loads.push(P / 9 + (P * (x * i + y * j)) / (6 * s)); const most = Math.max(...loads); return { loads, most, least: Math.min(...loads), at: loads.indexOf(most) };
}
