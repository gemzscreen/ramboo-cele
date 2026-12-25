// HGE-FLOW-WHIRL-001 — whirl over the outlet of a tank: speed near the axis, dip of the surface, width of the air core.
// Situation. Original scenario and wording (ROADMAP §3).
import { whirl } from '../../../js/models/whirl.js';
import { figWhirl } from '../../../js/figures/whirlsAndWells.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-WHIRL-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.continuity-energy',
  archetype: 'Whirl over the outlet of a tank: speed near the axis, dip of the surface, width of the air core',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    r1: { min: 0.6, max: 1.6, step: 0.1, unit: 'm' },
    V1: { min: 0.1, max: 0.4, step: 0.02, unit: 'm/s' },
    r2: { min: 60, max: 200, step: 10, unit: 'mm' },
    d: { min: 0.8, max: 3, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'a fast but common whirl', test: (v) => { let r; try { r = whirl(v); } catch { return false; } return r.V2 >= 0.9 && r.V2 <= 3.2; } },
    { rule: 'the outlet is deeper than the dip', test: (v) => { let r; try { r = whirl(v); } catch { return false; } return v.d >= 1.25 * r.dip / 1000; } },
    { rule: 'the core is wide enough to see', test: (v) => { let r; try { r = whirl(v); } catch { return false; } return r.core >= 25 && r.core <= 1.7 * v.r2; } },
  ],

  stem: 'Water leaves a wide tank through an outlet in the floor. A whirl forms above the outlet. In it, the speed of the water around the axis times the distance from the axis is the same everywhere. At {r1} m from the axis the water moves at {V1} m/s. Neglect friction, and count only the speed around the axis.',

  figure: figWhirl,
  model: whirl,
  live: null,

  items: [
    {
      ask: 'How fast does the water move at {r2} mm from the axis?',
      pick: 'V2', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'squareLaw', value: (v, r) => v.V1 * (1000 * v.r1 / v.r2) ** 2 },
        { name: 'rootLaw', value: (v, r) => v.V1 * Math.sqrt(1000 * v.r1 / v.r2) },
        { name: 'gapLeftOut', value: (v, r) => v.V1 * (v.r1 - v.r2 / 1000) / (v.r2 / 1000) },
        { name: 'diameter', value: (v, r) => r.V2 / 2 },
        { name: 'doubled', value: (v, r) => 2 * r.V2 },
        { name: 'sumOfRadii', value: (v, r) => v.V1 * (v.r1 + v.r2 / 1000) / (v.r2 / 1000) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V2) >= 0.03 * r.V2,
    },
    {
      ask: 'How much lower is the surface of the water at {r2} mm from the axis than at {r1} m?',
      pick: 'dip', unit: 'mm', sig: 3,
      distractors: [
        { name: 'noHalf', value: (v, r) => 2 * r.dip },
        { name: 'speedDifference', value: (v, r) => (1000 * (r.V2 - v.V1) ** 2) / 19.62 },
        { name: 'meanSpeed', value: (v, r) => (1000 * ((r.V2 + v.V1) / 2) ** 2) / 19.62 },
        { name: 'solidRotation', value: (v, r) => (1000 * v.V1 ** 2 * (1 - (v.r2 / 1000 / v.r1) ** 2)) / 19.62 },
        { name: 'speedNotSquared', value: (v, r) => (1000 * r.V2) / 19.62 },
        { name: 'halfAgain', value: (v, r) => r.dip / 2 },
        { name: 'sumOfHeads', value: (v, r) => 1.5 * r.dip },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.dip) >= 0.03 * r.dip,
    },
    {
      ask: 'An air core reaches down to the outlet, {d} m below the level of the water far from the axis. How wide is the core at the outlet?',
      pick: 'core', unit: 'mm', sig: 3,
      distractors: [
        { name: 'radius', value: (v, r) => r.core / 2 },
        { name: 'noHalf', value: (v, r) => r.core / Math.SQRT2 },
        { name: 'levelAtR2', value: (v, r) => (2000 * r.C) / Math.sqrt(19.62 * (v.d - r.dip / 1000)) },
        { name: 'twiceTheHead', value: (v, r) => r.core * Math.SQRT2 },
        { name: 'speedNotRooted', value: (v, r) => (2000 * r.C) / (19.62 * v.d) },
        { name: 'noRoot', value: (v, r) => (2000 * r.C) / v.d },
        { name: 'radiusTwice', value: (v, r) => 2 * r.core },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.core) >= 0.03 * r.core,
    },
  ],

  solution: (v, r) => [
    `VR = ${v.V1}(${v.r1}) = ${g(r.C)} m²/s everywhere. At ${v.r2} mm: V = ${g(r.C)}/${g(v.r2 / 1000)} = ${say(r.V2)} m/s. The water turns faster near the axis, the opposite of a drum that turns as one body.`,
    `Without friction the total head is the same everywhere, so the surface goes down as the velocity head goes up: (V<sub>2</sub>² − V<sub>1</sub>²)/(2g) = (${g(r.V2)}² − ${v.V1}²)/19.62 = ${g(r.dip / 1000)} m = ${say(r.dip)} mm.`,
    `Far from the axis the water hardly moves. On the wall of the core at the outlet the whole ${v.d} m has become velocity head: V = √(2g(${v.d})) = ${g(Math.sqrt(19.62 * v.d))} m/s. The distance from the axis is ${g(r.C)}/${g(Math.sqrt(19.62 * v.d))} = ${g(r.core / 2000)} m, so the core is ${say(r.core)} mm wide. Air in the outlet cuts the flow, so a plate over the outlet is often used to stop the whirl.`,
  ],

  refs: ['Fluid mechanics: free vortex'],

  // Hand-solved: 1.2(0.2) = 0.24; /0.12 = 2; (4 - 0.04)/19.62 = 0.2018349; root of 29.43 = 5.424942; 0.24/5.424942 = 0.04424010, twice.
  reference_instance: { vars: { r1: 1.2, V1: 0.2, r2: 120, d: 1.5 }, answers: ['2.00', '202', '88.5'] },

  status: 'verified',
  bank_version: null,
};
