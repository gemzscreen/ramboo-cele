// Lined street canal (rectangular, Manning n = 0.015) in a storm: rational method with C = 0.80 for a built-up town, then the depth of uniform flow.
//   i  rain, mm/h;  A  land that drains to it, ha;  b  width, H  depth of the canal, m;  S  fall, m per km
// Pure function. Q, storm flow, full, flow when full to the brim, m³/s;  y, depth, m, H when it spills;  over, flow that stays on the street, m³/s;  v, speed, m/s.
export function streetCanal({ i, A, b, H, S }) {
  if (!([i, A, b, H, S].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const Q = (0.8 * i * A) / 360; const at = (y) => (b * y * ((b * y) / (b + 2 * y)) ** (2 / 3) * Math.sqrt(S / 1000)) / 0.015; const full = at(H); let y = H;
  if (Q < full) { let lo = 0; let hi = H; for (let k = 0; k < 60; k++) { y = (lo + hi) / 2; if (at(y) < Q) lo = y; else hi = y; } }
  const run = Math.min(Q, full); return { Q, full, y, over: Q - run, v: run / (b * y), used: Q / full };
}
