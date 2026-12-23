// Soil grains settling in water, Stokes' law. Unit weight of water 9.81 kN/m^3.
//   mu  viscosity, 10^-3 Pa.s;  Gs;  L  depth of fall, mm;  t  time, minutes;  d2  another diameter, 10^-3 mm
// Pure function. d, largest grain still above the depth L at time t, 10^-3 mm;  v1, its speed, mm/s;  t2, time for the grains d2 to clear L, minutes;  Re, Reynolds number of the grain d.
export function stokesSettling({ mu, Gs, L, t, d2 }) {
  if (!([mu, Gs, L, t, d2].every((x) => Number.isFinite(x) && x > 0) && Gs > 1)) throw new RangeError('inputs out of range');
  const v1 = L / (60 * t); const k = (9810 * (Gs - 1)) / (18 * mu * 1e-3); const d = 1e6 * Math.sqrt(v1 / 1000 / k); return { v1, k, d, t2: L / 1000 / (k * (d2 * 1e-6) ** 2) / 60, Re: (1000 * (v1 / 1000) * d * 1e-6) / (mu * 1e-3) };
}
