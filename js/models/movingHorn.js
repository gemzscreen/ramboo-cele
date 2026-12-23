// Horn of a moving vehicle in still air, speed of sound 343 m/s.
//   v  speed, km/h;  f  frequency of the horn, Hz
// Pure function. u, m/s;  fa, fb, frequency heard ahead and behind, Hz;  la, lb, wave lengths ahead and behind, m;  drop, fall of the pitch when it passes, percent.
export function movingHorn({ v, f }) {
  if (!([f].every((x) => Number.isFinite(x) && x > 0) && v >= 0 && v < 1200)) throw new RangeError('inputs out of range');
  const u = v / 3.6; const fa = (f * 343) / (343 - u); const fb = (f * 343) / (343 + u); return { u, fa, fb, la: (343 - u) / f, lb: (343 + u) / f, drop: 100 * (1 - fb / fa) };
}
