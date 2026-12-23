// Square footing on the surface of dry sand, from a load test on a 300 mm square plate.
//   qp  pressure at which the plate failed, kPa;  sp  settlement of the plate, mm, under a given pressure;  B  width of the footing, m
// Pure function. qu, kPa;  Q, load with a factor of safety of 3, kN;  s, settlement of the footing under that same pressure, mm.
export function plateLoadTest({ qp, sp, B }) {
  if (!([qp, sp, B].every((x) => Number.isFinite(x) && x > 0) && B >= 0.3)) throw new RangeError('inputs out of range');
  const qu = (qp * B) / 0.3; return { qu, Q: (qu * B * B) / 3, s: sp * ((2 * B) / (B + 0.3)) ** 2 };
}
