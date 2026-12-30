// Hours of use in a year at which a motor with a better efficiency pays.
//   P  power at the shaft, kW;  a, b  efficiencies of the plain and the better motor, percent;  X  extra price, thousand pesos;  c  pesos for a kilowatt-hour;  n  years;  i  interest, percent a year
// Pure function. s, power saved, kW;  A, yearly cost of the extra price, thousand pesos;  h, hours a year.
export function motorHours({ P, a, b, X, c, n, i }) {
  if (!([P, a, b, X, c, n, i].every((x) => Number.isFinite(x) && x > 0) && a < b && b <= 100)) throw new RangeError('inputs out of range');
  const s = P * (100 / a - 100 / b); const j = i / 100; const A = (X * j) / (1 - (1 + j) ** -n); return { s, A, h: (1000 * A) / (s * c) };
}
