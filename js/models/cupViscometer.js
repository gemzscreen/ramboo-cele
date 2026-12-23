// Viscometer: a cylinder turning inside a fixed cup, thin gap, friction on the side only.
//   D  cylinder, h  height wetted, t  gap, mm;  n  rev/min;  T  torque, N.m;  G  specific gravity
// Pure function. s, shear stress, Pa;  V, surface speed, m/s;  mu, Pa.s;  nu, 10^-6 m^2/s.
export function cupViscometer({ D, h, t, n, T, G }) {
  if (!([D, h, t, n, T, G].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const s = T / (((Math.PI * D * h) / 1e6) * (D / 2000)); const V = (Math.PI * D * n) / 60000; const mu = (s * t) / 1000 / V; return { s, V, mu, nu: (1000 * mu) / G };
}
