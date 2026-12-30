// PSAD-RC-MINDEPTH-001 — least depth of beams when deflections are not computed: end span, balcony beam, inner span of lightweight concrete.
// Situation. Original scenario and wording (ROADMAP §3).
import { leastDepths } from '../../../js/models/leastDepths.js';
import { figBeamEnds } from '../../../js/figures/postsAndLintels.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-MINDEPTH-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.serviceability',
  archetype: 'Least depth of beams when deflections are not computed: end span, balcony beam, inner span of lightweight concrete',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 5, max: 9, step: 0.2, unit: 'm' },
    c: { min: 1.4, max: 2.6, step: 0.1, unit: 'm' },
    fy: { min: 280, max: 550, step: 135, unit: 'MPa' },
    wc: { min: 1450, max: 1800, step: 50, unit: 'kg/m³' },
  },
  constraints: [
  ],

  stem: 'Concrete floor beams run over three equal spans of {L} m each, and a balcony beam sticks out {c} m beyond the last support as a cantilever. The beams carry no partitions that a large deflection could damage, and their deflections are not calculated. The steel has f<sub>y</sub> = {fy} MPa. For beams, NSCP 2015 gives least depths of ℓ/16 for a simple span, ℓ/18.5 with one end continuous, ℓ/21 with both ends continuous and ℓ/8 for a cantilever. For steel other than 420 MPa they are multiplied by 0.4 + f<sub>y</sub>/700.',

  figure: figBeamEnds,
  model: leastDepths,
  live: null,

  items: [
    {
      ask: 'Determine the least depth of an end span, which is continuous at one end, in normal concrete.',
      pick: 'h1', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutSteel', value: (v, r) => (1000 * v.L) / 18.5 },
        { name: 'simpleSpan', value: (v, r) => (1000 * v.L * r.k) / 16 },
        { name: 'bothEnds', value: (v, r) => (1000 * v.L * r.k) / 21 },
        { name: 'dividedByFactor', value: (v, r) => (1000 * v.L) / 18.5 / r.k },
        { name: 'likeSlab', value: (v, r) => (1000 * v.L * r.k) / 24 },
        { name: 'simpleNoSteel', value: (v, r) => (1000 * v.L) / 16 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.h1) >= 0.03 * r.h1,
    },
    {
      ask: 'Determine the least depth of the balcony beam in normal concrete.',
      pick: 'h2', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutSteel', value: (v, r) => (1000 * v.c) / 8 },
        { name: 'likeSlab', value: (v, r) => (1000 * v.c * r.k) / 10 },
        { name: 'simpleSpan', value: (v, r) => (1000 * v.c * r.k) / 16 },
        { name: 'dividedByFactor', value: (v, r) => (1000 * v.c) / 8 / r.k },
        { name: 'doubled', value: (v, r) => 2 * r.h2 },
        { name: 'oneEnd', value: (v, r) => (1000 * v.c * r.k) / 18.5 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.h2) >= 0.03 * r.h2,
    },
    {
      ask: 'The inner span is made of lightweight concrete with a density of {wc} kg/m³ instead. For it the depth is also multiplied by 1.65 − 0.0003w<sub>c</sub>, but not less than 1.09. Determine its least depth.',
      pick: 'h3', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutLight', value: (v, r) => (1000 * v.L * r.k) / 21 },
        { name: 'leftOutSteel', value: (v, r) => (1000 * v.L * r.j) / 21 },
        { name: 'oneEnd', value: (v, r) => r.h1 * r.j },
        { name: 'usedLeastFactor', value: (v, r) => (1000 * v.L * r.k * 1.09) / 21 },
        { name: 'dividedByFactor', value: (v, r) => (1000 * v.L * r.k) / 21 / r.j },
        { name: 'simpleSpan', value: (v, r) => (1000 * v.L * r.k * r.j) / 16 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.h3) >= 0.03 * r.h3,
    },
  ],

  solution: (v, r) => [
    `Factor for the steel: 0.4 + ${v.fy}/700 = ${g(r.k)}. Depth: ${g(1000 * v.L)}(${g(r.k)})/18.5 = ${say(r.h1)} mm. ${v.fy < 420 ? 'Weaker steel is stretched less at service loads, so the beam may be shallower.' : 'Stronger steel is stretched more at service loads, so the beam must be deeper.'}`,
    `A cantilever: ${g(1000 * v.c)}(${g(r.k)})/8 = ${say(r.h2)} mm.`,
    `Lightweight concrete is less stiff. Its factor is 1.65 − 0.0003(${v.wc}) = ${g(1.65 - 0.0003 * v.wc)}, which is above 1.09. Depth: ${g(1000 * v.L)}(${g(r.k)})(${g(r.j)})/21 = ${say(r.h3)} mm. These are least values. On site they are rounded up to the next 25 or 50 mm.`,
  ],

  refs: ['NSCP 2015 Section 409.3.1: minimum depth of beams'],

  // Hand-solved: 7400(0.8)/18.5; 2000(0.8)/8; 7400(0.8)(1.2)/21.
  reference_instance: { vars: { L: 7.4, c: 2, fy: 280, wc: 1500 }, answers: ['320', '200', '338'] },

  status: 'verified',
  bank_version: null,
};
