// Working platform on sealed steel drums in fresh water, 9.81 kN/m^3.
//   n  drums;  d  diameter, l  length, m;  w  weight of a drum, D  weight of the deck, P  load, kN
// Pure function. B, buoyant force of one drum under water, kN;  P75, load that puts 75% of the drums under water, kN;  u, share of the drums under water with P, %.
export function drumRaft({ n, d, l, w, D, P }) {
  if (!([n, d, l, w, D, P].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const B = (9.81 * Math.PI * d * d * l) / 4; const own = n * w + D; const u = (100 * (own + P)) / (n * B); if (u > 100) throw new RangeError('it sinks'); return { B, own, P75: 0.75 * n * B - own, u };
}
