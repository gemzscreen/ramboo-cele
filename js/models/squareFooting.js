// Square footing under a square column. Concrete 24 kN/m^3, soil above the footing 17 kN/m^3.
//   PD, PL  dead and live loads, kN;  qa  allowable gross pressure, kPa;  H  depth of the base, m;  t  thickness, m;  c  column, m;  B  width chosen, m
// Pure function. qn, pressure left for the column, kPa;  Breq, least width, m;  qu, factored net pressure, kPa;  Mu, moment at the face of the column, kN.m.
export function squareFooting({ PD, PL, qa, H, t, c, B }) {
  if (!([PD, PL, qa, H, t, c, B].every((x) => Number.isFinite(x) && x > 0) && t < H && c < B)) throw new RangeError('inputs out of range');
  const qn = qa - 24 * t - 17 * (H - t); if (qn <= 0) throw new RangeError('no pressure left'); const Pu = 1.2 * PD + 1.6 * PL; const qu = Pu / (B * B); const arm = (B - c) / 2; return { qn, Breq: Math.sqrt((PD + PL) / qn), Pu, qu, arm, Mu: (qu * B * arm * arm) / 2 };
}
