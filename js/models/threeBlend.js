// Blend of three aggregates A, B and C that must pass two sieves in given percents.
//   p  percent of B through 4.75 mm;  q  percent of C through 0.30 mm;  P1, P2  percents wanted of the blend through the two sieves
//   Fixed: A passes 5 and 0, B passes p and 5, C passes 100 and q.
// Pure function. A, B, C, shares of the blend, percent.
export function threeBlend({ p, q, P1, P2 }) {
  if (!([p, q, P1, P2].every((x) => Number.isFinite(x) && x > 0) && p < 100 && q < 100)) throw new RangeError('inputs out of range');
  const a = p - 5; const c = P1 - 5; const D = a * q - 95 * 5; const B = (100 * (c * q - 95 * P2)) / D; const C = (100 * (a * P2 - 5 * c)) / D; const A = 100 - B - C; if (!(D > 0 && A > 0 && B > 0 && C > 0)) throw new RangeError('no such blend'); return { D, A, B, C };
}
