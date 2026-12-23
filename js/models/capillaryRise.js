// Capillary rise of water in a glass tube, least tube for a given rise, and pressure inside a drop.
//   d  inside diameter, mm;  s  surface tension, mN/m;  theta  contact angle, degrees
//   lim  largest rise allowed, mm;  D  diameter of a drop, mm
// Pure function. rise and dmin in mm, p (inside above outside) in Pa. Unit weight of water 9810 N/m^3.
export function capillaryRise({ d, s, theta, lim, D, gw = 9810 }) {
  if (![d, s, theta, lim, D, gw].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  if (!(theta < 90)) throw new RangeError('the water must wet the glass');
  const k = (4 * s * Math.cos((theta * Math.PI) / 180) * 1000) / gw;
  return { rise: k / d, dmin: k / lim, p: (4 * s) / D };
}
