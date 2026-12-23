// MSTE-SAFE-LAW-001 — safety and health law for construction: definition and judgement questions.
// Original questions and explanations (ROADMAP §3). The format is in js/engine/concept.js.
import { conceptType } from '../../../js/engine/concept.js';

export default conceptType({
  id: 'MSTE-SAFE-LAW-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.osh-law',
  archetype: 'Safety and health law for construction',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json

  // [question, right answer, wrong answers, why]
  questions: [
    ['Which law strengthened compliance with occupational safety and health standards in the Philippines and set daily fines for violations?',
      'Republic Act 11058', ['Republic Act 544', 'Republic Act 9184', 'Republic Act 4566'],
      'RA 11058 of 2018 is the occupational safety and health law. RA 544 regulates the practice of civil engineering, RA 9184 was the 2003 procurement law and RA 4566 is the contractors’ licence law.'],
    ['Which government department issues and enforces the Occupational Safety and Health Standards on a private building project?',
      'Department of Labor and Employment', ['Department of Public Works and Highways', 'Department of Health', 'Department of Trade and Industry'],
      'The standards were issued under the Labor Code, so DOLE enforces them. DPWH enforces the National Building Code.'],
    ['Under D.O. 13, series of 1998, how should a contractor show the cost of the construction safety and health program in a tender?',
      'As a separate pay item', ['As part of contingencies', 'As part of the contractor’s profit', 'As a deduction from the workers’ wages'],
      'D.O. 13 makes the program an integral part of the project cost, shown as its own pay item, so that safety is not the first thing cut when prices are squeezed.'],
    ['The DOLE finds that the bank beside a footing trench is about to collapse, and the employer has not corrected it. What does RA 11058 allow the mason assigned there to do?',
      'Refuse the work, without reprisal, until the danger is corrected', ['Refuse the work, but only after signing a waiver of his wages', 'Refuse the work only if the safety committee has met and voted', 'Do the work first and file a complaint after the shift'],
      'Section 6 of RA 11058 lets a worker refuse work, without threat or reprisal, when the DOLE has determined that there is imminent danger and the employer has not corrected it. In practice the worker reports the danger at once to the safety officer.'],
    ['Who pays for the hard hats, safety shoes and harnesses required on a construction site?',
      'The employer, at no cost to the workers', ['The workers, through salary deduction', 'The workers and the employer, in equal shares', 'The project owner’s insurer'],
      'Protective equipment must be given free of charge. Charging workers for it is itself a violation.'],
    ['In a project’s safety and health committee under D.O. 13, who sits as chairperson?',
      'The project manager or a representative', ['The most senior worker on the site', 'The building official of the city or municipality', 'The full-time safety officer of the contractor'],
      'The committee is led by the person who can act on its decisions, which is the project manager. The safety officers are members, together with the subcontractors’ safety representatives, health personnel and workers’ representatives.'],
    ['Which training is the minimum required of a Safety Officer 2 under the rules implementing RA 11058?',
      'A 40-hour basic safety and health course', ['An 8-hour safety and health orientation', 'An 80-hour advanced safety and health course', 'A 16-hour first aid and rescue course'],
      'A Safety Officer 2 needs the 40-hour basic course that fits the industry, such as construction. The 8-hour course is for a Safety Officer 1.'],
    ['A worker dies after a fall from a formwork deck. How soon must the employer first notify the DOLE regional office?',
      'Within 24 hours', ['Within 15 days', 'By the 20th day of the next month', 'With the annual report'],
      'A death or permanent total disability must be reported to the DOLE regional office within 24 hours by the fastest means. The written monthly report comes later and does not replace this first notice.'],
    ['What is a condition that is reasonably expected to cause death or serious physical harm called in the safety law?',
      'Imminent danger', ['Near miss', 'Residual risk', 'Occupational illness'],
      'Imminent danger is the ground for a worker’s refusal to work and for a work stoppage order.'],
    ['A trench with no supports puts workers in imminent danger. What can the labor authorities issue to make the operation cease?',
      'A work stoppage order', ['A notice of annual inspection', 'A safety training certificate', 'A certificate of compliance'],
      'The order stays until the danger is corrected. The other three do not stop any work.'],
    ['Under D.O. 13, a construction site must have one safety officer for every ten units of heavy equipment. How is this officer’s duty best described?',
      'Overseeing the safe use of the equipment', ['Approving the purchase of new units', 'Repairing the units after each breakdown', 'Training new drivers for their licences'],
      'D.O. 13 asks for this officer to oversee the use and maintenance of the equipment, on top of the general safety officer of the project.'],
  ],

  refs: ['RA 11058 (2018) and its revised implementing rules, DOLE D.O. 252-25, which replaced D.O. 198-18', 'DOLE D.O. 13, s. 1998', 'Occupational Safety and Health Standards (OSHS)'],
  status: 'verified',
});
