// MSTE-NM-ROD-001 — boundary value problem by finite differences: temperature in a rod.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { rodByDifferences } from '../../../js/models/rodByDifferences.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-NM-ROD-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.numerical-ode',
  archetype: 'Boundary value problem by finite differences: temperature in a rod',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 0.3, max: 1.2, step: 0.15, unit: 'm' },
    m: { min: 3, max: 20, step: 1, unit: '/m²' },
    T0: { min: 90, max: 200, step: 10, unit: '°C' },
    T3: { min: 40, max: 70, step: 5, unit: '°C' },
    Ta: { min: 24, max: 32, step: 1, unit: '°C' },
  },
  constraints: [
    { rule: 'the loss of heat shows', test: (v) => { let r; try { r = rodByDifferences(v); } catch { return false; } return r.k >= 2.1 && r.k <= 3; } },
  ],

  stem: 'A thin copper rod {L} m long joins a boiler at {T0} °C to a frame at {T3} °C. The rod loses heat to the air, which is at {Ta} °C, so its steady temperature follows T″ = {m}(T − {Ta}), with x in meters.',

  figure: null,
  model: rodByDifferences,
  live: null,

  items: [
    {
      ask: 'Divide the rod into three equal segments and use central differences. What is the temperature one third of the way from the boiler?',
      pick: 'T1', unit: '°C', sig: 3,
      distractors: [
        { name: 'leftOutHeatLoss', value: (v, r) => v.T0 + (v.T3 - v.T0) / 3 },
        { name: 'gaveSecondNode', value: (v, r) => r.T2 },
        { name: 'leftOutAir', value: (v, r) => r.T1 - v.Ta },
        { name: 'tookTwoThirds', value: (v, r) => v.T0 + (2 * (v.T3 - v.T0)) / 3 },
        { name: 'usedOneNode', value: (v, r) => v.Ta + (v.T0 - v.Ta + v.T3 - v.Ta) / (2 + (v.m * v.L * v.L) / 4) },
        { name: 'usedStepNotSquared', value: (v, r) => v.Ta + ((2 + v.m * r.h) * (v.T0 - v.Ta) + v.T3 - v.Ta) / ((2 + v.m * r.h) ** 2 - 1) },
        { name: 'subtractedLoss', value: (v, r) => v.Ta + ((2 - v.m * r.h ** 2) * (v.T0 - v.Ta) + v.T3 - v.Ta) / ((2 - v.m * r.h ** 2) ** 2 - 1) },
      ],
      valid: (x, v) => x > v.Ta && x < v.T0,
    },
  ],

  solution: (v, r) => [
    `Let u = T − ${v.Ta}. The ends have u = ${v.T0 - v.Ta} and u = ${v.T3 - v.Ta}. The step is h = ${v.L}/3 = ${g(r.h)} m.`,
    `At each inner point (u<sub>left</sub> − 2u + u<sub>right</sub>)/h² = ${v.m}u, so u<sub>left</sub> + u<sub>right</sub> = (2 + ${v.m} × ${g(r.h)}²)u = ${g(r.k)}u.`,
    `First point: ${v.T0 - v.Ta} + u<sub>2</sub> = ${g(r.k)}u<sub>1</sub>. Second point: u<sub>1</sub> + ${v.T3 - v.Ta} = ${g(r.k)}u<sub>2</sub>.`,
    `Solve: u<sub>1</sub> = [${g(r.k)}(${v.T0 - v.Ta}) + ${v.T3 - v.Ta}]/(${g(r.k)}² − 1) = ${g(r.T1 - v.Ta)}. T = ${g(r.T1 - v.Ta)} + ${v.Ta} = ${say(r.T1)} °C.`,
  ],

  refs: ['Numerical methods: finite differences for a boundary value problem'],

  // Hand-solved: h = 0.2, k = 2.2: u₁ = (2.2 × 80 + 20)/3.84 = 51.04; T = 81.0.
  reference_instance: { vars: { L: 0.6, m: 5, T0: 110, T3: 50, Ta: 30 }, answers: ['81.0'] },

  status: 'verified',
  bank_version: null,
};
