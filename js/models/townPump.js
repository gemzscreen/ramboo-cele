// Pump and pipe for the water of a town.
//   N  people;  q  use, liters a day for each;  p  part of the produced water that is lost, %;  h  hours of pumping a day;  v  allowed speed, m/s
// Pure function. Q, water produced, m^3 a day;  s, flow of the pump, L/s;  D, least diameter, mm.
export function townPump({ N, q, p, h, v }) {
  if (!([N, q, h, v].every((x) => Number.isFinite(x) && x > 0) && p >= 0 && p < 100 && h <= 24)) throw new RangeError('inputs out of range');
  const Q = (N * q) / 1000 / (1 - p / 100); const s = (1000 * Q) / (3600 * h); return { Q, s, D: 1000 * Math.sqrt((4 * s) / 1000 / (Math.PI * v)) };
}
