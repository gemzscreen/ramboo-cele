// Precast prestressed plank with a topping of the same concrete, unshored. Compression positive; 24 kN/m^3.
//   P  prestress after losses, kN;  e  below the center of the plank, b  width, h  plank, t  topping, mm;  L  span, m
// Pure function. M1, moment of the plank, M2, of the topping, kN m;  s1, bottom stress of the plank alone, s2, with the topping, MPa;  S, section modulus with the topping, mm^3;  q, live load for zero bottom stress, kPa.
export function toppedPlank({ P, e, b, h, t, L }) {
  if (!([P, e, b, h, t, L].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const M1 = (24 * b * h * L * L) / 8e6; const M2 = (24 * b * t * L * L) / 8e6; const Z = (b * h * h) / 6; const S = (b * (h + t) ** 2) / 6; const p = (1000 * P) / (b * h) + (1000 * P * e) / Z; const s1 = p - (1e6 * M1) / Z; const s2 = s1 - (1e6 * M2) / Z; const Ml = (s2 * S) / 1e6; return { M1, M2, Z, S, p, s1, s2, Ml, q: (8000 * Ml) / (b * L * L) };
}
