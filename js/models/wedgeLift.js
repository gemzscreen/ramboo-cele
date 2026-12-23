// Wedge driven under a load that smooth guides keep from moving sideways; the same friction on both faces of the wedge.
//   W  load, kN;  a  angle of the wedge, degrees;  u  coefficient of friction
// Pure function. f, friction angle, degrees;  P, push that raises the load, kN;  eff, percent of the work that lifts;  Q, pull that takes the wedge out, kN.
export function wedgeLift({ W, a, u }) {
  if (!([W, a, u].every((x) => Number.isFinite(x) && x > 0) && a < 30)) throw new RangeError('inputs out of range');
  const f = Math.atan(u); const t = (a * Math.PI) / 180; const up = Math.tan(f + t) + u; const Q = W * (Math.tan(f - t) + u); if (!(Q > 0)) throw new RangeError('the wedge slips out'); return { f: (f * 180) / Math.PI, P: W * up, eff: (100 * Math.tan(t)) / up, Q };
}
