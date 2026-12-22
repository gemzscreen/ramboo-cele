// Trips from one origin shared between two zones by the gravity model.
//   P  trips produced   A1, A2  attractions   t1, t2  travel times (min)
// Pure function. Friction factor 1/t^2.
export function gravityTrips({ P, A1, t1, A2, t2 }) {
  if (![P, A1, t1, A2, t2].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid input');
  const w1 = A1 / (t1 * t1); const w2 = A2 / (t2 * t2);
  return { w1, w2, share: w1 / (w1 + w2), T1: (P * w1) / (w1 + w2), T2: (P * w2) / (w1 + w2) };
}
