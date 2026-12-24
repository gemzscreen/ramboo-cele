// HGE-LATERAL-QUAKE-001 — wall in an earthquake: usual push, added push, height of the whole push.
// Situation. Original scenario and wording (ROADMAP §3).
import { quakeWall } from '../../../js/models/quakeWall.js';
import { figQuakeWall } from '../../../js/figures/quakesAndCreep.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-LATERAL-QUAKE-001',
  subject: 'HGE',
  topic: 'Lateral Earth Pressures',
  topic_id: 'hge.lateral-earth-pressures',
  subtopic_id: 'hge.lateral-earth-pressures.coulomb',
  archetype: 'Wall in an earthquake: usual push, added push, height of the whole push',
  format: 'situation',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 4, max: 8, step: 0.5, unit: 'm' },
    g: { min: 16, max: 20, step: 0.5, unit: 'kN/m³' },
    q: { min: 30, max: 38, step: 1, unit: '°' },
    Ke: { min: 0.38, max: 0.6, step: 0.01, unit: '' },
  },
  constraints: [
    { rule: 'the earthquake adds a quarter to all of the usual push', test: (v) => { let r; try { r = quakeWall(v); } catch { return false; } return r.dP >= 0.25 * r.Pa && r.dP <= r.Pa; } },
  ],

  stem: 'A smooth upright wall {H} m high holds level, dry sand with a unit weight of {g} kN/m³ and a friction angle of {q}°. For the design earthquake, the coefficient for the whole push of the sand is K<sub>AE</sub> = {Ke}. The part that the earthquake adds to the usual active push acts at 0.6 of the height of the wall. Leave out the vertical shaking. Take 1 m of wall.',

  figure: figQuakeWall,
  model: quakeWall,
  live: null,

  items: [
    {
      ask: 'Determine the usual active push, without an earthquake.',
      pick: 'Pa', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'withQuake', value: (v, r) => r.Pe },
        { name: 'passive', value: (v, r) => (v.g * v.H * v.H) / 2 / r.Ka },
        { name: 'atRest', value: (v, r) => ((1 - Math.sin((v.q * Math.PI) / 180)) * v.g * v.H * v.H) / 2 },
        { name: 'leftOutHalf', value: (v, r) => 2 * r.Pa },
        { name: 'leftOutK', value: (v, r) => (v.g * v.H * v.H) / 2 },
        { name: 'pressureOnly', value: (v, r) => r.Ka * v.g * v.H },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Pa) >= 0.03 * r.Pa,
    },
    {
      ask: 'Determine the push that the earthquake adds.',
      pick: 'dP', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'wholePush', value: (v, r) => r.Pe },
        { name: 'leftOutHalf', value: (v, r) => 2 * r.dP },
        { name: 'usualPush', value: (v, r) => r.Pa },
        { name: 'sumOfBoth', value: (v, r) => r.Pe + r.Pa },
        { name: 'triangleTo06', value: (v, r) => 0.6 * r.dP },
        { name: 'coefficientOnly', value: (v, r) => (v.Ke * v.g * v.H * v.H) / 2 / (1 + r.Ka) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.dP) >= 0.03 * r.dP,
    },
    {
      ask: 'How high above the base does the whole push in the earthquake act?',
      pick: 'z', unit: 'm', sig: 3,
      distractors: [
        { name: 'third', value: (v, r) => v.H / 3 },
        { name: 'addedPart', value: (v, r) => 0.6 * v.H },
        { name: 'meanHeight', value: (v, r) => ((1 / 3 + 0.6) * v.H) / 2 },
        { name: 'half', value: (v, r) => v.H / 2 },
        { name: 'fromTheTop', value: (v, r) => v.H - r.z },
        { name: 'swapped', value: (v, r) => ((r.dP * v.H) / 3 + 0.6 * v.H * r.Pa) / r.Pe },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.z) >= 0.03 * r.z,
    },
  ],

  solution: (v, r) => [
    `K<sub>a</sub> = tan²(45° − ${v.q}°/2) = ${g(r.Ka)}. P<sub>a</sub> = ½(${g(r.Ka)})(${v.g})(${v.H})² = ${say(r.Pa)} kN per meter.`,
    `Whole push: ½(${v.Ke})(${v.g})(${v.H})² = ${g(r.Pe)} kN per meter. The earthquake adds ${g(r.Pe)} − ${g(r.Pa)} = ${say(r.dP)} kN per meter.`,
    `The usual push acts at ${g(v.H / 3)} m and the added part at 0.6(${v.H}) = ${g(0.6 * v.H)} m. z = [${g(r.Pa)}(${g(v.H / 3)}) + ${g(r.dP)}(${g(0.6 * v.H)})]/${g(r.Pe)} = ${say(r.z)} m. The larger arm makes overturning grow faster than the push.`,
  ],

  refs: ['Lateral earth pressure in an earthquake (Mononobe-Okabe, Seed-Whitman)'],

  // Hand-solved: 108; 54; 410.4/162.
  reference_instance: { vars: { H: 6, g: 18, q: 30, Ke: 0.5 }, answers: ['108', '54.0', '2.53'] },

  status: 'verified',
  bank_version: null,
};
