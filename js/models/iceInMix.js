// Ice in place of part of the mixing water.
//   W  water and ice in all, kg;  T1  tap water, T2  wanted after the ice melts, deg C
// Pure function. x, ice at 0 deg C, kg;  share, percent.  Heat of fusion 334 kJ/kg, water 4.19 kJ/(kg.K).
export function iceInMix({ W, T1, T2 }) {
  if (!([W, T1].every((x) => Number.isFinite(x) && x > 0) && T2 >= 0 && T1 > T2)) throw new RangeError('inputs out of range');
  const x = (W * 4.19 * (T1 - T2)) / (334 + 4.19 * T1); return { x, share: (100 * x) / W };
}
