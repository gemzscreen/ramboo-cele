// Cylindrical water tank for a town: storage for the daily swings plus a fire reserve.
//   pop  people;  use  average use, L/person/day;  Qf  fire flow, L/s;  tf  duration of the fire, h;  h  depth of water, m
// Maximum day = 1.3 x average; storage for the swings = 20% of the maximum day. Pure function. Volumes in m^3, D in m.
export function storageTank({ pop, use, Qf, tf, h }) {
  if (!([pop, use, Qf, tf, h].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const avg = (pop * use) / 1000; const swing = 0.2 * 1.3 * avg; const fire = 3.6 * Qf * tf; const total = swing + fire;
  return { avg, swing, fire, total, D: Math.sqrt((4 * total) / (Math.PI * h)) };
}
