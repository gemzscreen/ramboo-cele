// Infinite slope under still water and after a sudden drawdown with seepage along the slope.
//   g  saturated unit weight, kN/m^3;  z  thickness measured upright, m;  b  slope, f  friction angle, degrees;  c  cohesion, kPa
// Pure function. m, sin b cos b;  t, tan f/tan b;  A, safety under water, S, after the drop;  k, cohesion for a safety of 1.2 after the drop, kPa.
export function suddenDrawdown({ g, z, b, f, c }) {
  if (!([g, z, b, f, c].every((x) => Number.isFinite(x) && x > 0) && g > 9.81 && b < 90 && f < 90)) throw new RangeError('inputs out of range');
  const x = (b * Math.PI) / 180; const m = Math.sin(x) * Math.cos(x); const t = Math.tan((f * Math.PI) / 180) / Math.tan(x); const y = g - 9.81; return { m, t, A: c / (y * z * m) + t, S: c / (g * z * m) + (y / g) * t, k: (1.2 - (y / g) * t) * g * z * m };
}
