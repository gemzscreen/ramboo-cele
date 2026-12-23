// Bell 3 m high inside with upright walls, open below, in seawater (10.05 kN/m^3), with air pumped in or not.
//   d  depth of the lower rim, m;  n  air in the bell over the air it holds at the surface (101.3 kPa)
// Pure function. x, water inside above the rim, m;  p, absolute pressure of the air, kPa;  over, air that has bubbled out, in the same measure as n;  clear, n that keeps the water at the rim.
export function airBell({ d, n }) {
  if (!([n].every((x) => Number.isFinite(x) && x > 0) && d >= 0)) throw new RangeError('inputs out of range');
  const H = 3; const g = 10.05; const clear = 1 + (g * d) / 101.3; if (n >= clear || d === 0) return { x: 0, p: 101.3 + g * d, over: Math.max(0, n - clear), clear }; const b = 101.3 + g * (d + H); const c = (101.3 + g * d) * H - 101.3 * H * n; let x = (b - Math.sqrt(b * b - 4 * g * c)) / (2 * g); let p = 101.3 + g * (d - x); return { x, p, over: 0, clear };
}
