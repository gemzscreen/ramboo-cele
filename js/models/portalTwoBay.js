// Portal method for a one-storey frame with two equal bays and columns fixed at the base.
//   F  horizontal load at the beam (kN)   h  storey height   b  width of each bay (m)
// Pure function. The middle column takes twice the shear of an outer one; hinges at mid-height and mid-bay.
export function portalTwoBay({ F, h, b }) {
  if (![F, h, b].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid frame input');
  const Vo = F / 4; const Vi = F / 2; const Mo = (Vo * h) / 2;
  return { Vo, Vi, Mo, Mi: (Vi * h) / 2, N: Mo / (b / 2) };
}
