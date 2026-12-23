// Oil in slow, laminar flow in a level pipe.
//   D  diameter, mm;  Q  flow, L/s;  nu  kinematic viscosity, 10^-6 m^2/s;  L  length, m
// Pure function. V, m/s;  Re;  hf, head lost, m;  vc, velocity at the center, m/s;  D2, diameter in mm that halves the head lost.
export function laminarPipe({ D, Q, nu, L }) {
  if (!([D, Q, nu, L].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const V = (4000 * Q) / (Math.PI * D * D); const Re = (1000 * V * D) / nu; if (Re > 2000) throw new RangeError('the flow is not laminar'); const f = 64 / Re; const hf = (f * L * V * V) / ((D / 1000) * 19.62); return { V, Re, f, hf, vc: 2 * V, D2: D * 2 ** 0.25 };
}
