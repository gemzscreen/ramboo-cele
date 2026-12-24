// Heavy wall with a smooth upright back that holds dry level sand in an earthquake (Mononobe and Okabe, no vertical shaking).
//   H  height, B  thickness, m;  g  sand, gc  wall, kN/m^3;  f  friction angle, degrees;  kh  level shaking as a part of gravity;  m  friction factor below the wall
// Pure function. Ka, Ke, coefficients;  Pa, usual push, Pe, push in the earthquake, W, wall, I, force of the shaking on the wall, kN per m;  z, height of the push, m;  a, slope of the sliding plane, degrees;  F, safety against sliding, T, against overturning about the toe.
import { quakeWall } from './quakeWall.js';

export function shakenWall({ H, B, g, gc, f, kh, m }) {
  if (!([H, B, g, gc, f, m].every((x) => Number.isFinite(x) && x > 0) && kh >= 0 && f < 60 && kh < Math.tan((f * Math.PI) / 180))) throw new RangeError('inputs out of range');
  const p = (f * Math.PI) / 180; const s = Math.atan(kh); const e = Math.sqrt((Math.sin(p) * Math.sin(p - s)) / Math.cos(s)); const Ke = (Math.cos(p - s) / (Math.cos(s) * (1 + e))) ** 2;
  const Ka = Math.tan(Math.PI / 4 - p / 2) ** 2; const q = Ke > Ka * (1 + 1e-9) ? quakeWall({ H, g, q: f, Ke }) : { Pa: (Ka * g * H * H) / 2, Pe: (Ka * g * H * H) / 2, z: H / 3 };
  const push = (a) => (Math.tan(a - p) + kh) / Math.tan(a); let lo = 0.001; let hi = Math.PI / 2 - 0.001; for (let i = 0; i < 80; i++) { const c = (hi - lo) / 3; if (push(lo + c) < push(hi - c)) lo += c; else hi -= c; }
  const W = gc * B * H; const I = kh * W; return { Ka, Ke, Pa: q.Pa, Pe: q.Pe, z: q.z, W, I, a: (lo * 180) / Math.PI, F: (m * W) / (q.Pe + I), T: (W * B) / 2 / (q.Pe * q.z + (I * H) / 2) };
}
