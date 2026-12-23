// One lane at a signal over three cycles, from an empty road, each cycle red first. Steady arrivals, 1800 vehicles an hour leave while the queue lasts.
//   q  arrivals, vehicles an hour;  C  cycle, s;  g  green, s
// Pure function. x, degree of saturation;  turns [t, queue] at each change;  most, longest queue;  left, queue after three cycles;  clear, s of green until the first queue is gone (null if it never is);  delay, mean over the vehicles that came, s.
export function signalQueue({ q, C, g }) {
  if (!([q, C, g].every((x) => Number.isFinite(x) && x > 0) && g < C && q < 1800)) throw new RangeError('inputs out of range');
  const lam = q / 3600; const s = 0.5; const red = C - g; const turns = [[0, 0]]; let Q = 0; let area = 0; let clear = null;
  for (let k = 0; k < 3; k++) {
    const peak = Q + lam * red; area += ((Q + peak) / 2) * red; turns.push([k * C + red, peak]); const need = peak / (s - lam);
    if (need <= g) { area += (peak * need) / 2; turns.push([k * C + red + need, 0]); if (k === 0) clear = need; Q = 0; } else { Q = peak - (s - lam) * g; area += ((peak + Q) / 2) * g; }
    turns.push([(k + 1) * C, Q]);
  }
  return { lam, red, x: (lam * C) / (s * g), turns, most: Math.max(...turns.map(([, n]) => n)), left: Q, clear, delay: area / (3 * lam * C) };
}
