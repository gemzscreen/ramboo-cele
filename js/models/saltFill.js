// Salt in a tank that starts with fresh water and is fed with brine at constant volume.
//   V  tank (L)   r  inflow = outflow (L/min)   c  brine strength (g/L)   t  time (min)
// Pure function. S' = rc - (r/V)S, S(0) = 0; S in kg.
export function saltFill({ V, r, c, t }) {
  if (![V, r, c, t].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid input');
  const x = (r * t) / V; const full = (V * c) / 1000;
  return { x, full, S: full * (1 - Math.exp(-x)), fed: (r * c * t) / 1000 };
}
