// Active pressure on a smooth vertical wall, level dry sand backfill, uniform surcharge.
//   H  height (m)   gamma  unit weight (kN/m3)   phi  friction angle (deg)   q  surcharge (kPa)
// Pure function, per metre of wall.
export function rankineWall({ H, gamma, phi, q }) {
  if (![H, gamma, phi].every((x) => Number.isFinite(x) && x > 0) || phi >= 90 || !(q >= 0)) throw new RangeError('invalid wall input');
  const s = Math.sin((phi * Math.PI) / 180);
  const Ka = (1 - s) / (1 + s);
  const pq = Ka * q; const ps = Ka * gamma * H;
  const Pq = pq * H; const Ps = 0.5 * ps * H; const P = Pq + Ps;
  return { Ka, Kp: 1 / Ka, K0: 1 - s, pq, ps, base: pq + ps, Pq, Ps, P, moment: Pq * (H / 2) + Ps * (H / 3), y: (Pq * (H / 2) + Ps * (H / 3)) / P };
}
