// Orifice in the side of an open cylindrical tank.
//   D  tank diameter (m)   d  orifice diameter (mm)   h  head on the orifice (m)   y  height of the orifice above the ground (m)
//   C  discharge coefficient   Cv  velocity coefficient   h2  head after the inflow is shut and the tank drains (m)
// Pure function. Drain time integrates A dh = -C a sqrt(2gh) dt.
export function tankOrifice({ D, d, h, y, C, Cv, h2 }) {
  if (![D, d, h, y, C, Cv, h2].every((x) => Number.isFinite(x) && x > 0) || h2 >= h) throw new RangeError('invalid orifice input');
  const g2 = 2 * 9.81; const a = (Math.PI / 4) * (d / 1000) ** 2; const A = (Math.PI / 4) * D * D;
  const vt = Math.sqrt(g2 * h); const V = Cv * vt; const t = Math.sqrt((2 * y) / 9.81);
  return { a, A, vt, Q: C * a * vt * 1000, V, t, x: V * t, T: (2 * A * (Math.sqrt(h) - Math.sqrt(h2))) / (C * a * Math.sqrt(g2)) / 60 };
}
