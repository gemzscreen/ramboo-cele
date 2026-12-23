// Rectangular gate on a slope with water on one side, hinged along its top edge.
//   b, L  width and length along the slope, m;  y  depth of the top edge, m;  th  slope from the horizontal, degrees
// Pure function. F in kN;  d, from the hinge to the center of pressure along the gate, m;  P, force at the bottom edge at right angles to the gate, kN.
export function inclinedGate({ b, L, y, th }) {
  if (!([b, L, y, th].every((x) => Number.isFinite(x) && x > 0) && th <= 90)) throw new RangeError('inputs out of range');
  const sin = Math.sin((th * Math.PI) / 180); const hc = y + (L / 2) * sin; const F = 9.81 * hc * b * L; const sbar = hc / sin; const e = L ** 2 / (12 * sbar); const d = L / 2 + e;
  return { sin, hc, F, sbar, e, d, P: (F * d) / L };
}
