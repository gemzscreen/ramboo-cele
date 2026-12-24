// Labor cost of a unit of work when a crew works overtime at a lower output.
//   x  hours of overtime after 8 hours;  p  extra pay of an overtime hour, %;  e  output of an overtime hour, % of a normal hour
// Pure function. pay and out, in normal hours;  rise, rise of the labor cost of a unit, %.
export function overtimeCost({ x, p, e }) {
  if (!([x, p, e].every((x) => Number.isFinite(x) && x > 0) && e <= 100)) throw new RangeError('inputs out of range');
  const pay = 8 + x * (1 + p / 100); const out = 8 + (x * e) / 100; return { pay, out, rise: 100 * (pay / out - 1) };
}
