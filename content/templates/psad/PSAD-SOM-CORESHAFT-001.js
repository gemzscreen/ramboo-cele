// PSAD-SOM-CORESHAFT-001 — steel tube on a metal core, twisted together: torque in the core, stress in the tube, angle of twist.
// Situation. Original scenario and wording (ROADMAP §3).
import { coreShaft } from '../../../js/models/coreShaft.js';
import { figCoreShaft } from '../../../js/figures/propsAndAnchors.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-CORESHAFT-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.torsion',
  archetype: 'Steel tube on a metal core, twisted together: torque in the core, stress in the tube, angle of twist',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 60, max: 110, step: 5, unit: 'mm' },
    d: { min: 35, max: 80, step: 5, unit: 'mm' },
    G: { min: 80, max: 80, step: 1, unit: 'GPa' },
    Gc: { min: 26, max: 44, step: 18, unit: 'GPa' },
    T: { min: 2, max: 12, step: 0.5, unit: 'kN·m' },
    L: { min: 1.2, max: 3, step: 0.2, unit: 'm' },
  },
  constraints: [
    { rule: 'the tube has a fair wall', test: (v) => v.d >= 0.55 * v.D && v.d <= 0.8 * v.D },
    { rule: 'the stress is 35 to 90 MPa', test: (v) => { let r; try { r = coreShaft(v); } catch { return false; } return r.q >= 35 && r.q <= 90; } },
  ],

  stem: 'A solid metal core {d} mm in diameter is fixed tightly inside a steel tube with an outside diameter of {D} mm, so that both turn as one shaft {L} m long. The shear modulus is {G} GPa for the steel and {Gc} GPa for the core. A torque of {T} kN·m twists the shaft, and all stresses stay elastic.',

  figure: figCoreShaft,
  model: coreShaft,
  live: null,

  items: [
    {
      ask: 'How much of the torque does the core carry?',
      pick: 'Tc', unit: 'N·m', sig: 3,
      distractors: [
        { name: 'likeSteel', value: (v, r) => (1000 * v.T * r.Jc) / (r.Jc + r.Jt) },
        { name: 'byArea', value: (v, r) => (1000 * v.T * v.Gc * v.d ** 2) / (v.G * (v.D ** 2 - v.d ** 2) + v.Gc * v.d ** 2) },
        { name: 'ratioOnly', value: (v, r) => (1000 * v.T * v.Gc * r.Jc) / (v.G * r.Jt) },
        { name: 'evenShare', value: (v, r) => 500 * v.T },
        { name: 'tubeAsSolid', value: (v, r) => (1000 * v.T * v.Gc * r.Jc) / (v.G * (r.Jt + r.Jc) + v.Gc * r.Jc) },
        { name: 'swapped', value: (v, r) => (1000 * v.T * v.G * r.Jc) / (v.Gc * r.Jt + v.G * r.Jc) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Tc) >= 0.03 * r.Tc,
    },
    {
      ask: 'Determine the largest shear stress in the steel tube.',
      pick: 'q', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'tubeAlone', value: (v, r) => (1e6 * v.T * v.D) / (2 * r.Jt) },
        { name: 'solidSteel', value: (v, r) => (1e6 * v.T * v.D) / (2 * (r.Jt + r.Jc)) },
        { name: 'atInside', value: (v, r) => (r.q * v.d) / v.D },
        { name: 'inTheCore', value: (v, r) => r.qc },
        { name: 'usedDiameter', value: (v, r) => 2 * r.q },
        { name: 'evenShare', value: (v, r) => r.q / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.015 * r.q,
    },
    {
      ask: 'Through what angle does one end of the shaft turn against the other?',
      pick: 'a', unit: '°', sig: 3,
      distractors: [
        { name: 'tubeAlone', value: (v, r) => (r.a * 1000 * v.T) / r.Tt },
        { name: 'radians', value: (v, r) => (r.a * Math.PI) / 180 },
        { name: 'coreAlone', value: (v, r) => (r.a * 1000 * v.T) / r.Tc },
        { name: 'doubled', value: (v, r) => 2 * r.a },
        { name: 'halfOnly', value: (v, r) => r.a / 2 },
        { name: 'allAsCore', value: (v, r) => (1000 * v.T * 1000 * v.L * 180) / (Math.PI * v.Gc * (r.Jt + r.Jc)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.a) >= 0.015 * r.a,
    },
  ],

  solution: (v, r) => [
    `Both parts turn by the same angle, so each takes torque in proportion to GJ. J<sub>core</sub> = (π/32)(${v.d})⁴ = ${g(r.Jc / 1e6)} × 10⁶ mm⁴ and J<sub>tube</sub> = (π/32)(${v.D}⁴ − ${v.d}⁴) = ${g(r.Jt / 1e6)} × 10⁶ mm⁴. The core takes ${v.Gc}(${g(r.Jc / 1e6)})/[${v.G}(${g(r.Jt / 1e6)}) + ${v.Gc}(${g(r.Jc / 1e6)})] = ${g(r.s)} of the torque: ${say(r.Tc)} N·m.`,
    `The tube takes the other ${g(r.Tt)} N·m. τ = Tr/J = ${g(1000 * r.Tt)}(${v.D / 2})/(${g(r.Jt / 1e6)} × 10⁶) = ${say(r.q)} MPa at its outside.`,
    `θ = TL/(GJ), taken for the tube alone with its own part: ${g(1000 * r.Tt)}(${g(1000 * v.L)})/[${1000 * v.G}(${g(r.Jt / 1e6)} × 10⁶)] = ${g((r.a * Math.PI) / 180)} rad = ${say(r.a)}°. The tube without the core would turn ${g((r.a * 1000 * v.T) / r.Tt)}°.`,
  ],

  refs: ['Strength of materials: torsion of shafts of two materials'],

  // Hand-solved: 4000(26/1226); from K; from K.
  reference_instance: { vars: { D: 80, d: 50, G: 80, Gc: 26, T: 4, L: 2 }, answers: ['221', '44.4', '1.59'] },

  status: 'verified',
  bank_version: null,
};
