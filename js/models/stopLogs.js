// Stop logs in slots with fresh water on one side.
//   b  width of the opening, H  depth of the water, m;  c  height of a log, mm;  f  friction factor;  G  weight of all logs, kN
// Pure function. F, force on the lowest log, A, on all logs, P, pull that lifts them together, kN;  M, moment in the lowest log, kN m.
export function stopLogs({ b, H, c, f, G }) {
  if (!([b, H, c, f, G].every((x) => Number.isFinite(x) && x > 0) && c < 1000 * H)) throw new RangeError('inputs out of range');
  const F = (9.81 * (H - c / 2000) * c * b) / 1000; const A = (9.81 * b * H * H) / 2; return { F, A, M: (F * b) / 8, P: f * A + G };
}
