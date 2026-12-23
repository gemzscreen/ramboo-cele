// HGE-WS-RAIN-001 — rain from a school roof: water caught, storage for the dry months, least roof.
// Situation. Original scenario and wording (ROADMAP §3).
import { rainTank } from '../../../js/models/rainTank.js';
import { figRainRoof } from '../../../js/figures/hingesAndHarvest.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-WS-RAIN-001',
  subject: 'HGE',
  topic: 'Water Supply',
  topic_id: 'hge.water-supply',
  subtopic_id: 'hge.water-supply.sources-yield',
  archetype: 'Rain from a school roof: water caught, storage for the dry months, least roof',
  format: 'situation',
  board_frequency: '0/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    A: { min: 150, max: 800, step: 10, unit: 'm²' },
    R: { min: 900, max: 2400, step: 50, unit: 'mm' },
    C: { min: 70, max: 90, step: 5, unit: '%' },
    n: { min: 40, max: 300, step: 10, unit: 'people' },
    q: { min: 5, max: 20, step: 1, unit: 'L' },
    T: { min: 60, max: 150, step: 5, unit: 'days' },
  },
  constraints: [
    { rule: 'the roof catches 1.2 to 5 times what the dry months need', test: (v) => { let r; try { r = rainTank(v); } catch { return false; } return r.V >= 1.2 * r.tank && r.V <= 5 * r.tank; } },
  ],

  stem: 'A school on a small island keeps rain for the dry season. Its roof covers {A} m², seen from above. In the wet season {R:comma} mm of rain falls, and {C}% of the water on the roof reaches the tank. The school has {n} people, and each uses {q} L per day. The dry season lasts {T} days. The water of the tank is used only in this season, when no rain falls.',

  figure: figRainRoof,
  model: rainTank,
  live: null,

  items: [
    {
      ask: 'How much water does the roof bring to the tank in the wet season?',
      pick: 'V', unit: 'm³', sig: 3,
      distractors: [
        { name: 'leftOutLosses', value: (v, r) => (v.A * v.R) / 1000 },
        { name: 'gaveLosses', value: (v, r) => (v.A * v.R) / 1000 - r.V },
        { name: 'dividedByShare', value: (v, r) => (v.A * v.R) / 10 / v.C },
        { name: 'usedDryDays', value: (v, r) => (r.V * v.T) / 365 },
        { name: 'usedWetShareOfYear', value: (v, r) => (r.V * (365 - v.T)) / 365 },
        { name: 'squaredShare', value: (v, r) => (r.V * v.C) / 100 },
      ],
    },
    {
      ask: 'What is the least tank volume that covers the use of the dry season, if the tank is full when the season starts?',
      pick: 'tank', unit: 'm³', sig: 3,
      distractors: [
        { name: 'gaveWaterCaught', value: (v, r) => r.V },
        { name: 'usedMonth', value: (v, r) => r.use * 30 },
        { name: 'addedLosses', value: (v, r) => (100 * r.tank) / v.C },
        { name: 'subtractedFromCatch', value: (v, r) => Math.abs(r.V - r.tank) },
        { name: 'usedWetDays', value: (v, r) => r.use * (365 - v.T) },
        { name: 'tookHalf', value: (v, r) => r.tank / 2 },
      ],
      valid: (x) => x > 1,
    },
    {
      ask: 'What is the least roof area that can fill this tank in the wet season?',
      pick: 'roof', unit: 'm²', sig: 3,
      distractors: [
        { name: 'leftOutLosses', value: (v, r) => (1000 * r.tank) / v.R },
        { name: 'countedLossesTwice', value: (v, r) => (r.roof * 100) / v.C },
        { name: 'gaveWholeRoof', value: (v, r) => v.A },
        { name: 'gaveRoofLeftOver', value: (v, r) => Math.abs(v.A - r.roof) },
        { name: 'usedWholeYear', value: (v, r) => (r.roof * 365) / v.T },
        { name: 'multipliedByShare', value: (v, r) => ((1000 * r.tank) / v.R) * (v.C / 100) },
      ],
      valid: (x) => x > 5,
    },
  ],

  solution: (v, r) => [
    `Water caught: ${v.A}(${v.R / 1000})(${v.C / 100}) = ${say(r.V)} m³.`,
    `Use: ${v.n}(${v.q})/1000 = ${g(r.use)} m³ per day. For ${v.T} days: ${say(r.tank)} m³.`,
    `Least roof: ${g(r.tank)}/[${v.R / 1000}(${v.C / 100})] = ${say(r.roof)} m².`,
    `The whole catch would last ${g(r.days)} days if the tank were large enough to hold it.`,
  ],

  refs: ['Water supply: yield and storage of a rainwater system'],

  // Hand-solved: 300(1.5)(0.8) = 360; 100(15)/1000 × 120 = 180; 180/1.2 = 150.
  reference_instance: { vars: { A: 300, R: 1500, C: 80, n: 100, q: 15, T: 120 }, answers: ['360', '180', '150'] },

  status: 'verified',
  bank_version: null,
};
