// Electric heater in a water tank; 4.186 kJ/(kg K), 1 L = 1 kg.
//   V  L;  T1, T2  degrees C;  N  power, kW;  n  share of the heat that stays in the water, %
// Pure function. Q, heat for the water, E, electric energy, kWh;  t, time, min.
export function tankHeater({ V, T1, T2, N, n }) {
  if (!([V, T1, T2, N, n].every((x) => Number.isFinite(x) && x > 0) && T2 > T1 && n <= 100)) throw new RangeError('inputs out of range');
  const Q = (4.186 * V * (T2 - T1)) / 3600; const E = (100 * Q) / n; return { Q, E, t: (60 * E) / N };
}
