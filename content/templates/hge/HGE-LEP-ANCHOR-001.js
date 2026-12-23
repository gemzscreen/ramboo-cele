// HGE-LEP-ANCHOR-001 — anchor block in sand: passive pressure, safe pull, spacing of the tie rods.
// Situation. Original scenario and wording (ROADMAP §3).
import { anchorBlock } from '../../../js/models/anchorBlock.js';
import { figAnchorBlock } from '../../../js/figures/branchesAndBlocks.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-LEP-ANCHOR-001',
  subject: 'HGE',
  topic: 'Lateral Earth Pressures',
  topic_id: 'hge.lateral-earth-pressures',
  subtopic_id: 'hge.lateral-earth-pressures.rankine',
  archetype: 'Anchor block in sand: passive pressure, safe pull, spacing of the tie rods',
  format: 'situation',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 1.2, max: 2.6, step: 0.1, unit: 'm' },
    y: { min: 16, max: 19, step: 0.5, unit: 'kN/m³' },
    q: { min: 28, max: 38, step: 1, unit: '°' },
    FS: { min: 1.5, max: 2.5, step: 0.25, unit: '' },
    T: { min: 50, max: 200, step: 5, unit: 'kN' },
  },
  constraints: [
    { rule: 'the rods are 1.2 to 4 m apart', test: (v) => { let r; try { r = anchorBlock(v); } catch { return false; } return r.s >= 1.2 && r.s <= 4; } },
  ],

  stem: 'The tie rods of a sheet pile wall are held by a long concrete block. The block goes from the ground surface down to a depth of {H} m, in dry sand with a unit weight of {y} kN/m³ and an angle of friction of {q}°. The rods pull the block toward the wall, at the level where the block does not turn. The block is far enough from the wall to use the full Rankine pressures on its two vertical faces. Neglect friction on the faces and under the block. The factor of safety on the net resistance of the sand is {FS}, and each rod carries {T} kN.',

  figure: figAnchorBlock,
  model: anchorBlock,
  live: null,

  items: [
    {
      ask: 'Determine the full passive force of the sand for each meter of the block.',
      pick: 'Pp', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'leftOutHalf', value: (v, r) => 2 * r.Pp },
        { name: 'gaveActive', value: (v, r) => r.Pa },
        { name: 'usedAtRest', value: (v, r) => r.Pp * r.Ka * (1 - Math.sin((v.q * Math.PI) / 180)) },
        { name: 'leftOutFactor', value: (v, r) => r.Pp * r.Ka },
        { name: 'usedRootOfFactor', value: (v, r) => r.Pp / Math.sqrt(r.Kp) },
        { name: 'subtractedActive', value: (v, r) => r.Pp - r.Pa },
      ],
    },
    {
      ask: 'What pull for each meter may the block safely take?',
      pick: 'safe', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'leftOutActive', value: (v, r) => r.Pp / v.FS },
        { name: 'gaveUltimate', value: (v, r) => r.Pp - r.Pa },
        { name: 'addedActive', value: (v, r) => (r.Pp + r.Pa) / v.FS },
        { name: 'safetyOnPassiveOnly', value: (v, r) => r.Pp / v.FS - r.Pa },
        { name: 'usedSafetyTwice', value: (v, r) => (r.Pp - r.Pa) / v.FS ** 2 },
      ],
      valid: (x) => x > 2,
    },
    {
      ask: 'How far apart may the rods be?',
      pick: 's', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutSafety', value: (v, r) => r.s / v.FS },
        { name: 'usedPassiveOnly', value: (v, r) => v.T / (r.Pp / v.FS) },
        { name: 'usedInverse', value: (v, r) => r.safe / v.T },
        { name: 'usedTwoRods', value: (v, r) => 2 * r.s },
        { name: 'usedSafetyTwice', value: (v, r) => r.s * v.FS },
        { name: 'usedPressureAtBase', value: (v, r) => (v.T * v.FS) / (v.y * v.H * r.Kp) },
        { name: 'tookHalf', value: (v, r) => r.s / 2 },
      ],
      valid: (x) => x > 0.6,
    },
  ],

  solution: (v, r) => [
    `K<sub>p</sub> = tan²(45° + ${v.q}°/2) = ${g(r.Kp)}, and K<sub>a</sub> = 1/K<sub>p</sub> = ${g(r.Ka)}.`,
    `Passive force on the face toward the wall: ½(${g(r.Kp)})(${v.y})(${v.H})² = ${say(r.Pp)} kN/m.`,
    `Active force on the other face, which helps the rods: ½(${g(r.Ka)})(${v.y})(${v.H})² = ${g(r.Pa)} kN/m.`,
    `Safe pull: (${g(r.Pp)} − ${g(r.Pa)})/${v.FS} = ${say(r.safe)} kN/m.`,
    `Spacing: ${v.T}/${g(r.safe)} = ${say(r.s)} m.`,
  ],

  refs: ['Foundation engineering: anchor blocks near the ground surface, Rankine pressures'],

  // Hand-solved: ½(3)(18)(1.6)² = 69.1; active 7.68, (69.12 − 7.68)/2 = 30.7; 54/30.72 = 1.76.
  reference_instance: { vars: { H: 1.6, y: 18, q: 30, FS: 2, T: 54 }, answers: ['69.1', '30.7', '1.76'] },

  status: 'verified',
  bank_version: null,
};
