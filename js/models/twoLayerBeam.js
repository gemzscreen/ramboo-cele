// Rectangular beam with two layers of equal bars in tension (NSCP 2015). beta1 = 0.85 for concrete up to 28 MPa.
//   b, h  mm;  n1, n2  bars in the lower and the upper layer, of D mm;  c1  bottom of the beam to the center of the lower layer, g  between the centers of the layers, mm;  fc, fy  MPa
// Pure function. d, effective depth, dt, depth of the lower layer, a, c, mm;  et, strain of the lower layer;  M, design moment with 0.90, kN m.
export function twoLayerBeam({ b, h, n1, n2, D, c1, g, fc, fy }) {
  if (!([b, h, n1, n2, D, c1, g, fc, fy].every((x) => Number.isFinite(x) && x > 0) && fc <= 28)) throw new RangeError('inputs out of range');
  const d = h - (n1 * c1 + n2 * (c1 + g)) / (n1 + n2); const As = ((n1 + n2) * Math.PI * D * D) / 4; const a = (As * fy) / (0.85 * fc * b); const c = a / 0.85; const dt = h - c1; const et = (0.003 * (dt - c)) / c; const upper = (0.003 * (dt - g - c)) / c; if (!(et >= 0.005 && upper >= fy / 200000)) throw new RangeError('not controlled by tension'); return { d, dt, As, a, c, et, M: (0.9 * As * fy * (d - a / 2)) / 1e6 };
}
