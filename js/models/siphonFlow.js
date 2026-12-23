// Siphon that empties a reservoir into the open air.
//   d  bore, mm;  h1  summit above the water, m;  h2  outlet below the water, m;  k1, k2  head loss up to the summit and over the whole pipe, in velocity heads
// Pure function. v, m/s;  Q, L/s;  vac, how far the pressure at the summit is below the air pressure, kPa.
export function siphonFlow({ d, h1, h2, k1, k2 }) {
  if (!([d, h1, h2, k1, k2].every((x) => Number.isFinite(x) && x > 0) && k2 > k1)) throw new RangeError('inputs out of range');
  const head = h2 / (1 + k2); const v = Math.sqrt(2 * 9.81 * head); const Q = (v * Math.PI * d * d) / 4000; const vac = 9.81 * (h1 + (1 + k1) * head); if (vac > 101) throw new RangeError('the water would boil at the summit'); return { head, v, Q, vac };
}
