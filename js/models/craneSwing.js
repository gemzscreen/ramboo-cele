// Load on a crane rope that swings freely, from rest at an angle.
//   l  rope, m;  q  largest angle from the vertical, degrees;  m  load, t
// Pure function. W, weight, F, largest force in the rope, at the lowest point, kN;  v, speed there, m/s;  P, time of a full swing (there and back), s;  x, reach to each side, h, rise, m.
export function craneSwing({ l, q, m }) {
  if (!([l, q, m].every((x) => Number.isFinite(x) && x > 0) && q <= 90)) throw new RangeError('inputs out of range');
  const t = (q * Math.PI) / 180; const h = l * (1 - Math.cos(t)); let a = 1; let b = Math.cos(t / 2); for (let i = 0; i < 6; i++) [a, b] = [(a + b) / 2, Math.sqrt(a * b)];
  return { W: 9.81 * m, F: 9.81 * m * (3 - 2 * Math.cos(t)), v: Math.sqrt(19.62 * h), P: (2 * Math.PI * Math.sqrt(l / 9.81)) / a, x: l * Math.sin(t), h };
}
