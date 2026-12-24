// One step of the midpoint method for a tank: dh/dt = a - b sqrt(h).
//   a  m/h;  b  sqrt(m)/h;  h0  depth at the start, m;  s  step, h
// Pure function. k1, first slope, hm, depth halfway, k2, slope there, h, depth after the step, m.
export function midpointTank({ a, b, h0, s }) {
  if (!([a, b, h0, s].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const f = (h) => a - b * Math.sqrt(h); const k1 = f(h0); const hm = h0 + (k1 * s) / 2; if (hm <= 0) throw new RangeError('the tank runs empty'); const k2 = f(hm); return { k1, hm, k2, h: h0 + k2 * s, he: h0 + k1 * s };
}
