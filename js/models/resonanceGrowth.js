// Undamped mass on a spring, at rest, pushed by F sin(wt) at its natural frequency.
//   m  mass, t;  F  largest push, kN;  f  natural frequency, Hz;  t  time, s
// Pure function. w, angular frequency, rad/s;  s, deflection under a steady push F, mm;  x, amplitude Ft/(2mw) after the time t, mm.
export function resonanceGrowth({ m, F, f, t }) {
  if (!([m, F, f, t].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const w = 2 * Math.PI * f; return { w, s: (1000 * F) / (m * w * w), x: (1000 * F * t) / (2 * m * w) };
}
