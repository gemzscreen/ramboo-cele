// Drilled pier with a widened bottom (bell) in stiff clay, total stress method.
//   Ds  shaft, Db  bell, L  length, hb  height of the bell, m;  cs  strength of the clay along the shaft, cb  under the bell, kPa;  adhesion 0.55, first 1.5 m and the bell left out
// Pure function. Qs, resistance of the shaft, Qb, of the bottom, Qa, allowable load with factors 2 and 3, kN.
export function belledPier({ Ds, Db, L, hb, cs, cb }) {
  if (!([Ds, Db, L, hb, cs, cb].every((x) => Number.isFinite(x) && x > 0) && Db > Ds && L > 1.5 + hb)) throw new RangeError('inputs out of range');
  const l = L - 1.5 - hb; const Ab = (Math.PI * Db * Db) / 4; const Qs = 0.55 * cs * Math.PI * Ds * l; const Qb = 9 * cb * Ab; return { l, Ab, Qs, Qb, Qa: Qs / 2 + Qb / 3 };
}
