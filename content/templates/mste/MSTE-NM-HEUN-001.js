// MSTE-NM-HEUN-001 — improved Euler (Heun) method: one step for the depth in a tank.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { heunTank } from '../../../js/models/heunTank.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-NM-HEUN-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.numerical-ode',
  archetype: 'Improved Euler (Heun) method: one step for the depth in a tank',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    q: { min: 0.4, max: 0.8, step: 0.05, unit: 'm/min' },
    k: { min: 0.15, max: 0.35, step: 0.05, unit: '' },
    y0: { min: 1, max: 3, step: 0.25, unit: 'm' },
    h: { min: 2, max: 4, step: 1, unit: 'min' },
  },
  constraints: [
    { rule: 'the water rises at 0.12 m/min or more at the start', test: (v) => { let r; try { r = heunTank(v); } catch { return false; } return r.s0 >= 0.12; } },
    { rule: 'the correction moves the depth by at least 2.5%', test: (v) => { let r; try { r = heunTank(v); } catch { return false; } return r.yp >= 1.025 * r.y; } },
  ],

  stem: 'Water runs into a tank with upright sides and leaves through a hole in its bottom. The depth y, in meters, follows dy/dt = {q} − {k}√y, with t in minutes. At t = 0 the depth is {y0} m. The depth at t = {h} min is estimated in a single step of {h} min by the improved Euler method, which averages the slope at the start with the slope at the predicted end.',

  figure: null,
  model: heunTank,
  live: null,

  items: [
    {
      ask: 'Determine the estimated depth at t = {h} min.',
      pick: 'y', unit: 'm', sig: 3,
      distractors: [
        { name: 'stoppedAtPrediction', value: (v, r) => r.yp },
        { name: 'usedEndSlope', value: (v, r) => v.y0 + v.h * r.sp },
        { name: 'addedSlopes', value: (v, r) => v.y0 + v.h * (r.s0 + r.sp) },
        { name: 'usedHalfStep', value: (v, r) => v.y0 + (v.h * r.s0) / 2 },
        { name: 'gaveRise', value: (v, r) => r.y - v.y0 },
      ],
    },
  ],

  solution: (v, r) => [
    `Slope at the start: ${v.q} − ${v.k}√${v.y0} = ${g(r.s0)} m/min.`,
    `Predicted depth: ${v.y0} + ${v.h}(${g(r.s0)}) = ${g(r.yp)} m.`,
    `Slope there: ${v.q} − ${v.k}√${g(r.yp)} = ${g(r.sp)} m/min.`,
    `Corrected depth: ${v.y0} + ${v.h}(${g(r.s0)} + ${g(r.sp)})/2 = ${say(r.y)} m.`,
  ],

  refs: ['Numerical methods: Heun’s method (improved Euler)'],

  // Hand-solved: 0.3; 1.6; 0.24702; 1 + 0.54702 = 1.547.
  reference_instance: { vars: { q: 0.5, k: 0.2, y0: 1, h: 2 }, answers: ['1.55'] },

  status: 'verified',
  bank_version: null,
};
