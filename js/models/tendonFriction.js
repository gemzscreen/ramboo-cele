// Post-tensioned parabolic tendon pulled from one end. Es = 197 GPa.
//   fj  stress at the jack, MPa;  e  sag of the tendon at midspan, mm;  L  length, m;  mu  friction;  K  wobble, 10^-3 per m
// Pure function. a, total change of angle, rad;  fx, stress at the far end, MPa;  loss, percent;  el, elongation from the mean of the end stresses, mm.
export function tendonFriction({ fj, e, L, mu, K }) {
  if (!([fj, e, L].every((x) => Number.isFinite(x) && x > 0) && mu >= 0 && K >= 0)) throw new RangeError('inputs out of range');
  const a = (8 * e) / 1000 / L; const fx = fj * Math.exp(-(mu * a + (K * L) / 1000)); return { a, fx, loss: 100 * (1 - fx / fj), el: (((fj + fx) / 2) * 1000 * L) / 197000 };
}
