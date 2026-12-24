// Short stiff pile with a free head, pushed sideways in dry sand (Broms): soil pressure 3 Kp g z over the width, pile turns about its toe.
//   D  width, L  depth in the soil, e  height of the push above the ground, m;  g  kN/m^3;  q  degrees
// Pure function. H, ultimate push, kN;  f, depth of the largest moment, m;  M, largest moment, kN m.
export function shortPile({ D, L, e, g, q }) {
  if (!([D, L, e, g, q].every((x) => Number.isFinite(x) && x > 0) && q < 60)) throw new RangeError('inputs out of range');
  const Kp = Math.tan(((45 + q / 2) * Math.PI) / 180) ** 2; const H = (g * D * L ** 3 * Kp) / (2 * (e + L)); const f = Math.sqrt(H / (1.5 * g * D * Kp)); return { Kp, H, f, M: H * (e + (2 * f) / 3) };
}
