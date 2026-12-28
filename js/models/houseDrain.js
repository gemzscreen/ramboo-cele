// Sloping house drain partly full (Manning, n = 0.012 at every depth).
//   S  slope, %;  Q  L/s;  D  inside, mm
// Pure function. y  depth over the diameter;  V  m/s;  Qf  flow when just full, Qh  half full, L/s;  tau  drag on the bottom, Pa;  full  the pipe cannot carry Q with a free surface.
export function houseDrain({ S, Q, D, n = 0.012 }) {
  if (!([S, Q, D, n].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const d = D / 1000; const s = S / 100; const at = (y) => { const th = 2 * Math.acos(1 - 2 * y); const A = (d * d * (th - Math.sin(th))) / 8; const R = A / ((d * th) / 2); return { A, R, q: (1000 * A * R ** (2 / 3) * Math.sqrt(s)) / n }; };
  const Qf = at(1).q; const full = Q >= Qf; let [lo, hi] = [1e-6, 0.82]; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (at(m).q < Q) lo = m; else hi = m; }
  const y = full ? 1 : hi; const c = at(y); return { y, V: Q / 1000 / c.A, Qf, Qh: at(0.5).q, tau: 9810 * c.R * s, full };
}
