// Finish of a job from its schedule performance, planned progress in a straight line.
//   D  planned duration, t  days gone;  p  work done, percent
// Pure function. PV, planned progress, percent;  SPI;  F, forecast duration, days;  late, days.
export function finishForecast({ D, t, p }) {
  if (!([D, t, p].every((x) => Number.isFinite(x) && x > 0) && t <= D)) throw new RangeError('inputs out of range');
  const PV = (100 * t) / D; const SPI = p / PV; return { PV, SPI, F: D / SPI, late: D / SPI - D };
}
