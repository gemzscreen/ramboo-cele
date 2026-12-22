// Solution of y'' + K y = 0 with y(0) = y0 and y'(0) = v0.
// Pure function. y = y0 cos(wt) + (v0/w) sin(wt), amplitude sqrt(y0^2 + (v0/w)^2).
export function freeVibration({ K, y0, v0 }) {
  if (![K, y0, v0].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid input');
  const w = Math.sqrt(K); const c2 = v0 / w;
  return { w, c2, amp: Math.hypot(y0, c2) };
}
