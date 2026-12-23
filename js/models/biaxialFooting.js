// Rigid rectangular footing with moments both ways, in full contact with the soil.
//   P  kN;  MB  moment that loads one long edge, along the width B, ML  along the length L, kN.m;  B, L  m
// Pure function. eB, eL, m;  q, mean, max, min, kPa;  limit, MB at which a corner starts to lift with ML unchanged, kN.m.
export function biaxialFooting({ P, MB, ML, B, L }) {
  if (!([P, MB, ML, B, L].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const eB = MB / P; const eL = ML / P; const pB = (6 * eB) / B; const pL = (6 * eL) / L; if (pB + pL > 1) throw new RangeError('a corner lifts'); const q = P / (B * L); return { eB, eL, pB, pL, q, max: q * (1 + pB + pL), min: q * (1 - pB - pL), limit: ((1 - pL) * P * B) / 6 };
}
