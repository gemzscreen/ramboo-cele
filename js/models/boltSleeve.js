// Steel bolt through a bronze sleeve; the nut is turned past snug, then both warm up.
//   db  bolt diameter, mm;  As  area of the sleeve, mm^2;  L  length, mm;  p  pitch of the thread, mm;  q  part of a turn;  dT  warming, C
// E = 200 and 100 GPa, expansion 12e-6 and 18e-6 per C, steel and bronze.
// Pure function. P, force after the turn, kN;  sb, ss, stresses in bolt and sleeve, MPa;  dP, added by the warming, kN;  sb2, stress in the warm bolt, MPa.
export function boltSleeve({ db, As, L, p, q, dT }) {
  if (!([db, As, L, p, q, dT].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const Ab = (Math.PI * db * db) / 4; const flex = 1 / (200 * Ab) + 1 / (100 * As); const P = (p * q) / L / flex; const dP = (6e-6 * dT) / flex;
  return { Ab, flex, P, sb: (1000 * P) / Ab, ss: (1000 * P) / As, dP, sb2: (1000 * (P + dP)) / Ab };
}
