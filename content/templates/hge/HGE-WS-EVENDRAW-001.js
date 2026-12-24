// HGE-WS-EVENDRAW-001 — main that serves houses along its length: velocity at its start, loss without and with the even draw.
// Situation. Original scenario and wording (ROADMAP §3).
import { serviceMain } from '../../../js/models/serviceMain.js';
import { figServiceMain } from '../../../js/figures/quakesAndCreep.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-WS-EVENDRAW-001',
  subject: 'HGE',
  topic: 'Water Supply',
  topic_id: 'hge.water-supply',
  subtopic_id: 'hge.water-supply.distribution',
  archetype: 'Main that serves houses along its length: velocity at its start, loss without and with the even draw',
  format: 'situation',
  board_frequency: '0/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Q: { min: 6, max: 30, step: 1, unit: 'L/s' },
    L: { min: 300, max: 1200, step: 50, unit: 'm' },
    D: { min: 100, max: 200, step: 25, unit: 'mm' },
    f: { min: 0.018, max: 0.026, step: 0.002, unit: '' },
  },
  constraints: [
    { rule: 'the velocity at the start is 0.6 to 1.8 m/s and the loss is 1.5 to 25 m', test: (v) => { let r; try { r = serviceMain(v); } catch { return false; } return r.V >= 0.6 && r.V <= 1.8 && r.h1 >= 1.5 && r.h1 <= 25; } },
  ],

  stem: 'A water main {L} m long has a diameter of {D} mm and ends at a closed valve. {Q} L/s enters at its start. Houses take all of this water evenly along the whole length, so nothing is left at the end. Use the Darcy formula with f = {f} for every flow, and leave out other losses.',

  figure: figServiceMain,
  model: serviceMain,
  live: null,

  items: [
    {
      ask: 'Determine the velocity at the start of the main.',
      pick: 'V', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'meanVelocity', value: (v, r) => r.V / 2 },
        { name: 'usedRadius', value: (v, r) => 4 * r.V },
        { name: 'squareSection', value: (v, r) => v.Q / 1000 / (v.D / 1000) ** 2 },
        { name: 'doubled', value: (v, r) => 2 * r.V },
        { name: 'third', value: (v, r) => r.V / 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.03 * r.V,
    },
    {
      ask: 'What head would be lost if the whole flow ran to the far end?',
      pick: 'h1', unit: 'm', sig: 3,
      distractors: [
        { name: 'withDraw', value: (v, r) => r.h },
        { name: 'meanVelocity', value: (v, r) => r.h1 / 4 },
        { name: 'leftOutTwo', value: (v, r) => 2 * r.h1 },
        { name: 'halfOnly', value: (v, r) => r.h1 / 2 },
        { name: 'halfLength', value: (v, r) => r.h2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.h1) >= 0.03 * r.h1,
    },
    {
      ask: 'What head is really lost from the start to the end, with the houses along the main?',
      pick: 'h', unit: 'm', sig: 3,
      distractors: [
        { name: 'halfOfIt', value: (v, r) => r.h1 / 2 },
        { name: 'meanFlow', value: (v, r) => r.h1 / 4 },
        { name: 'wholeFlow', value: (v, r) => r.h1 },
        { name: 'firstHalf', value: (v, r) => r.h1 / 8 },
        { name: 'twoThirds', value: (v, r) => (2 * r.h1) / 3 },
        { name: 'sixth', value: (v, r) => r.h1 / 6 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.h) >= 0.03 * r.h,
    },
  ],

  solution: (v, r) => [
    `V = ${v.Q / 1000}/[π(${v.D / 1000})²/4] = ${say(r.V)} m/s. It falls evenly to zero at the end.`,
    `h = f(L/D)V²/(2g) = ${v.f}(${v.L}/${v.D / 1000})(${g(r.V)})²/19.62 = ${say(r.h1)} m.`,
    `At a distance x the flow is Q(1 − x/L), and the loss goes with its square. The mean of (1 − x/L)² over the length is 1/3, so h = ${g(r.h1)}/3 = ${say(r.h)} m. The mean flow of Q/2 would give only a quarter, which is too little.`,
  ],

  refs: ['Water supply: distribution main with an even draw'],

  // Hand-solved: 0.849; 2.94; 0.979.
  reference_instance: { vars: { Q: 15, L: 600, D: 150, f: 0.02 }, answers: ['0.849', '2.94', '0.979'] },

  status: 'verified',
  bank_version: null,
};
