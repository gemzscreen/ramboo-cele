// MSTE-SAFE-PROGRAM-001 — unsafe acts, investigation and safety programs: definition and judgement questions.
// Original questions and explanations (ROADMAP §3). The format is in js/engine/concept.js.
import { conceptType } from '../../../js/engine/concept.js';

export default conceptType({
  id: 'MSTE-SAFE-PROGRAM-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.safety-statistics',
  archetype: 'Unsafe acts, investigation and safety programs',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json

  // [question, right answer, wrong answers, why]
  questions: [
    ['Which of these is an unsafe condition, not an unsafe act?',
      'A frayed electric cord on the shop floor', ['Riding on the hook of a crane', 'Removing the guard from a saw to work faster', 'Standing under a hanging load'],
      'A condition is a state of the place or equipment. The other three are things that a person does.'],
    ['Which of these is an unsafe act?',
      'Using a grinder without eye protection', ['A scaffold plank with a deep crack across it', 'Poor lighting in the stairwell of a building', 'A floor opening left with no cover or guardrail'],
      'An unsafe act is what a person does or fails to do. The other three are unsafe conditions.'],
    ['A hammer falls from the tenth floor and lands beside a worker. No one is hurt. What is this event called?',
      'Near miss', ['Lost-time injury', 'First-aid case', 'Occupational illness'],
      'A near miss had the potential to injure. It is reported and investigated, because the next one may hit someone.'],
    ['What is the main purpose of an accident investigation?',
      'To find the causes and prevent a repeat', ['To decide which worker should be punished', 'To compute the amount of the insurance claim', 'To complete the records before the project closes'],
      'Looking for blame makes people hide facts. The aim is to find the root causes and correct them.'],
    ['Which short daily meeting briefs the crew on the day’s work, its hazards and the precautions?',
      'Toolbox meeting', ['Safety committee meeting', 'Accident investigation', 'Pre-construction conference'],
      'The foreman or safety officer leads it at the start of the shift, close to the work area.'],
    ['A task is broken into steps, the hazards of each step are listed, and a control is set for each hazard. What is this study called?',
      'Job hazard analysis', ['Safety and health inspection', 'Accident investigation', 'Critical path analysis'],
      'It is also called job safety analysis. It is done before the task starts and reviewed when the method changes.'],
    ['Which of these is an indirect cost of an accident?',
      'Lost time of co-workers who helped', ['Hospital bill of the injured worker', 'Ambulance fee and medicine', 'Disability benefit of the injured worker'],
      'Direct costs are the bills of the injury itself. Indirect costs, such as lost time, damage and delay, are hidden and often larger.'],
    ['Which measure uses the number of disabling injuries, not the days lost, for a given number of hours worked?',
      'Frequency rate', ['Severity rate', 'Productivity rate', 'Absence rate'],
      'Frequency uses the number of injuries. Severity uses the days lost, so it shows how serious they were.'],
    ['Two sites work the same hours and have the same number of disabling injuries. Site A lost 20 days and Site B lost 200 days. Which statement is correct?',
      'Same frequency rate, but Site B has the higher severity rate', ['Same severity rate, but Site B has the higher frequency rate', 'Site A has both rates higher', 'Both rates are equal'],
      'The injuries and hours are equal, so the frequency rates are equal. The days lost are ten times more at Site B, and so is its severity rate.'],
    ['In a risk assessment, which two things are combined to rate a risk?',
      'Likelihood and severity of harm', ['Number of workers and hours worked', 'Cost of control and time to install it', 'Age and experience of the worker'],
      'A hazard with a small chance but a deadly result can rank as high as a common one with minor results.'],
    ['Which document gives the health hazards, first aid and safe storage of a chemical delivered to the site?',
      'Safety data sheet', ['Delivery receipt', 'Mill certificate', 'Bill of materials'],
      'The supplier provides a safety data sheet for each hazardous product. It must be kept where the workers can read it.'],
  ],

  refs: ['DOLE D.O. 13, s. 1998', 'OSHS Rule 1050', 'Common safety practice: unsafe acts and conditions, job hazard analysis'],
  status: 'verified',
});
