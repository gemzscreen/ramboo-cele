// PSAD-SOM-BIMETAL-001 — strip of two metals that is warmed: radius of the curve, movement of the tip, force that holds it straight.
// Situation. Original scenario and wording (ROADMAP §3).
import { bimetalStrip } from '../../../js/models/bimetalStrip.js';
import { figBimetal } from '../../../js/figures/spansAndStrips.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-BIMETAL-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.axial-stress-strain',
  archetype: 'Strip of two metals that is warmed: radius of the curve, movement of the tip, force that holds it straight',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    t: { min: 0.4, max: 1.5, step: 0.1, unit: 'mm' },
    b: { min: 8, max: 24, step: 2, unit: 'mm' },
    L: { min: 60, max: 180, step: 10, unit: 'mm' },
    E2: { min: 70, max: 110, step: 5, unit: 'GPa' },
    a2: { min: 17, max: 24, step: 1, unit: '×10⁻⁶/°C' },
    T: { min: 30, max: 120, step: 5, unit: '°C' },
  },
  constraints: [
    { rule: 'the tip moves 2 to 20 mm', test: (v) => { let r; try { r = bimetalStrip(v); } catch { return false; } return r.y >= 2 && r.y <= 20 && r.y <= 0.12 * v.L; } },
  ],

  stem: 'The switch of a fire alarm uses a strip of steel joined along its whole length to a strip of another metal. Each strip is {t} mm thick and {b} mm wide. The steel has E = 200 GPa and α = 12 × 10⁻⁶/°C, and the other metal has E = {E2} GPa and α = {a2} × 10⁻⁶/°C. The double strip is held at one end, and its free length is {L} mm. It is straight at first and is then warmed by {T}°C. For two strips of equal thickness, the curvature is 1/ρ = 24(α₂ − α₁)ΔT/[h(14 + n + 1/n)], where h is the thickness of both strips together and n is the ratio of their moduli.',

  figure: figBimetal,
  model: bimetalStrip,
  live: null,

  items: [
    {
      ask: 'Determine the radius of curvature of the warmed strip.',
      pick: 'rho', unit: 'm', sig: 3,
      distractors: [
        { name: 'oneThickness', value: (v, r) => r.rho / 2 },
        { name: 'usedOnlyOther', value: (v, r) => (r.rho * (v.a2 - 12)) / v.a2 },
        { name: 'leftOutRatio', value: (v, r) => (r.rho * 14) / (14 + r.n + 1 / r.n) },
        { name: 'addedExpansion', value: (v, r) => (r.rho * (v.a2 - 12)) / (v.a2 + 12) },
        { name: 'freeSlip', value: (v, r) => (2 * v.t) / (1000 * (v.a2 - 12) * 1e-6 * v.T) },
        { name: 'meanLine', value: (v, r) => v.t / (1000 * (v.a2 - 12) * 1e-6 * v.T) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.rho) >= 0.02 * r.rho,
    },
    {
      ask: 'How far does the free end move sideways?',
      pick: 'y', unit: 'mm', sig: 3,
      distractors: [
        { name: 'noHalf', value: (v, r) => 2 * r.y },
        { name: 'likeLoad', value: (v, r) => (2 * r.y) / 3 },
        { name: 'beamMiddle', value: (v, r) => r.y / 4 },
        { name: 'freeSlip', value: (v, r) => ((v.a2 - 12) * 1e-6 * v.T * v.L ** 2) / (4 * v.t) },
        { name: 'freeExpansion', value: (v, r) => (v.a2 - 12) * 1e-6 * v.T * v.L },
        { name: 'usedOnlyOther', value: (v, r) => (r.y * v.a2) / (v.a2 - 12) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.03 * r.y,
    },
    {
      ask: 'What force at the free end brings it back to its first position? For the double strip, EI = bt³[(E₁ + E₂)/12 + E₁E₂/(E₁ + E₂)], where t is the thickness of one metal.',
      pick: 'P', unit: 'N', sig: 3,
      distractors: [
        { name: 'loose', value: (v, r) => (1.5 * r.k * v.b * v.t ** 3 * 1000 * (200 + v.E2)) / (12 * v.L) },
        { name: 'likeUniform', value: (v, r) => (8 * r.P) / 3 },
        { name: 'endMoment', value: (v, r) => (2 * r.P) / 3 },
        { name: 'allSteel', value: (v, r) => (1.5 * r.k * 200000 * v.b * (2 * v.t) ** 3) / (12 * v.L) },
        { name: 'allOther', value: (v, r) => (1.5 * r.k * 1000 * v.E2 * v.b * (2 * v.t) ** 3) / (12 * v.L) },
        { name: 'noHalf', value: (v, r) => 2 * r.P },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.03 * r.P,
    },
  ],

  solution: (v, r) => [
    `n = ${v.E2}/200 = ${g(r.n)}, so 14 + n + 1/n = ${g(14 + r.n + 1 / r.n)}. h = 2(${v.t}) = ${g(2 * v.t)} mm. 1/ρ = 24(${v.a2 - 12} × 10⁻⁶)(${v.T})/[${g(2 * v.t)}(${g(14 + r.n + 1 / r.n)})] = ${g(r.k * 1e6)} × 10⁻⁶ per mm, and ρ = ${say(r.rho)} m.`,
    `The curvature is the same along the whole strip, so the tip moves L²/(2ρ) = ${v.L}²/[2(${g(1000 * r.rho)})] = ${say(r.y)} mm, toward the steel, which grows less.`,
    `EI = ${v.b}(${v.t})³(1000)[(200 + ${v.E2})/12 + 200(${v.E2})/(200 + ${v.E2})] = ${g(r.EI)} N·mm². A force at the tip moves it by PL³/(3EI), so P = 3EIy/L³ = 3(${g(r.EI)})(${g(r.y)})/${v.L}³ = ${say(r.P)} N. This is the force with which the strip presses on a contact that keeps the tip from moving.`,
  ],

  refs: ['Strength of materials: thermal stress in composite bars, deflection'],

  // Hand-solved: n = 0.5: 16.5; 24(7e-6)(75)/(1.6 x 16.5) = 4.77273e-4; y = 100^2 k/2.
  reference_instance: { vars: { t: 0.8, b: 12, L: 100, E2: 100, a2: 19, T: 75 }, answers: ['2.10', '2.39', '4.03'] },

  status: 'verified',
  bank_version: null,
};
