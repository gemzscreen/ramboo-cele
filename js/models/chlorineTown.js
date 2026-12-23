// Town that grows by the same number of people each year: water of the largest day and the powder that disinfects it.
//   P1, P2  two censuses, n  years between them, m  years after the second;  q  liters a person a day;  k  largest day over mean day;  c  chlorine dose, mg/L;  s  chlorine in the powder, percent
// Pure function. P, people;  Q, m^3 a day;  Cl, chlorine, W, powder, kg a day.
export function chlorineTown({ P1, P2, n, m, q, k, c, s }) {
  if (!([P1, P2, n, m, q, k, c, s].every((x) => Number.isFinite(x) && x > 0) && P2 > P1 && s <= 100)) throw new RangeError('inputs out of range');
  const P = P2 + ((P2 - P1) * m) / n; const Q = (P * q * k) / 1000; const Cl = (Q * c) / 1000; return { a: (P2 - P1) / n, P, Q, Cl, W: (100 * Cl) / s };
}
