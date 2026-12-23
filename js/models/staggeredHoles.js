// Flat bar in tension with three lines of bolts, the middle line shifted by the pitch s. Fy = 345 MPa, Fu = 450 MPa.
//   b, t  width and thickness, mm;  g  between lines, mm;  s  shift, mm;  dh  hole width to deduct, mm
// Pure function. zig and straight, net widths along the two paths, mm;  An, critical net area, mm^2;  rupture, yielding, design strengths and Pu, the smaller, kN.
export function staggeredHoles({ b, t, g, s, dh }) {
  if (!([b, t, g, s, dh].every((x) => Number.isFinite(x) && x > 0) && b > 3 * dh && b > 2 * g)) throw new RangeError('inputs out of range');
  const add = (s * s) / (4 * g); const straight = b - 2 * dh; const zig = b - 3 * dh + 2 * add; const net = Math.min(straight, zig); const An = net * t; const rupture = (0.75 * 450 * An) / 1000; const yielding = (0.9 * 345 * b * t) / 1000;
  return { add, straight, zig, net, An, rupture, yielding, Pu: Math.min(rupture, yielding) };
}
