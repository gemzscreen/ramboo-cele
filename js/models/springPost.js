// Stiff post on a hinge, held at its top by a level spring. The post leans a little when the spring is free.
//   h  height, m;  k  spring, kN/m;  P  load on top, kN;  d0  lean of the top at the start, mm
// Pure function. Pc, load that topples it, kN;  d, further movement of the top, mm;  Fs, force in the spring, kN.
export function springPost({ h, k, P, d0 }) {
  if (!([h, k, P, d0].every((x) => Number.isFinite(x) && x > 0) && P < k * h)) throw new RangeError('inputs out of range');
  const Pc = k * h; const d = (P * d0) / (Pc - P); return { Pc, d, Fs: (k * d) / 1000 };
}
