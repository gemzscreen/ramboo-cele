// MSTE-CM-CONTRACT-001 — Contracts, bonds and bidding. Definition and judgement questions.
// Original questions and explanations (ROADMAP §3). The format is in js/engine/concept.js.
import { conceptType } from '../../../js/engine/concept.js';

export default conceptType({
  id: 'MSTE-CM-CONTRACT-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.contracts-procurement',
  archetype: 'Contracts, bonds and bidding',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json

  // [question, right answer, wrong answers, why]
  questions: [
    ['Which bond protects the owner if the winning bidder refuses to sign the contract?',
      'Bid bond', ['Performance bond', 'Payment bond', 'Warranty bond'],
      'The bid bond, or bid security, covers the owner’s loss when the winner backs out before signing.'],
    ['Which bond assures the owner that the work will be finished according to the contract?',
      'Performance bond', ['Bid bond', 'Payment bond', 'Fidelity bond'],
      'If the contractor defaults, the surety pays for or arranges the completion, up to the amount of the bond.'],
    ['A supplier delivers steel bars on credit to a contractor. Which bond lets the supplier claim against the surety if the account is left unsettled?',
      'Payment bond', ['Bid bond', 'Performance bond', 'Warranty bond'],
      'A payment bond covers the contractor’s debts to workers, suppliers and subcontractors for the project.'],
    ['Under which contract does the contractor carry the greatest risk of an increase in the quantities of work?',
      'Lump sum contract', ['Unit price contract', 'Cost plus fixed fee contract', 'Cost plus percentage contract'],
      'The price is fixed for the whole work shown on the plans. In a unit price contract the owner pays for the measured quantities.'],
    ['The amount of rock to be excavated is very uncertain. Which contract pays the contractor fairly for the actual quantity?',
      'Unit price contract', ['Lump sum contract', 'Guaranteed maximum price contract', 'Turnkey contract'],
      'The parties agree on a price per cubic meter, and payment follows the measured volume.'],
    ['Why do owners avoid a contract that pays the cost plus a percentage of the cost?',
      'The contractor earns more when the cost goes up', ['The contractor must finance the whole project', 'The contractor cannot change any subcontractor', 'The contractor is paid only when the work is done'],
      'The fee grows with the cost, so there is no reason to save. A fixed fee removes that problem.'],
    ['The owner signs one contract with one firm, which prepares the plans and also puts up the building. What is this arrangement called?',
      'Design-build', ['Design-bid-build', 'Construction management for a fee', 'Separate prime contracts'],
      'One party answers for both, so construction can start before the whole design is finished.'],
    ['A contract sets a fixed amount to be deducted for every day of delay. What is this amount called?',
      'Liquidated damages', ['Retention money', 'Mobilization fee', 'Contingency fund'],
      'It is agreed in advance as a fair estimate of the owner’s loss, so the owner need not prove the actual loss.'],
    ['A part of each progress payment is held back until the work is accepted. What is this called?',
      'Retention money', ['Liquidated damages', 'Advance payment', 'Escalation cost'],
      'It gives the owner a fund for correcting defects and an incentive for the contractor to finish the small remaining items.'],
    ['The owner asks for an added stairway while the building is under construction. Which document changes the contract price and time?',
      'Change order or variation order', ['Notice to proceed', 'Notice of award', 'Punch list'],
      'It describes the added work and the agreed change in price and time. Work done without it may not be paid.'],
    ['Which document tells the contractor to start, and often sets the first day of the contract time?',
      'Notice to proceed', ['Notice of award', 'Certificate of completion', 'Invitation to bid'],
      'The notice of award comes first and tells the bidder that it has won. The contract is signed between the two.'],
    ['Typhoons and earthquakes stop the work for ten days. Which contract clause may give the contractor more time?',
      'Force majeure', ['Retention', 'Subrogation', 'Liquidated damages'],
      'Force majeure covers events that could not be foreseen, or were foreseen but could not be avoided. It normally gives more time, not more profit.'],
    ['Which law now governs government procurement in the Philippines, in place of RA 9184?',
      'Republic Act 12009', ['Republic Act 11058', 'Republic Act 4566', 'Republic Act 6957'],
      'RA 12009, the New Government Procurement Act, was signed in July 2024. RA 11058 is on safety, RA 4566 on contractors’ licences, and RA 6957 was the first build-operate-transfer law, since replaced by RA 11966.'],
  ],

  refs: ['RA 12009 (2024), New Government Procurement Act', 'Standard practice in construction contracts and bonds'],
  status: 'verified',
});
