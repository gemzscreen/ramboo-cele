// Diesel fuel for a generator.
//   P  electric power, kW;  t  time, h;  e  efficiency, percent;  q  heat in a litre of fuel, MJ
// Pure function. E, electric energy, H, heat of the fuel, MJ;  V, fuel, L.
export function gensetFuel({ P, t, e, q }) {
  if (!([P, t, e, q].every((x) => Number.isFinite(x) && x > 0) && e < 100)) throw new RangeError('inputs out of range');
  const E = 3.6 * P * t; const H = (100 * E) / e; return { E, H, V: H / q };
}
