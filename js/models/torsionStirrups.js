// Closed stirrups for torsion, 45 degree struts, phi = 0.75, normal-weight concrete, no axial load.
//   b, h  mm;  co  from the face to the center of the stirrup, mm;  fc, fyt  MPa;  db  stirrup bar, mm;  Tu  kN.m
// Pure function. Acp, mm^2, pcp, mm;  Tth, factored torque that may be neglected, kN.m;  Aoh, mm^2, ph, mm;  s, spacing for torsion alone, smax = the smaller of ph/8 and 300, mm.
export function torsionStirrups({ b, h, co, fc, fyt, db, Tu }) {
  if (!([b, h, co, fc, fyt, db, Tu].every((x) => Number.isFinite(x) && x > 0) && 2 * co < b && 2 * co < h)) throw new RangeError('inputs out of range');
  const Acp = b * h; const pcp = 2 * (b + h); const x = b - 2 * co; const y = h - 2 * co; const Aoh = x * y; const ph = 2 * (x + y); const At = (Math.PI * db * db) / 4; return { Acp, pcp, x, y, Aoh, ph, At, Tth: (0.75 * 0.083 * Math.sqrt(fc) * Acp ** 2) / pcp / 1e6, s: (0.75 * 2 * 0.85 * Aoh * At * fyt) / (1e6 * Tu), smax: Math.min(ph / 8, 300) };
}
