// Wood-stave pipe held by round steel hoops, full of water under pressure.
//   D  inside diameter, mm;  h  head at the center, m;  db  hoop diameter, mm;  fs  allowable stress of the hoops, MPa;  s  another spacing, mm
// Pure function. F, tension in the hoops for each meter of pipe, kN/m;  cap, of one hoop, kN;  smax, mm;  hs, head allowed with the spacing s, m.
export function stavePipe({ D, h, db, fs, s }) {
  if (!([D, h, db, fs, s].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const p = 9.81 * h; const F = (p * D) / 2000; const cap = (Math.PI * db * db * fs) / 4000; return { p, F, cap, smax: (1000 * cap) / F, hs: (2e6 * cap) / (9.81 * D * s) };
}
