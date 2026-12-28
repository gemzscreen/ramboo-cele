// Taps fed by gravity from a roof tank through one riser.
//   h  water above the tap on the top floor, m;  n  floors, 3 m each;  Q  flow to the top floor, L/s;  D  pipe, mm;  the pipe to the top tap is h + 10 m long, C = 130 (Hazen-Williams)
// Pure function. top0, low0  pressures at the top and lowest taps with no flow, top  at the top tap with the flow, kPa;  hf  loss, m;  V  m/s.
export function roofTankPressure({ h, n, Q, D }) {
  if (!([h, n, Q, D].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const d = D / 1000; const q = Q / 1000; const hf = (10.67 * (h + 10) * q ** 1.852) / (130 ** 1.852 * d ** 4.8704);
  return { hf, V: (4 * q) / (Math.PI * d * d), top0: 9.81 * h, top: Math.max(0, 9.81 * (h - hf)), low0: 9.81 * (h + 3 * (n - 1)) };
}
