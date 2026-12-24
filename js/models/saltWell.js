// Fresh ground water that floats on salt water near a coast (Ghyben-Herzberg).
//   h  water table above the sea, m;  rs  density of the sea water, kg/m^3;  s  drawdown at a well, b  bottom of the well below the sea level, c  clearance, m
// Pure function. z, depth of the salt water below sea level, zw, the same under the pumped well, sm, largest drawdown that keeps the clearance, m.
export function saltWell({ h, rs, s, b, c }) {
  if (!([h, rs, s, b, c].every((x) => Number.isFinite(x) && x > 0) && rs > 1000 && s < h)) throw new RangeError('inputs out of range');
  const k = 1000 / (rs - 1000); return { k, z: k * h, zw: k * (h - s), sm: h - (b + c) / k };
}
