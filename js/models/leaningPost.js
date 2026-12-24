// Stiff post on a hinge, held at its top by a level spring, for any load, also when it topples.
//   h  height, m;  k  spring, kN/m;  P  load on top, kN;  d0  lean of the top at the start, mm
// Pure function. Pc, load that topples it, kN;  down, true when it topples;  lean, whole lean of the top, mm;  Fs, force in the spring, kN (both zero when it topples).
export function leaningPost({ h, k, P, d0 }) {
  if (!([h, k, P, d0].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const Pc = k * h; const down = P >= Pc; const lean = down ? 0 : (Pc * d0) / (Pc - P); return { Pc, down, lean, Fs: down ? 0 : (k * (lean - d0)) / 1000 };
}
