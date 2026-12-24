// Hydraulic jump that is held by concrete blocks on a level floor, per meter of width.
//   q  m^2/s;  y1  depth before, y2  depth after the jump, m
// Pure function. F1, Froude number;  ys, depth after a jump without blocks, m;  F, force on the blocks, kN/m;  dE, head lost, m.
export function baffleBlocks({ q, y1, y2 }) {
  if (!([q, y1, y2].every((x) => Number.isFinite(x) && x > 0) && y2 > y1)) throw new RangeError('inputs out of range');
  const V1 = q / y1; const V2 = q / y2; const F1 = V1 / Math.sqrt(9.81 * y1); if (F1 <= 1) throw new RangeError('slow flow'); const M = (y) => 4.905 * y * y + (q * q) / y; const ys = (y1 / 2) * (Math.sqrt(1 + 8 * F1 * F1) - 1); if (y2 >= ys) throw new RangeError('no force is needed'); return { V1, V2, F1, ys, M1: M(y1), M2: M(y2), F: M(y1) - M(y2), dE: y1 + (V1 * V1) / 19.62 - y2 - (V2 * V2) / 19.62 };
}
