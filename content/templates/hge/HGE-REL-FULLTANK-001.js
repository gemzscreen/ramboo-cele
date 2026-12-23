// HGE-REL-FULLTANK-001 — closed tank full of liquid on a truck: pressures at the rear, force on the rear wall.
// Situation. Original scenario and wording (ROADMAP §3).
import { fullMovingTank } from '../../../js/models/fullMovingTank.js';
import { figFullTruckTank } from '../../../js/figures/raftsAndNozzles.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-REL-FULLTANK-001',
  subject: 'HGE',
  topic: 'Relative Equilibrium of Liquids',
  topic_id: 'hge.relative-equilibrium-of-liquids',
  subtopic_id: 'hge.relative-equilibrium-of-liquids.linear-acceleration',
  archetype: 'Closed tank full of liquid on a truck: pressures at the rear, force on the rear wall',
  format: 'situation',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 4, max: 9, step: 0.5, unit: 'm' },
    H: { min: 1.2, max: 2, step: 0.1, unit: 'm' },
    b: { min: 1.6, max: 2.4, step: 0.1, unit: 'm' },
    G: { min: 0.72, max: 1, step: 0.02, unit: '' },
    a: { min: 1, max: 3.5, step: 0.25, unit: 'm/s²' },
  },
  constraints: [
    { rule: 'the two parts of the pressure differ', test: (v) => Math.abs(v.a * v.L - 9.81 * v.H) >= 1.5 },
  ],

  stem: 'A truck carries a closed rectangular tank {L} m long, {H} m high and {b} m wide. The tank is completely full of a liquid with a specific gravity of {G}. The only opening is a small hole in the top, right at the front end, where the pressure stays equal to that of the air. The truck speeds up on a level road at a constant {a} m/s². Take the density of water as 1000 kg/m³ and g = 9.81 m/s².',

  figure: figFullTruckTank,
  model: fullMovingTank,
  live: null,

  items: [
    {
      ask: 'Determine the gauge pressure at the top of the rear end.',
      pick: 'pt', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'usedWaterDensity', value: (v, r) => v.a * v.L },
        { name: 'usedHeight', value: (v, r) => v.G * v.a * v.H },
        { name: 'usedHalfLength', value: (v, r) => r.pt / 2 },
        { name: 'usedStaticAndLength', value: (v, r) => 9.81 * v.G * v.L },
        { name: 'usedStaticHead', value: (v, r) => 9.81 * v.G * v.H },
      ],
    },
    {
      ask: 'Determine the gauge pressure at the bottom of the rear end.',
      pick: 'pb', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'gaveStatic', value: (v, r) => 9.81 * v.G * v.H },
        { name: 'usedWaterDensity', value: (v, r) => r.pb / v.G },
        { name: 'subtractedTop', value: (v, r) => Math.abs(9.81 * v.G * v.H - r.pt) },
        { name: 'usedRootOfSquares', value: (v, r) => Math.hypot(r.pt, 9.81 * v.G * v.H) },
        { name: 'gaveMean', value: (v, r) => (r.pt + r.pb) / 2 },
      ],
    },
    {
      ask: 'Determine the force of the liquid on the rear wall.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveFrontWall', value: (v, r) => r.Ff },
        { name: 'usedBottomPressure', value: (v, r) => r.pb * v.H * v.b },
        { name: 'usedTopPressure', value: (v, r) => r.pt * v.H * v.b },
        { name: 'tookTriangle', value: (v, r) => (r.pb * v.H * v.b) / 2 },
        { name: 'gaveOneMeter', value: (v, r) => r.F / v.b },
      ],
    },
  ],

  solution: (v, r) => [
    `The liquid cannot move in the tank, but the pressure must push it along: it grows by ρa on each meter toward the rear.`,
    `Top of the rear end: ${v.G}(${v.a})(${v.L}) = ${say(r.pt)} kPa.`,
    `Going down it grows by ρg as in liquid at rest: ${g(r.pt)} + 9.81(${v.G})(${v.H}) = ${say(r.pb)} kPa.`,
    `Mean pressure on the rear wall: (${g(r.pt)} + ${g(r.pb)})/2 = ${g((r.pt + r.pb) / 2)} kPa. Force: ${g((r.pt + r.pb) / 2)}(${v.H})(${v.b}) = ${say(r.F)} kN.`,
    `Check: the front wall carries ${g(r.Ff)} kN. The difference, ${g(r.F - r.Ff)} kN, equals the mass of the liquid times ${v.a} m/s².`,
  ],

  refs: ['Fluid mechanics: liquids in relative equilibrium, constant acceleration'],

  // Hand-solved: 0.8(2)(6) = 9.6; 9.6 + 12.56 = 22.2; 15.88(3.2) = 50.8.
  reference_instance: { vars: { L: 6, H: 1.6, b: 2, G: 0.8, a: 2 }, answers: ['9.60', '22.2', '50.8'] },

  status: 'verified',
  bank_version: null,
};
