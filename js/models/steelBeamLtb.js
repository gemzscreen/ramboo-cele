// Simple steel beam braced at its ends and at midspan, between Lp and Lr (inelastic lateral-torsional buckling), Cb = 1.
//   Zx, Sx  10^3 mm^3;  Lp, Lr  m;  Lb  unbraced length, half of the span, m.  Fy = 248 MPa
// Pure function. Mp, Mn, design moment 0.9 Mn in kN.m;  w, factored uniform load, kN/m.
export function steelBeamLtb({ Zx, Sx, Lp, Lr, Lb }) {
  if (!([Zx, Sx, Lp, Lr, Lb].every((x) => Number.isFinite(x) && x > 0) && Lr > Lp && Lb >= Lp && Lb <= Lr && Zx > Sx)) throw new RangeError('inputs out of range');
  const Mp = 0.248 * Zx; const Me = 0.7 * 0.248 * Sx; const Mn = Mp - ((Mp - Me) * (Lb - Lp)) / (Lr - Lp); const design = 0.9 * Mn; return { Mp, Me, Mn, design, w: (8 * design) / (2 * Lb) ** 2 };
}
