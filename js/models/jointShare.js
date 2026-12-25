// Moment on a joint of three members: AB fixed at A, BC pinned at C, column BD fixed at D.
//   a, c, h  lengths of AB, BC and BD, m;  n  EI of the column divided by EI of a beam;  M  moment on the joint, kN m;  E  EI of a beam, MN m^2
// Pure function. ka, kc, kd, stiffnesses divided by EI of a beam, 1/m, k, their sum;  C, moment of BC at B, A, moment at A, kN m;  q, turn of the joint, 10^-3 rad.
export function jointShare({ a, c, h, n, M, E }) {
  if (!([a, c, h, n, M, E].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const ka = 4 / a; const kc = 3 / c; const kd = (4 * n) / h; const k = ka + kc + kd; return { ka, kc, kd, k, C: (M * kc) / k, A: (M * ka) / (2 * k), q: M / (E * k) };
}
