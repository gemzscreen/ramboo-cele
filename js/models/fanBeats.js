// Two equal fans whose sounds beat.
//   r  speed of the first fan, turns a minute;  b  blades;  k  beats a second. The second fan is slower.
// Pure function. f, tone of the first fan, Hz;  S, speed of the second fan, turns a minute.
export function fanBeats({ r, b, k }) {
  if (!([r, b, k].every((x) => Number.isFinite(x) && x > 0) && (60 * k) / b < r)) throw new RangeError('inputs out of range');
  const f = (r * b) / 60; return { f, S: r - (60 * k) / b };
}
