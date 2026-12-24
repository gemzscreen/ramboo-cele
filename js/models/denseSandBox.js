// Shear box test on dense dry sand: box 60 mm x 60 mm.
//   N  weight on the sample, Tp  largest shear force, Tr  shear force at the end, N;  dv  rise of the lid, dh  travel of the box near the peak, mm
// Pure function. s, normal stress, kPa;  fp, friction angle at the peak, fr, at the end, y, dilation angle, degrees.
export function denseSandBox({ N, Tp, Tr, dv, dh }) {
  if (!([N, Tp, Tr, dv, dh].every((x) => Number.isFinite(x) && x > 0) && Tr < Tp)) throw new RangeError('inputs out of range');
  const a = (x) => (Math.atan(x) * 180) / Math.PI; return { s: N / 3.6, fp: a(Tp / N), fr: a(Tr / N), y: a(dv / dh) };
}
