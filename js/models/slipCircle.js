// Slip circle through the toe of a slope in clay with one undrained strength (friction angle zero).
//   H  height, m;  b  slope angle, degrees;  cu  kPa;  y  kN/m^3;  xc, yc  center of the circle, right of the toe (negative to the left) and above it, m
// Pure function. R, m;  end, point where the circle comes out, m;  arc, its length, m;  drive, hold, moments, kN.m/m;  FS;  arcAt(x), level of the circle, top(x), level of the ground;  worst, the toe circle with the smallest safety: xc, yc, FS.
export function slipCircle({ H, b, cu, y, xc, yc }) {
  if (!([H, b, cu, y, yc].every((x) => Number.isFinite(x) && x > 0) && b < 90 && Number.isFinite(xc) && yc >= H && xc * Math.cos((b * Math.PI) / 180) + yc * Math.sin((b * Math.PI) / 180) > 0)) throw new RangeError('inputs out of range');
  const tan = Math.tan((b * Math.PI) / 180); const cos = Math.cos((b * Math.PI) / 180); const sin = Math.sin((b * Math.PI) / 180); const crest = H / tan; const top = (x) => Math.max(0, Math.min(H, x * tan));
  const circle = (a, c, N) => {
    const R = Math.hypot(a, c); const t = 2 * (a * cos + c * sin); const end = t * sin <= H ? [t * cos, t * sin] : [a + Math.sqrt(R * R - (c - H) ** 2), H]; const arcAt = (x) => c - Math.sqrt(Math.max(0, R * R - (x - a) ** 2));
    const q0 = Math.atan2(-a, c); const q1 = Math.atan2(end[0] - a, c - end[1]); let drive = 0; // sum over the angle, which is smooth at both ends
    const parts = end[0] > crest && crest > 0 ? [q0, Math.asin(Math.max(-1, Math.min(1, (crest - a) / R))), q1] : [q0, q1];
    for (let p = 1; p < parts.length; p++) for (let j = 0; j < N; j++) { const q = parts[p - 1] + ((j + 0.5) * (parts[p] - parts[p - 1])) / N; const x = a + R * Math.sin(q); drive += (y * (top(x) - (c - R * Math.cos(q))) * R * Math.sin(q) * R * Math.cos(q) * (parts[p] - parts[p - 1])) / N; }
    const hold = cu * R * R * (q1 - q0); return { R, end, arc: R * (q1 - q0), drive, hold, FS: drive > 0 ? hold / drive : Infinity, arcAt };
  };
  let worst = { FS: Infinity }; const look = (a, c) => { if (c < H || a * cos + c * sin < 0.05 * H) return; const { FS } = circle(a, c, 24); if (FS < worst.FS) worst = { xc: a, yc: c, FS }; };
  for (let i = -10; i <= 15; i++) for (let j = 0; j <= 20; j++) look((i * H) / 10, H * (1 + j / 10)); for (const s of [0.05, 0.025, 0.0125]) { const { xc: a, yc: c } = worst; for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) look(a + i * s * H, c + j * s * H); }
  return { ...circle(xc, yc, 200), crest, top, worst };
}
