// Basin that empties through a trap into a pipe that drops, with or without a vent.
//   t  s after the plug is pulled;  h  drop of the pipe after the trap, mm;  vent  1 or 0;  H  depth of the seal, mm
//   Basin 0.08 m² with 150 mm of water, its outlet 250 mm above the weir of the trap, pipe 32 mm, discharge coefficient 0.5. Without a vent the full pipe pulls with its whole drop; the pull on the seal comes in the 1.5 s after the basin is empty.
// Pure function. y  water in the basin, mm;  Q  L/s;  te  time to empty, s;  pull  suction at the trap, mm;  left  seal at the end, seal  seal now, mm.
export function basinSiphon({ t, h, vent, H }) {
  if (!([t, h, vent, H].every((x) => Number.isFinite(x) && x >= 0) && H > 0)) throw new RangeError('inputs out of range');
  const pull = vent ? 0 : h; const a = (Math.PI * 0.032 ** 2) / 4; const h0 = 0.25 + pull / 1000; const k = (0.5 * a * Math.sqrt(19.62)) / 0.08 / 2; const te = (Math.sqrt(0.15 + h0) - Math.sqrt(h0)) / k;
  const y = t >= te ? 0 : (Math.sqrt(0.15 + h0) - k * t) ** 2 - h0; const left = pull >= H ? 0 : H - pull / 2; const part = Math.min(1, Math.max(0, (t - te) / 1.5));
  return { y: 1000 * y, Q: t >= te ? 0 : 500 * a * Math.sqrt(19.62 * (y + h0)), te, pull, left, part, seal: H - part * (H - left) };
}
