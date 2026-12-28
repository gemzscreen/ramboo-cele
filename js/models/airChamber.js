// Faucet that shuts at once at the end of a pipe, with an air chamber beside it.
//   L  pipe, m;  V  speed before, m/s;  C  air in the chamber at rest, L;  t  time after closing, s;  D  pipe, mm;  p0  gauge pressure at rest, kPa;  a  wave speed, m/s
//   With the chamber the water moves as one body against air at constant temperature, without friction. Without it the pressure wave alone.
// Pure function. bang  rise without the chamber (Joukowsky), peak  highest gauge pressure with it, p  gauge pressure now, kPa;  air  L now;  v  m/s now;  T  wave cycle 4L/a, s;  E  energy of the moving water, J;  series  [t, p, air, v] up to tEnd.
export function airChamber({ L, V, C, t, D = 16, p0 = 300, a = 1200, tEnd = 2 }) {
  if (!([L, V, C, t, D, p0, a].every((x) => Number.isFinite(x) && x >= 0) && L > 0 && V > 0 && C > 0 && t <= tEnd)) throw new RangeError('inputs out of range');
  const A = (Math.PI * D * D) / 4e6; const P0 = (p0 + 101.3) * 1000; const X0 = C / 1000; const E = 0.5 * 1000 * A * L * V * V;
  const f = (X, v) => [-A * v, (P0 - (P0 * X0) / X) / (1000 * L)]; const dt = tEnd / 1000; const out = [[0, p0, C, V]]; let X = X0; let v = V;
  for (let i = 1; i <= 1000; i++) {
    const k1 = f(X, v); const k2 = f(X + (dt / 2) * k1[0], v + (dt / 2) * k1[1]); const k3 = f(X + (dt / 2) * k2[0], v + (dt / 2) * k2[1]); const k4 = f(X + dt * k3[0], v + dt * k3[1]);
    X += (dt / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]); v += (dt / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]); out.push([i * dt, (P0 * X0) / X / 1000 - 101.3, X * 1000, v]);
  }
  let [lo, hi] = [1, 1e4]; for (let i = 0; i < 80; i++) { const r = (lo + hi) / 2; if (P0 * X0 * (Math.log(r) - 1 + 1 / r) < E) lo = r; else hi = r; }
  const now = out[Math.round((t / tEnd) * 1000)]; return { bang: a * V, peak: (P0 * lo) / 1000 - 101.3, p: now[1], air: now[2], v: now[3], T: (4 * L) / a, E, series: out };
}
