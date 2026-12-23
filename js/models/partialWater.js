// Strip footing in sand with the water table a little below its base (between the base and one width under it).
//   B, D, dw  width, depth, water table below the base, m;  y, ys  moist and saturated unit weight, kN/m^3;  Nq, Ng  bearing capacity factors
// Pure function. yb, ym, submerged and mean unit weight, kN/m^3;  qu, q0, ultimate pressure now and with the water at the ground surface, kPa;  loss, percent;  fit, how far Ng is from 2(Nq + 1)tan(phi).
export function partialWater({ B, D, dw, y, ys, Nq, Ng }) {
  if (!([B, D, y, ys, Nq, Ng].every((x) => Number.isFinite(x) && x > 0) && dw >= 0 && dw <= B && ys >= y)) throw new RangeError('inputs out of range');
  const yb = ys - 9.81; const ym = yb + (dw / B) * (y - yb); const qu = y * D * Nq + 0.5 * ym * B * Ng; const q0 = yb * D * Nq + 0.5 * yb * B * Ng; let a = 0; let b = 0.87; for (let j = 0; j < 50; j++) { const f = (a + b) / 2; if (Math.tan(Math.PI / 4 + f / 2) ** 2 * Math.exp(Math.PI * Math.tan(f)) < Nq) a = f; else b = f; } return { yb, ym, qu, q0, loss: 100 * (1 - q0 / qu), fit: Math.abs(Ng - 2 * (Nq + 1) * Math.tan(a)), phi: (a * 180) / Math.PI };
}
