// Course metadata for CS 423/520 Computer Architecture (Bilkent, Fall 2026):
// identity, instructor, description, logistics, grading, and
// homeworks. The schedule and the reading materials live in their own files
// (metadata-comparch-fall_2026-schedule.js / -readings.js); the build merges
// all three.
//
// During the semester, populate homework materials by replacing 'TBA' with a
// URL (handout, repo, submission). Schedule milestone rows reference homeworks
// by `hw: '<key>'` and pick up links automatically.

module.exports = {
  code: 'CS 423/520',
  title: 'Computer Architecture',
  nav_title: 'CS 423/520 — Fall 2026',
  institution: 'Bilkent University',
  institution_line: 'Bilkent University, Department of Computer Engineering',
  term: 'Fall 2026',
  accent: '#661530',
  accent_dark: '#661530',
  badges: [
    { icon: 'graduation-cap', text: 'Bilkent 3 credits / 5 ECTS' },
  ],
  instructors:
    [
      {
        role: 'Instructor, Faculty at CISPA',
        name: 'Abdullah Giray Yağlıkçı',
        web: 'https://agyaglikci.github.io',
        email: 'giray@cispa.de'
      },
      {
        role: 'Teaching Assistant, Researcher at Alkan Lab in Bilkent University',
        name: 'Meryem Banu Cavlak',
        web: 'https://www.alkanlab.org/team/banu-cavlak',
        email: 'mbanucavlak@gmail.com'
      },
       {
        role: 'Teaching Assistant, Bilkent University',
        name: 'Moein Javid',
        web: 'TBA',
        email: 'moeinjavid@bilkent.edu.tr'
      },
      {
        role: 'Teaching Assistant, Researcher at CISPA',
        name: 'Namhun Kim',
        web: 'https://cispa.de/de/people/c01naki',
        email: 'namhun.kim@cispa.de'
      },
      {
        role: 'Teaching Assistant, Incoming Researcher at CISPA',
        name: 'Sena Filiz',
        web: 'https://cispa.de/de/people/c01safi',
        email: 'senafilizzzzz@gmail.com'
      },
      {
        role: 'Teaching Assistant, Incoming Researcher at CISPA',
        name: 'Betul Aydeger',
        web: 'https://www.linkedin.com/in/betül-aydeğer-262793298/?locale=en',
        email: 'TBA'
      },
      {
        role: 'Teaching Assistant, Guest Researcher at CISPA',
        name: 'Amina Sokoli',
        web: 'https://aminatpwk.github.io/',
        email: 'aminasokoli0602@outlook.com'
      }
    ],
  description: [
    'Basic hardware structure of modern computing platforms: memory systems, storage systems, interconnects, multiprocessors, accelerators, hardware/software cooperation. Key issues in performance, efficiency, scalability, reliability, security, safety, predictability, and quality of service.',
    '<b>Learning outcomes:</b> Understand fundamental principles and the state of the art in computer architecture. Implement and hands-on learn various parts of a modern computing system.',
  ],
  logistics: [
    { label: 'Prerequisite', value: 'CS 224' },
    { label: 'Contact Hours', value: '4 hours of lecture per week' },
    { label: 'Textbook', value: 'Recommended: <em>Computer Architecture, Fifth Edition: A Quantitative Approach</em>, John L. Hennessy and David A. Patterson, 2011, Morgan Kaufmann' },
    { label: 'GenAI Policy', value: 'Allowed as helpers in coding, preparing data visualization scripts, and proofreading the final text. <b>Not allowed</b> for completely taking over any tasks (e.g., implementing mechanisms, conducting simulations, data analysis, and critical paper reviews).' },
  ],
  grading: {
    rows: [
      { component: 'Midterm', type: 'Essay/written', count: 1, contribution: '30%' },
      { component: 'Final', type: 'Essay/written', count: 1, contribution: '30%' },
      { component: 'Homework', type: 'Hands-on assignments', count: 4, contribution: '40%' },
    ],
    notes: [
      '<b>Minimum requirement to qualify for the final exam:</b> the midterm grade must be more than 30%.',
    ],
  },

  homework_intro: 'Four homework assignments (40% total) plus one bonus homework. Handouts, git repositories, and submission links will be posted here when each homework is assigned.',
  homework_note: 'You lose 10\% of your grade for each week late. Late submission cut-off for all homeworks: January 3, 2027, 23:59 (Ankara time). The bonus homework has no late submissions: its deadline is the cut-off.',
  // Date shown on the bonus-HW paper list; update it whenever a reading gets `bonus: true`.
  bonus_list_updated: 'December 3, 2026',
  homeworks: [
    { key: 'hw1', id: 'HW 1', topic: 'In-Order Pipeline', assigned: 'Sep 25', deadline: 'Oct 18', handout: 'TBA', repo: 'TBA', submission: 'https://moodle.bilkent.edu.tr/current/mod/assign/view.php?id=21222&forceview=1', discussion: 'https://github.com/SAL-Research/comparch-fall-2026/discussions/categories/hw1' },
    { key: 'hw2', id: 'HW 2', topic: 'Predicting the Future: Branch Prediction and Prefetching', assigned: 'Oct 23', deadline: 'Nov 8', handout: 'https://github.com/SAL-Research/cs423-fall2026-homeworks/blob/main/hw2/handout.pdf', repo: 'https://github.com/SAL-Research/cs423-fall2026-homeworks/tree/main/hw2', submission: 'https://moodle.bilkent.edu.tr/current/mod/assign/view.php?id=30624', discussion: 'https://github.com/SAL-Research/comparch-fall-2026/discussions/categories/hw2' },
    { key: 'hw3', id: 'HW 3', topic: 'Waiting in Line: DRAM and Memory Scheduling', assigned: 'Nov 28', deadline: 'Dec 13', handout: 'https://github.com/SAL-Research/cs423-fall2026-homeworks/blob/main/hw3/handout.pdf', repo: 'https://github.com/SAL-Research/cs423-fall2026-homeworks/tree/main/hw3', submission: 'https://moodle.bilkent.edu.tr/current/mod/assign/view.php?id=38705&forceview=1', discussion: 'https://github.com/SAL-Research/comparch-fall-2026/discussions/categories/hw3' },
    { key: 'hw4', id: 'HW 4', topic: 'Reliable Memory: DRAM Refresh and Read Disturbance', assigned: 'Dec 14', deadline: 'Dec 31', handout: 'https://github.com/SAL-Research/cs423-fall2026-homeworks/blob/main/hw4/handout.pdf', repo: 'https://github.com/SAL-Research/cs423-fall2026-homeworks/tree/main/hw4', submission: 'https://moodle.bilkent.edu.tr/current/mod/assign/view.php?id=42367', discussion: 'https://github.com/SAL-Research/comparch-fall-2026/discussions/categories/hw4' },
    { key: 'bonus1', id: 'Bonus HW', topic: 'Paper Reviews', list_anchor: 'bonus-papers', assigned: 'Nov 16', deadline: 'Jan 3 (no late submissions)', handout: 'https://github.com/SAL-Research/cs423-fall2026-homeworks/blob/main/bonus1/handout.pdf', repo: 'https://github.com/SAL-Research/cs423-fall2026-homeworks/tree/main/bonus1', submission: 'https://moodle.bilkent.edu.tr/current/mod/assign/view.php?id=35307', discussion: 'https://github.com/SAL-Research/comparch-fall-2026/discussions/categories/bonus-hw-paper-reviews' },
  ],

  footer_notes: [
    'Hosted by <a href="https://cs.bilkent.edu.tr">the Department of Computer Engineering at Bilkent University</a>',
    'Delivered by <a href="https://sal-research.github.io">S4L</a> at <a href="https://www.cispa.de">CISPA</a>',
  ],
};
