// Septic tank that fills with sludge and scum between two emptyings.
//   yr  years;  n  persons;  V  liquid volume, m³;  q  waste water of a person, L a day;  each person adds 40 L of sludge and scum a year
// Pure function. S  sludge and scum, m³ (at most V);  clear  m³;  hours  stay of the water in the clear part;  half  years until half of the tank is taken;  day  waste water, m³ a day.
export function septicYears({ yr, n, V, q }) {
  if (!([yr, n, V, q].every((x) => Number.isFinite(x) && x >= 0) && n > 0 && V > 0 && q > 0)) throw new RangeError('inputs out of range');
  const S = Math.min(V, 0.04 * n * yr); const day = (n * q) / 1000; return { S, clear: V - S, hours: (24 * (V - S)) / day, half: V / (0.08 * n), day };
}
