// Distance from the angle that a bar of known length, held square to the line, takes up in the telescope.
//   b  bar, m;  M, S  angle, minutes and seconds
// Pure function. a, angle in minutes;  D, m;  per, change of the distance for an error of one second, mm.
export function subtenseBar({ b, M, S }) {
  if (!([b].every((x) => Number.isFinite(x) && x > 0) && M >= 0 && S >= 0 && M + S > 0)) throw new RangeError('inputs out of range');
  const a = M + S / 60; const q = (a * Math.PI) / 10800; const D = b / 2 / Math.tan(q / 2); return { a, D, per: (1000 * D * D * Math.PI) / (b * 648000) };
}
