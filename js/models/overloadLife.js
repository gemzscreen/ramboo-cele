// Life of a pavement when part of the trucks is overloaded (fourth-power rule).
//   n  design life with design loads, years;  w  design axle, W  overloaded axle, tonnes;  p  share of overloaded trucks, %
// Pure function. k, design passes that do the damage of one overloaded pass;  m, mean damage of a truck;  Y, life, years.
export function overloadLife({ n, w, W, p }) {
  if (!([n, w, W, p].every((x) => Number.isFinite(x) && x > 0) && W > w && p <= 100)) throw new RangeError('inputs out of range');
  const k = (W / w) ** 4; const m = 1 - p / 100 + (p / 100) * k; return { k, m, Y: n / m };
}
