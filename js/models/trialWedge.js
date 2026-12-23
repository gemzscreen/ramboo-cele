// One trial wedge of dry sand behind a rough wall with a vertical back and a level surface, active side.
//   H  wall, m;  g  unit weight, kN/m^3;  phi  friction of the sand, d  friction of the wall, th  slope of the trial plane, degrees
// Pure function. W, weight of the wedge;  P, thrust, d below or above the normal to the wall;  R, reaction of the sand below, kN per meter of wall;  best, thrust from the plane that gives the most.
export function trialWedge({ H, g, phi, d, th }) {
  if (!([H, g, phi, th].every((x) => Number.isFinite(x) && x > 0) && d >= 0 && th > phi && th < 90)) throw new RangeError('inputs out of range');
  const q = Math.PI / 180; const run = H / Math.tan(th * q); const W = (g * H * run) / 2; const c = Math.cos((th - phi - d) * q);
  const f = q * phi; const e = q * d; const Ka = Math.cos(f) ** 2 / (Math.cos(e) * (1 + Math.sqrt((Math.sin(f + e) * Math.sin(f)) / Math.cos(e))) ** 2); return { run, W, P: (W * Math.sin((th - phi) * q)) / c, R: (W * Math.cos(e)) / c, best: (Ka * g * H * H) / 2 };
}
