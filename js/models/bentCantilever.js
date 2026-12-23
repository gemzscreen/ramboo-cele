// Post fixed at its base with a level arm at its top and a load at the end of the arm. Same section all through; only bending counts.
//   P  load, kN;  a  arm, m;  h  post, m;  I  10^6 mm^4.  E = 200 GPa
// Pure function. M, moment at the base, kN.m;  drop and sway of the loaded end, mm;  EI, kN.m^2.
export function bentCantilever({ P, a, h, I }) {
  if (!([P, a, h, I].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const EI = 200 * I; const arm = (1000 * P * a ** 3) / (3 * EI); const post = (1000 * P * a * a * h) / EI; return { EI, M: P * a, arm, post, drop: arm + post, sway: (1000 * P * a * h * h) / (2 * EI) };
}
