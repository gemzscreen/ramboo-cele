// PSAD-SOM-TEE-001 — T-section in bending: neutral axis, moment of inertia, tension.
// Situation. Original scenario and wording (ROADMAP §3).
import { teeSection } from '../../../js/models/teeSection.js';
import { figTee } from '../../../js/figures/structures.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'PSAD-SOM-TEE-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.beam-stresses',
  archetype: 'T-section in bending: neutral axis, moment of inertia, largest tension',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 120, max: 240, step: 20, unit: 'mm' },
    tf: { min: 30, max: 60, step: 10, unit: 'mm' },
    tw: { min: 30, max: 60, step: 10, unit: 'mm' },
    hw: { min: 120, max: 240, step: 20, unit: 'mm' },
    M: { min: 4, max: 40, step: 1, unit: 'kN·m' },
  },
  constraints: [
    { rule: 'flange at least twice as wide as the web is thick', test: (v) => v.b >= 2 * v.tw },
    { rule: 'tension between 8 and 20 MPa, as for hardwood', test: (v) => { const r = teeSection(v); return r.ft >= 8 && r.ft <= 20; } },
    { rule: 'neutral axis in the web, at least 5 mm below the flange', test: (v) => teeSection(v).y <= v.hw - 5 },
  ],

  stem: 'Two hardwood planks are glued and screwed into a T-beam for a market stall. The flange on top is {b} mm wide and {tf} mm thick, and the web below it is {tw} mm thick and {hw} mm high. '
    + 'At midspan the beam resists a positive (sagging) moment of {M} kN·m. The planks act as one section.',

  figure: figTee,
  model: teeSection,
  live: null,

  items: [
    {
      ask: 'How far is the neutral axis from the bottom of the web?',
      pick: 'y', unit: 'mm', sig: 3,
      distractors: [
        { name: 'gaveDistanceFromTheTop', value: (v, r) => r.h - r.y },
        { name: 'tookMidDepth', value: (v, r) => r.h / 2 },
        { name: 'averagedTheTwoCentroids', value: (v, r) => (r.y1 + r.y2) / 2 },
        { name: 'swappedTheAreas', value: (v, r) => (r.A2 * r.y1 + r.A1 * r.y2) / (r.A1 + r.A2) },
        { name: 'gaveTheWebCentroid', value: (v, r) => r.y2 },
      ],
    },
    {
      ask: 'Determine the moment of inertia of the section about the neutral axis.',
      pick: 'I', unit: '×10⁶ mm⁴', sig: 3,
      distractors: [
        { name: 'forgotTheTransferTerms', value: (v, r) => (v.b * v.tf ** 3 + v.tw * v.hw ** 3) / 12e6 },
        { name: 'tookMomentAboutTheBottom', value: (v, r) => r.I + ((r.A1 + r.A2) * r.y ** 2) / 1e6 },
        { name: 'transferredTheFlangeOnly', value: (v, r) => (v.b * v.tf ** 3 + v.tw * v.hw ** 3) / 12e6 + (r.A1 * (r.y1 - r.y) ** 2) / 1e6 },
        { name: 'tookSolidRectangle', value: (v, r) => (v.b * r.h ** 3) / 12e6 },
        { name: 'tookWebThroughTheFullDepth', value: (v, r) => (v.tw * r.h ** 3) / 12e6 },
      ],
    },
    {
      ask: 'Determine the largest tensile bending stress in the section.',
      pick: 'ft', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'gaveCompressionAtTheTop', value: (v, r) => r.fcTop },
        { name: 'usedMidDepth', value: (v, r) => (v.M * r.h) / (2 * r.I) },
        { name: 'usedTheFullDepth', value: (v, r) => (v.M * r.h) / r.I },
        { name: 'forgotTheTransferTerms', value: (v, r) => (v.M * r.y) / ((v.b * v.tf ** 3 + v.tw * v.hw ** 3) / 12e6) },
        { name: 'usedStressAtTheJoint', value: (v, r) => (v.M * (v.hw - r.y)) / r.I },
      ],
    },
  ],

  solution: (v, r) => [
    `Flange: A<sub>1</sub> = ${v.b}(${v.tf}) = ${g(r.A1)} mm² at ${v.hw} + ${v.tf}/2 = ${g(r.y1)} mm. Web: A<sub>2</sub> = ${v.tw}(${v.hw}) = ${g(r.A2)} mm² at ${g(r.y2)} mm. Both heights are from the bottom.`,
    `Neutral axis: ȳ = [${g(r.A1)}(${g(r.y1)}) + ${g(r.A2)}(${g(r.y2)})]/(${g(r.A1)} + ${g(r.A2)}) = ${f(r.y)} mm from the bottom.`,
    `Flange: ${v.b}(${v.tf})³/12 + ${g(r.A1)}(${g(r.y1)} − ${g(r.y)})² = ${g(r.I1)} × 10⁶ mm⁴. Web: ${v.tw}(${v.hw})³/12 + ${g(r.A2)}(${g(r.y)} − ${g(r.y2)})² = ${g(r.I2)} × 10⁶ mm⁴. Total I = ${f(r.I)} × 10⁶ mm⁴.`,
    `Sagging puts the bottom in tension: f = My/I = ${v.M} × 10⁶(${g(r.y)})/(${g(r.I)} × 10⁶) = ${f(r.ft)} MPa. The top is in compression at ${g(r.fcTop)} MPa.`,
  ],

  refs: ['Centroid of a composite area', 'Parallel-axis theorem: I = Σ(I_g + Ad²)', 'Flexure formula: f = My/I'],

  // Hand-solved: A1 = A2 = 8000 at 180 and 80, y = 130; I = 1.0667 + 20 + 17.0667 + 20 = 58.133; f = 5(130)/58.133 = 11.18.
  reference_instance: { vars: { b: 200, tf: 40, tw: 50, hw: 160, M: 5 }, answers: ['130', '58.1', '11.2'] },

  status: 'verified',
  bank_version: null,
};
