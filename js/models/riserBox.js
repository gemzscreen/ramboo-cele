// Closed box full of water with a thin open pipe on its roof. The water in the pipe weighs nearly nothing.
//   L, B  plan, c  height, h  water level above the roof, m;  G  weight of the empty box, kN
// Pure function. F, push on the floor, U, push on the roof, W, weight of the water, N, force on the ground, kN.
export function riserBox({ L, B, c, h, G }) {
  if (!([L, B, c, h, G].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const A = L * B; return { F: 9.81 * (h + c) * A, U: 9.81 * h * A, W: 9.81 * c * A, N: 9.81 * c * A + G };
}
