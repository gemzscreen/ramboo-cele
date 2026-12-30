// Crusher whose coarse pieces come back from the screen.
//   F  finished stone, t/h;  p  small pieces in the rock that leaves the crusher, e  small pieces that fall through the screen, percent
// Pure function. X, rock through the crusher, B, rock that comes back, t/h.
export function crusherLoop({ F, p, e }) {
  if (!([F, p, e].every((x) => Number.isFinite(x) && x > 0) && p <= 100 && e <= 100)) throw new RangeError('inputs out of range');
  const X = (F * 10000) / (p * e); return { X, B: X - F };
}
