// Frame with two equal columns fixed at the ground and a beam joined rigidly to them, pushed sideways at the level of the beam. Steel, E = 200 GPa.
//   h  height, L  span, m;  P  kN;  Ic, Ib  moments of inertia of a column and of the beam, 10^6 mm^4
// Pure function. k;  foot, moment at the foot, head, at the top of a column, kN.m;  V, shear of a column, T, push and pull along the columns, kN;  bend, height above the ground where the moment is zero, m;  sway, mm;  free, sway without a stiff beam, mm.
export function swayFrame({ h, L, P, Ic, Ib }) {
  if (!([h, L, P, Ic, Ib].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const k = (Ib * h) / (Ic * L); const foot = ((P * h) / 2) * ((3 * k + 1) / (6 * k + 1)); const head = ((P * h) / 2) * ((3 * k) / (6 * k + 1)); const EI = 200 * Ic; const V = P / 2; return { k, foot, head, V, T: (2 * head) / L, bend: (h * foot) / (foot + head), sway: (1000 * (V * h ** 3)) / (3 * EI) - (1000 * head * h * h) / (2 * EI), free: (1000 * V * h ** 3) / (3 * EI) };
}
