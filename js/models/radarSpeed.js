// Radar beside a road: speed from the change of frequency. Speed of the waves 3 x 10^8 m/s.
//   f  frequency of the radar, GHz;  D  change of frequency, kHz;  a  angle between the beam and the road, degrees
// Pure function. u, part of the speed along the beam, m/s;  V, speed, km/h.
export function radarSpeed({ f, D, a }) {
  if (!([f, D, a].every((x) => Number.isFinite(x)) && f > 0 && D > 0 && a >= 0 && a < 90)) throw new RangeError('inputs out of range');
  const u = (300 * D) / (2 * f); return { u, V: (3.6 * u) / Math.cos((a * Math.PI) / 180) };
}
