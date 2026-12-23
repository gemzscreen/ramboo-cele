// Two signals on one road. Cars leave the first in its green and drive on at one speed.
//   D  distance, m;  V  speed, km/h;  C  cycle, s;  g  green of both, s;  o  start of the second green after the first, s
// Pure function. T, travel time, s;  late, arrival of the first car after the start of a green at the second signal, s;  band, seconds of the first green whose cars do not stop;  share, percent;  best, offset that lets all through, s.
export function greenWave({ D, V, C, g, o }) {
  if (!([D, V, C, g].every((x) => Number.isFinite(x) && x > 0) && g < C && o >= 0)) throw new RangeError('inputs out of range');
  const T = (3.6 * D) / V; const late = (((T - o) % C) + C) % C; const band = Math.max(0, g - late) + Math.max(0, g - (C - late)); return { T, late, band, share: (100 * band) / g, best: T % C };
}
