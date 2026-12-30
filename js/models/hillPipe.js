// Long pipe between two reservoirs over a hill; friction only, velocity head neglected.
//   H  difference of the water levels, z  hilltop above the upper level, m;  L  whole length, a  length up to the hilltop, km;  D  bore, mm;  f  Darcy factor
// Pure function. v, m/s;  Q, L/s;  hf, head lost up to the hilltop, m;  p, vacuum there, kPa;  zm, highest hilltop for a pressure head of -7 m.
export function hillPipe({ H, z, L, a, D, f }) {
  if (!([H, z, L, a, D, f].every((x) => Number.isFinite(x) && x > 0) && a < L)) throw new RangeError('inputs out of range');
  const d = D / 1000; const v = Math.sqrt((2 * 9.81 * H * d) / (f * 1000 * L)); const hf = (H * a) / L; return { v, Q: (1000 * v * Math.PI * d * d) / 4, hf, p: 9.81 * (z + hf), zm: 7 - hf };
}
