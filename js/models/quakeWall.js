// Push of dry level sand on a smooth upright wall, at rest from shaking and in an earthquake (K_AE given); the added part acts at 0.6H.
//   H  m;  g  kN/m^3;  q  friction angle, degrees;  Ke  coefficient in the earthquake
// Pure function. Ka;  Pa, usual push, Pe, push in the earthquake, dP, added part, kN per m;  z, height of the whole push above the base, m.
export function quakeWall({ H, g, q, Ke }) {
  if (!([H, g, q, Ke].every((x) => Number.isFinite(x) && x > 0) && q < 60 && Ke > Math.tan(((45 - q / 2) * Math.PI) / 180) ** 2)) throw new RangeError('inputs out of range');
  const Ka = Math.tan(((45 - q / 2) * Math.PI) / 180) ** 2; const Pa = (Ka * g * H * H) / 2; const Pe = (Ke * g * H * H) / 2; const dP = Pe - Pa; return { Ka, Pa, Pe, dP, z: ((Pa * H) / 3 + 0.6 * H * dP) / Pe };
}
