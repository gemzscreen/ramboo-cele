// Raft of closed bamboo poles in fresh water.
//   L  length, m;  D  outside diameter, mm;  w  mass of bamboo, kg/m;  n  poles;  m  load, kg
// Pure function. a, water pushed away by 1 m of pole, kg;  c, load of one pole just under water, kg;  s, part of the poles under water, %;  x, load that can still be added, kg.
export function bambooRaft({ L, D, w, n, m }) {
  if (!([L, D, w, n, m].every((x) => Number.isFinite(x) && x > 0) && 1000 * Math.PI * (D / 1000) ** 2 > 4 * w)) throw new RangeError('inputs out of range');
  const a = (1000 * Math.PI * (D / 1000) ** 2) / 4; const c = (a - w) * L; return { a, c, s: (100 * (m + n * w * L)) / (n * L * a), x: n * c - m };
}
