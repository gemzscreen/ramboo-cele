// Bell with upright walls, closed on top and open below, lowered into seawater (10.05 kN/m^3) full of air at 101.3 kPa.
//   H  inside height, d  depth of the lower rim, m;  A  plan area, m^2
// Pure function. x, rise of the water inside, m;  p, absolute pressure of the air, kPa;  V, air at 101.3 kPa to add until the water is at the rim, m^3.
export function divingBell({ H, d, A }) {
  if (!([H, d, A].every((x) => Number.isFinite(x) && x > 0) && d >= H)) throw new RangeError('inputs out of range');
  const g = 10.05; const b = 101.3 + g * (d + H); const x = (b - Math.sqrt(b * b - 4 * g * g * d * H)) / (2 * g); return { x, p: 101.3 + g * (d - x), V: (A * H * g * d) / 101.3, full: 101.3 + g * d };
}
