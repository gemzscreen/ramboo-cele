// "Try your own values": moves one value of a problem type at a time and keeps
// the whole set inside the limits that its solver and solution are checked for.
import { gridOf } from './generator.js';

const allowed = (template, vars) => template.constraints.every((c) => c.test(vars));

// The value of `name` closest to `wanted` that is allowed with the other values
// as they are. The current set is always allowed, so there is always one.
export function moveValue(template, vars, name, wanted) {
  let best = vars[name];
  let gap = Infinity;
  for (const value of gridOf(template.vars[name])) {
    const d = Math.abs(value - wanted);
    if (d < gap && allowed(template, { ...vars, [name]: value })) { best = value; gap = d; }
  }
  return { vars: { ...vars, [name]: best }, stopped: gap > template.vars[name].step / 2 };
}
