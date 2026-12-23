// Drag of a bus from a wind tunnel model with the same drag coefficient. Air 1.2 kg/m^3.
//   A  front area of the bus, m^2;  n  scale 1 to n;  Vm  m/s and Fm  N, in the test;  V  speed of the bus, km/h
// Pure function. Am, m^2;  Cd;  F, N;  P, power against the drag, kW.
export function busDrag({ A, n, Vm, Fm, V }) {
  if (!([A, n, Vm, Fm, V].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const Am = A / (n * n); const Cd = Fm / (0.6 * Vm * Vm * Am); const u = V / 3.6; const F = 0.6 * Cd * A * u * u; return { Am, Cd, u, F, P: (F * u) / 1000 };
}
