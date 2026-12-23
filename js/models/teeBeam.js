// Reinforced concrete T-beam whose stress block reaches into the web, tension steel only.
//   bf, hf  flange width and thickness   bw, d  web width and effective depth (mm)   n, db  bars   fc, fy (MPa)
// Pure function. NSCP 2015 Section 422.2; beta1 = 0.85 for fc up to 28 MPa.
export function teeBeam({ bf, hf, bw, d, n, db, fc, fy }) {
  if (![bf, hf, bw, d, n, db, fc, fy].every((x) => Number.isFinite(x) && x > 0) || bw >= bf || fc > 28) throw new RangeError('invalid beam input');
  const As = (n * Math.PI * db * db) / 4; const Asf = (0.85 * fc * (bf - bw) * hf) / fy; const Asw = As - Asf;
  const aFlange = (As * fy) / (0.85 * fc * bf);
  const a = (Asw * fy) / (0.85 * fc * bw); const c = a / 0.85; const et = (0.003 * (d - c)) / c;
  const Mf = (Asf * fy * (d - hf / 2)) / 1e6; const Mw = (Asw * fy * (d - a / 2)) / 1e6; const Mn = Mf + Mw;
  return { As, Asf, Asw, aFlange, a, c, et, Mf, Mw, Mn, phiMn: 0.9 * Mn };
}
