// Steel shaft of two thicknesses, driven at one end, with a gear at the step and one at the far end. G = 80 GPa.
//   T1, T2  torques taken by the gears, N m;  D1, D2  diameters, mm;  L1, L2  lengths, m
// Pure function. a, b, largest shear stress in the parts, MPa;  f1, f2, their twist, f, twist of the far end against the motor, degrees.
export function gearShaft({ T1, T2, D1, D2, L1, L2 }) {
  if (!([T1, T2, D1, D2, L1, L2].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const J = (D) => (Math.PI * D ** 4) / 32; const T = T1 + T2; const tw = (t, l, D) => ((1e6 * t * l) / (J(D) * 80000)) * (180 / Math.PI); const f1 = tw(T, L1, D1); const f2 = tw(T2, L2, D2); return { T, a: (16000 * T) / (Math.PI * D1 ** 3), b: (16000 * T2) / (Math.PI * D2 ** 3), f1, f2, f: f1 + f2 };
}
