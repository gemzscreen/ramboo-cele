// Mobile crane on its outriggers: moments about the edge on the side of the load.
//   W  weight of the crane without the boom, kN;  a  its line of action behind the edge, m;  B  weight of the boom, kN;  P  load with its sling, kN;  R  reach from the center of rotation, m
// The edge is 2.5 m from the center of rotation, the boom is 24 m long and starts at the center, with its weight at its middle.
// Pure function. Mr, moment that holds, kN.m;  Mb, Mp, tipping moments of the boom (negative when it helps) and of the load;  Pt, load that tips, kN;  Pa, 75 percent of it, kN;  use, P over Pt, percent.
export function craneBalance({ W, a, B, P, R }) {
  if (!([W, a, P].every((x) => Number.isFinite(x) && x > 0) && B >= 0 && R > 2.5 && R <= 24)) throw new RangeError('inputs out of range');
  const Mr = W * a; const Mb = B * (R / 2 - 2.5); const Mp = P * (R - 2.5); const Pt = Math.max(0, (Mr - Mb) / (R - 2.5)); return { Mr, Mb, Mp, Pt, Pa: 0.75 * Pt, use: Pt > 0 ? (100 * P) / Pt : Infinity, angle: (Math.acos(R / 24) * 180) / Math.PI };
}
