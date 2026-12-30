// Boards on the crest of a dam, held by steel pipes that are fixed at the crest.
//   y  height of the boards, s  distance of the pipes, m;  M  moment at which a pipe gives way, kN m
// Pure function for one pipe. F, push with the water at the top of the boards, kN;  m, moment at the crest, kN m;  x, water above the top of the boards at which the pipe gives way, m.
export function crestBoards({ y, s, M }) {
  if (!([y, s, M].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const F = (9.81 * s * y * y) / 2; const m = (F * y) / 3; if (m >= M) throw new RangeError('gives way before'); return { F, m, x: (M - m) / ((9.81 * s * y * y) / 2) };
}
