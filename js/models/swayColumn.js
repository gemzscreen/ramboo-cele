// Column of a story that can sway: stability index and magnified moment (NSCP 2015 section 406.6.4).
//   P  sum of the factored column loads of the story, kN;  d  first-order drift of the story, mm;  V  story shear, kN;  l  story height, center to center, m;  Mns, Ms  end moments of one column without and with sway, kN m
// Pure function. Q, stability index;  ds = 1/(1 - Q);  M = Mns + ds Ms, kN m.
export function swayColumn({ P, d, V, l, Mns, Ms }) {
  if (!([P, d, V, l, Mns, Ms].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const Q = (P * d) / (V * l * 1000); if (!(Q < 1)) throw new RangeError('the story is unstable'); const ds = 1 / (1 - Q); return { Q, ds, M: Mns + ds * Ms };
}
