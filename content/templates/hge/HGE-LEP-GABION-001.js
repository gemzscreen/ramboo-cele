// HGE-LEP-GABION-001 — wall of stone baskets: weight, safety against sliding, safety against overturning.
// Situation. Original scenario and wording (ROADMAP §3).
import { gabionWall } from '../../../js/models/gabionWall.js';
import { figGabion } from '../../../js/figures/guttersAndGabions.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-LEP-GABION-001',
  subject: 'HGE',
  topic: 'Lateral Earth Pressures',
  topic_id: 'hge.lateral-earth-pressures',
  subtopic_id: 'hge.lateral-earth-pressures.retaining-walls',
  archetype: 'Wall of stone baskets: weight, safety against sliding, safety against overturning',
  format: 'situation',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 1.5, max: 2.5, step: 0.25, unit: 'm' },
    n: { min: 30, max: 40, step: 5, unit: '%' },
    gs: { min: 25, max: 27, step: 1, unit: 'kN/m³' },
    g: { min: 17, max: 19, step: 0.5, unit: 'kN/m³' },
    q: { min: 30, max: 36, step: 1, unit: '°' },
    u: { min: 0.5, max: 0.6, step: 0.05, unit: '' },
  },
  constraints: [
    { rule: 'the wall is safe enough to be worth checking', test: (v) => { let r; try { r = gabionWall(v); } catch { return false; } return r.Fs >= 1.2 && r.Fs <= 2.8 && r.Fo >= 1.5 && r.Fo <= 6; } },
  ],

  stem: 'A wall is built of wire baskets filled with stone. It has three layers, each 1 m high. The lowest layer is {b} m wide. The middle layer is 0.5 m narrower than the lowest one, and the top layer is 1 m narrower than the lowest one. The back is straight and vertical. Solid stone weighs {gs} kN/m³, and {n}% of the volume of a basket is empty. The dry sand behind the wall is level with its top, weighs {g} kN/m³ and has φ = {q}°. Use Rankine’s theory, with no friction on the back of the wall and no resistance in front.',

  figure: figGabion,
  model: gabionWall,
  live: null,

  items: [
    {
      ask: 'Determine the weight of 1 m of the wall.',
      pick: 'W', unit: 'kN', sig: 3,
      distractors: [
        { name: 'solidStone', value: (v, r) => (100 * r.W) / (100 - v.n) },
        { name: 'voidsOnly', value: (v, r) => (r.W * v.n) / (100 - v.n) },
        { name: 'allWide', value: (v, r) => 3 * v.b * r.gg },
        { name: 'oneLayer', value: (v, r) => v.b * r.gg },
        { name: 'allNarrow', value: (v, r) => 3 * (v.b - 1) * r.gg },
        { name: 'sandInVoids', value: (v, r) => r.W + ((v.n * v.g) / 100) * (3 * v.b - 1.5) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.W) >= 0.03 * r.W,
    },
    {
      ask: 'Determine the factor of safety against sliding, with a friction factor of {u} under the wall.',
      pick: 'Fs', unit: '', sig: 3,
      distractors: [
        { name: 'leftOutFriction', value: (v, r) => r.W / r.Pa },
        { name: 'solidStone', value: (v, r) => (100 * r.Fs) / (100 - v.n) },
        { name: 'atRest', value: (v, r) => (v.u * r.W) / (4.5 * v.g * (1 - Math.sin((v.q * Math.PI) / 180))) },
        { name: 'leftOutHalf', value: (v, r) => r.Fs / 2 },
        { name: 'sandFriction', value: (v, r) => (r.Fs * Math.tan((v.q * Math.PI) / 180)) / v.u },
        { name: 'twoThirds', value: (v, r) => (2 * r.Fs) / 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Fs) >= 0.03 * r.Fs,
    },
    {
      ask: 'Determine the factor of safety against overturning about the toe.',
      pick: 'Fo', unit: '', sig: 3,
      distractors: [
        { name: 'middleArm', value: (v, r) => (r.W * v.b) / 2 / r.Pa },
        { name: 'halfHeight', value: (v, r) => r.Fo / 1.5 },
        { name: 'twoThirdsHeight', value: (v, r) => r.Fo / 2 },
        { name: 'fullArm', value: (v, r) => (r.W * v.b) / r.Pa },
        { name: 'sliding', value: (v, r) => r.Fs },
        { name: 'straightFront', value: (v, r) => (r.gg * (v.b * v.b + (v.b - 0.5) ** 2 + (v.b - 1) ** 2)) / 2 / r.Pa },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Fo) >= 0.03 * r.Fo,
    },
  ],

  solution: (v, r) => [
    `A basket weighs ${v.gs}(1 − ${v.n / 100}) = ${g(r.gg)} kN/m³. W = ${g(r.gg)}(1)(${v.b} + ${g(v.b - 0.5)} + ${g(v.b - 1)}) = ${say(r.W)} kN.`,
    `K<sub>a</sub> = tan²(45° − ${v.q}°/2) = ${g(r.Ka)}. P = ½(${g(r.Ka)})(${v.g})(3)² = ${g(r.Pa)} kN. ${v.u}(${g(r.W)})/${g(r.Pa)} = ${say(r.Fs)}.${r.Fs < 1.5 ? ' This is below the usual 1.5, so the wall should be wider.' : ''}`,
    `Each layer ends at the straight back, so its middle lies ${v.b} minus half its own width from the toe. Resisting moment: ${g(r.gg)}[${v.b}(${g(v.b / 2)}) + ${g(v.b - 0.5)}(${g(v.b - (v.b - 0.5) / 2)}) + ${g(v.b - 1)}(${g(v.b - (v.b - 1) / 2)})] = ${g(r.Mr)} kN·m. The sand pushes at a height of 1 m: ${g(r.Pa)}(1) = ${g(r.Pa)} kN·m. ${g(r.Mr)}/${g(r.Pa)} = ${say(r.Fo)}. Water runs out through the stones, so no water pressure builds up behind such a wall.`,
  ],

  refs: ['Geotechnical: gravity walls, Rankine’s theory'],

  // Hand-solved: 67.5; 1.25; 2.99.
  reference_instance: { vars: { b: 2, n: 40, gs: 25, g: 18, q: 30, u: 0.5 }, answers: ['67.5', '1.25', '2.99'] },

  status: 'verified',
  bank_version: null,
};
