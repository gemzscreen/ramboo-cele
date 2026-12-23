// Subbase thickness from the structural number of a flexible pavement (AASHTO 1993).
//   SN  required structural number;  a1, a2, a3  layer coefficients for each inch;  m2, m3  drainage coefficients
//   D1, D2  thickness of surface and base, mm
// Pure function. D3 in mm; n1, n2, n3 the share of SN of each layer.
export function structuralNumber({ SN, a1, D1, a2, m2, D2, a3, m3 }) {
  if (![SN, a1, D1, a2, m2, D2, a3, m3].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const n1 = (a1 * D1) / 25.4; const n2 = (a2 * m2 * D2) / 25.4; const n3 = SN - n1 - n2; if (!(n3 > 0)) throw new RangeError('no subbase is needed'); return { n1, n2, n3, D3: (n3 * 25.4) / (a3 * m3) };
}
