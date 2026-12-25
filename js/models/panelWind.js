// Wind that lifts a tilted roof of solar panels, open on all sides (NSCP 2015, q = 0.613 Kz Kzt Kd V^2 with Kzt = 1, Kd = 0.85).
//   V  m/s;  Kz;  C  gust factor times net pressure coefficient;  a, b  sides of the panels, m;  t  tilt, degrees;  W  weight, kN;  n  anchors
// Pure function. q, kPa;  F, force square to the panels, kN;  T, tension in an anchor with 0.9D + 1.0W, kN.
export function panelWind({ V, Kz, C, a, b, t, W, n }) {
  if (!([V, Kz, C, a, b, t, W, n].every((x) => Number.isFinite(x) && x > 0) && t < 90)) throw new RangeError('inputs out of range');
  const q = (0.613 * Kz * 0.85 * V * V) / 1000; const F = q * C * a * b; const U = F * Math.cos((t * Math.PI) / 180); return { q, F, U, T: (U - 0.9 * W) / n };
}
