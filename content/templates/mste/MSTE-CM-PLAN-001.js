// MSTE-CM-PLAN-001 — Planning, scheduling and control. Definition and judgement questions.
// Original questions and explanations (ROADMAP §3). The format is in js/engine/concept.js.
import { conceptType } from '../../../js/engine/concept.js';

export default conceptType({
  id: 'MSTE-CM-PLAN-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.network-scheduling',
  archetype: 'Planning, scheduling and control',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json

  // [question, right answer, wrong answers, why]
  questions: [
    ['What is true of the critical path of a project network?',
      'It is the longest path and sets the project duration', ['It is the shortest path through the network', 'It is the path with the most activities', 'It is the path with the highest cost'],
      'Any delay on this path delays the project. A path with few but long activities can be critical.'],
    ['An activity has a total float of zero. What does this mean?',
      'A delay in it delays the whole project', ['It can be left out of the schedule', 'It takes no time to finish', 'It can start at any time'],
      'When the deadline equals the computed finish, zero total float marks a critical activity. With a later deadline, even the critical path has some float.'],
    ['Which float can be used without delaying the early start of any following activity?',
      'Free float', ['Total float', 'Negative float', 'Project buffer'],
      'Total float is shared along a path. Using it may push the next activities, but it does not delay the end of the project.'],
    ['Which chart shows activities as horizontal bars along a time scale?',
      'Gantt chart', ['S-curve', 'Pareto chart', 'Histogram of labor'],
      'It is easy to read, but a simple bar chart does not show which activities depend on which.'],
    ['What does the S-curve of a project show?',
      'Cumulative cost or progress against time', ['Daily number of workers against time', 'Strength of concrete against age', 'Hourly output against equipment size'],
      'Work starts slowly, speeds up in the middle and slows at the end, which gives the S shape. Planned and actual curves are compared.'],
    ['Workers are moved among activities with float so that the daily crew size stays nearly even. What is this called?',
      'Resource leveling', ['Crashing', 'Fast-tracking', 'Value engineering'],
      'Leveling avoids hiring and laying off workers in peaks. Crashing adds resources to shorten the time. When only the available float is used, some references call it resource smoothing.'],
    ['To shorten a project by crashing, which activity should be shortened first?',
      'The critical activity with the lowest cost slope', ['The longest activity with the most float', 'The critical activity with the highest cost slope', 'The activity with the largest crew'],
      'Only critical activities shorten the project. The lowest added cost per day saved comes first, and the critical path is checked again after each step.'],
    ['Activities that were planned one after another are overlapped to save time. What is this called?',
      'Fast-tracking', ['Resource leveling', 'Crashing', 'Outsourcing'],
      'Fast-tracking adds the risk of rework, because a part may start before the earlier one is final. Crashing adds cost instead.'],
    ['As a project is shortened below its normal duration, what happens to the direct and the indirect costs?',
      'Direct cost rises and indirect cost falls', ['Both rise', 'Both fall', 'Direct cost falls and indirect cost rises'],
      'Overtime and larger crews raise the direct cost. A shorter project needs fewer days of office, supervision and rentals.'],
    ['How does PERT differ from the basic critical path method?',
      'It uses three time estimates for each activity', ['It does not show the sequence of activities', 'It applies only to projects with repeated units', 'It needs the actual cost of each activity'],
      'PERT uses the optimistic, most likely and pessimistic times to get an expected time and a variance.'],
    ['The earned value of a project is less than its actual cost. What does this show?',
      'The work done has cost more than budgeted', ['The project is ahead of schedule', 'The project will finish early', 'The budget was set too high'],
      'Earned value is the budgeted cost of the work done. A cost performance index below 1 means a cost overrun.'],
    ['The function of a costly part is studied to find a cheaper way that performs as well. What is this called?',
      'Value engineering', ['Quality assurance', 'Cost indexing', 'Resource leveling'],
      'The aim is the same function and quality at a lower total cost. It pays most when done early in the design.'],
  ],

  refs: ['Critical path method and PERT', 'Earned value method', 'Standard construction management practice'],
  status: 'verified',
});
