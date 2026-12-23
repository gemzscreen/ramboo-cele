// Pressure wave in a pipe after a valve shuts at once, no friction: state of the pipe while the wave runs up and down.
//   a  wave speed, m/s;  V  first velocity, m/s;  L  m;  s  lengths of the pipe the wave has run, 0 to 4
// Pure function. p, rise, kPa;  T, time for one length, s;  t, s;  front, distance of the front from the valve as a share of the length;
// valve and tank: pressure (in rises) and velocity (in V, toward the valve) on each side of the front;  atValve, pressure change at the valve, kPa.
export function hammerCycle({ a, V, L, s }) {
  if (!([a, V, L].every((x) => Number.isFinite(x) && x > 0) && s >= 0 && s <= 4)) throw new RangeError('inputs out of range');
  const leg = Math.min(3, Math.floor(s)); const z = s - leg; const states = [{ p: 0, v: 1 }, { p: 1, v: 0 }, { p: 0, v: -1 }, { p: -1, v: 0 }, { p: 0, v: 1 }]; const up = leg % 2 === 0; const front = up ? z : 1 - z; const p = a * V;
  return { p, T: L / a, t: (s * L) / a, leg, up, front, valve: states[up ? leg + 1 : leg], tank: states[up ? leg : leg + 1], atValve: p * states[up ? leg + 1 : leg].p };
}
