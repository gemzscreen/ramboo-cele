// Earthquake force on equipment on a floor or roof (NSCP 2015, Section 208.7.2), with four anchor bolts.
//   W  weight, kN;  ap, Rp, Ip, Ca  factors;  hx  its level, hr  roof, m;  z  center of mass above the floor, B  bolt rows apart, m
// Pure function. Fc, by the formula, F, with the limits, Fg, the same unit on the ground, kN;  T, tension in each bolt of the lifted row, with 0.9 of the weight, kN (negative when it is not lifted).
export function roofUnit({ W, ap, Rp, Ip, Ca, hx, hr, z, B }) {
  if (!([W, ap, Rp, Ip, Ca, hr, z, B].every((x) => Number.isFinite(x) && x > 0) && hx >= 0 && hx <= hr)) throw new RangeError('inputs out of range');
  const at = (x) => Math.min(Math.max(((ap * Ca * Ip) / Rp) * (1 + 3 * x), 0.7 * Ca * Ip), 4 * Ca * Ip) * W; const F = at(hx / hr); return { Fc: ((ap * Ca * Ip) / Rp) * (1 + (3 * hx) / hr) * W, F, Fg: at(0), T: (F * z - (0.9 * W * B) / 2) / (2 * B) };
}
