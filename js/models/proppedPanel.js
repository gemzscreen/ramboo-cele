// Upright panel that holds back water, hinged at the bed, with sloping props.
//   h  water, s  spacing of the props, y  height at which a prop holds the panel, x  its foot from the panel, m;  Nm  largest allowed push, kN
// Pure function. F, water force on one bay, Fx, level part of the push, N, push in a prop, kN;  h2, water depth for Nm, m.
export function proppedPanel({ h, s, y, x, Nm }) {
  if (!([h, s, y, x, Nm].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const F = 4.905 * h * h * s; const Fx = (F * h) / (3 * y); const c = x / Math.hypot(x, y); const N = Fx / c; return { F, Fx, c, N, h2: h * Math.cbrt(Nm / N) };
}
