// Square footing of plain concrete in bending (NSCP 2015, Section 414): Mn = 0.42 sqrt(fc) Sm, phi = 0.60, the bottom 50 mm not counted.
//   PD, PL  column loads, kN;  B  width, m;  c  column, mm;  fc  MPa
// Pure function. qu, factored pressure, kPa;  Mu, moment at the face of the column, kN m;  h, least total thickness, mm.
export function plainFooting({ PD, PL, B, c, fc }) {
  if (!([PD, PL, B, c, fc].every((x) => Number.isFinite(x) && x > 0) && c < 1000 * B)) throw new RangeError('inputs out of range');
  const Pu = 1.2 * PD + 1.6 * PL; const qu = Pu / (B * B); const a = (B - c / 1000) / 2; const Mu = (qu * B * a * a) / 2; const f = 0.6 * 0.42 * Math.sqrt(fc); const he = Math.sqrt((6 * Mu * 1000) / (f * B)); return { Pu, qu, a, Mu, f, he, h: he + 50 };
}
