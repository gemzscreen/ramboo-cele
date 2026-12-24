// Survey drone: ground in a photo, move between photos and time between them.
//   H  height, m;  w  sensor along the flight, f  focal length, mm;  px  pixels along the flight;  p  overlap, %;  V  speed, m/s
// Pure function. G, B, m, t, s (droneShots);  c, ground in one pixel, cm;  n, photos for 1 km of flight;  s, photos that show each point, on average.
import { droneShots } from './droneShots.js';

export function droneMap({ H, w, f, px, p, V }) {
  if (!(px > 0)) throw new RangeError('inputs out of range');
  const o = droneShots({ H, w, f, p, V }); return { ...o, c: (100 * o.G) / px, n: Math.ceil(1000 / o.B - 1e-9) + 1, s: o.G / o.B };
}
