// Power of a wind turbine; air 1.2 kg/m^3.
//   D  rotor, m;  v  wind, m/s;  c  power coefficient, %;  n  efficiency of gear and generator, %
// Pure function. Pw, power of the wind through the rotor area, N, power delivered, kW.
export function windTurbine({ D, v, c, n }) {
  if (!([D, v, c, n].every((x) => Number.isFinite(x) && x > 0) && c <= 59.3 && n <= 100)) throw new RangeError('inputs out of range');
  const Pw = (0.6 * Math.PI * D * D * v ** 3) / 4000; return { Pw, N: (Pw * c * n) / 1e4 };
}
