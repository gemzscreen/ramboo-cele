// Inverted U-tube with air or oil on top, between two level points of a water pipe.
//   s  specific gravity of the light liquid;  R  difference of the two water columns, mm;  z  point B above point A, mm;  up  growth of the flow, percent
//   The water column on the side of A stands higher by R, both measured from one level.
// Pure function. hf, head lost from A to B in a pipe of one diameter, mm;  dp, pressure at A less pressure at B, kPa;  R2, reading in mm after the flow grows by up percent.
export function invertedGauge({ s, R, z, up }) {
  if (!([s, R, z, up].every((x) => Number.isFinite(x) && x > 0) && s < 1)) throw new RangeError('inputs out of range');
  const hf = R * (1 - s); return { hf, dp: (9.81 * (hf + z)) / 1000, R2: R * (1 + up / 100) ** 2 };
}
