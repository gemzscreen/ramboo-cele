// Sand around a pipe in a trench, loose volume to order.
//   L  trench, B  width, u  sand under the pipe, o  over it, m;  D  pipe, mm;  s  extra for compaction, %
// Pure function. A, sand in the section, m^2;  V, compacted, Vl, loose sand, m^3.
export function pipeBedding({ L, B, u, o, D, s }) {
  if (!([L, B, u, o, D].every((x) => Number.isFinite(x) && x > 0) && s >= 0 && D / 1000 < B)) throw new RangeError('inputs out of range');
  const d = D / 1000; const A = B * (u + d + o) - (Math.PI * d * d) / 4; return { A, V: A * L, Vl: A * L * (1 + s / 100) };
}
