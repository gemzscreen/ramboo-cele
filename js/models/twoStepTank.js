// Tank with dh/dt = -k sqrt(h): one Euler step, then one Adams-Bashforth two-step.
//   k  factor, m^0.5/min;  H  depth at the start, m;  D  step, min
// Pure function. f0, f1, rates at the start and after one step, m/min;  h1, h2, depths, m;  exact, depth after two steps by the solution, m.
export function twoStepTank({ k, H, D }) {
  if (!([k, H, D].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const f0 = -k * Math.sqrt(H); const h1 = H + D * f0; if (!(h1 > 0)) throw new RangeError('the tank is empty after one step');
  const f1 = -k * Math.sqrt(h1); return { f0, h1, f1, h2: h1 + (D / 2) * (3 * f1 - f0), exact: Math.max(0, Math.sqrt(H) - k * D) ** 2 };
}
