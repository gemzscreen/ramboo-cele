// One step of the improved Euler (Heun) method for the depth of water in a tank, dy/dt = q - k sqrt(y).
//   q  m/min;  k  m^0.5/min;  y0  m;  h  step, min
// Pure function. s0, sp, slopes at the start and at the predicted end;  yp, predicted depth;  y, corrected depth, m.
export function heunTank({ q, k, y0, h }) {
  if (!([q, k, y0, h].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const s0 = q - k * Math.sqrt(y0); const yp = y0 + h * s0; if (yp <= 0) throw new RangeError('the tank empties'); const sp = q - k * Math.sqrt(yp); return { s0, yp, sp, y: y0 + (h * (s0 + sp)) / 2 };
}
