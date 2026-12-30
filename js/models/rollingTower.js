// Mobile scaffold pushed at the level of its platform: least width of the base.
//   G  weight of scaffold and people, kN;  F  level push, N;  H  height at which it acts, m;  n  safety factor against tipping
// Pure function. Mo, tipping moment, kN m;  b, width between the outer wheels, m.
export function rollingTower({ G, F, H, n }) {
  if (!([G, F, H, n].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const Mo = (F * H) / 1000; return { Mo, b: (2 * n * Mo) / G };
}
