// Three-hinged parabolic arch, both supports at one level, with a load P at x and a uniform load w on the horizontal.
//   L  span, h  rise, m;  P  kN;  x  from the left support, m;  w  kN/m
// Pure function. RA, RB, H, kN;  arch(s), height of the axis, line(s), height of the thrust line, m;  M(s), kN·m, sagging positive;  Mmax, Mmin with their places.
export function archWithLoad({ L, h, P, x, w }) {
  if (!([L, h].every((q) => Number.isFinite(q) && q > 0) && P >= 0 && w >= 0 && P + w > 0 && x >= 0 && x <= L)) throw new RangeError('inputs out of range');
  const RA = (P * (L - x)) / L + (w * L) / 2; const RB = P + w * L - RA; const M0 = (s) => RA * s - (w * s * s) / 2 - P * Math.max(0, s - x); const H = M0(L / 2) / h;
  const arch = (s) => (4 * h * s * (L - s)) / (L * L); const M = (s) => M0(s) - H * arch(s); const marks = [0, x, L / 2, L];
  const bend = (8 * h * H) / (L * L) - w; // second derivative of M between loads
  if (Math.abs(bend) > 1e-12) { const s1 = -(RA - (4 * h * H) / L) / bend; const s2 = -(RA - P - (4 * h * H) / L) / bend; if (s1 > 0 && s1 < x) marks.push(s1); if (s2 > x && s2 < L) marks.push(s2); }
  const pick = (better) => marks.reduce((a, b) => (better(M(b), M(a)) ? b : a)); const sMax = pick((a, b) => a > b + 1e-9); const sMin = pick((a, b) => a < b - 1e-9);
  return { RA, RB, H, arch, M, line: (s) => (H > 0 ? M0(s) / H : 0), Mmax: M(sMax), sMax, Mmin: M(sMin), sMin };
}
