export const github = 'https://github.com/AbdallahThyab1';

type Project = {
  slug: string;
  name: string;
  repo: string;
  demo?: string;
  discipline: string;
  summary: string;
  stack: string[];
  problem: string;
  approach: string;
  decision: string;
};

export const projects: Project[] = [
  {
    slug: 'mihnati',
    name: 'Mihnati · مِهنتي',
    repo: 'Mihnati',
    discipline: 'Mobile applications',
    summary:
      'Find local services in Palestine by describing a problem, browsing categories or exploring a map.',
    stack: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'Gemini'],
    problem:
      'A customer can describe a leaking pipe without knowing which service category to search. A relevant match also needs to be close enough to help.',
    approach:
      'Mihnati pairs natural-language search with categories and provider profiles. The same search can continue on a map, where tapping a marker opens information about the provider.',
    decision:
      'A Supabase Edge Function handles Gemini requests outside the mobile client. A WebView hosts Leaflet and OpenStreetMap inside the Expo app. Category browsing gives customers a direct path when they already know what they need.',
  },
  {
    slug: 'nextstep',
    name: 'NextStep',
    repo: 'nextstep-platform',
    demo: 'https://nextstep-platform.onrender.com',
    discipline: 'Backend & AI integration',
    summary:
      'Turn a programming assessment into a learning roadmap with milestones that learners can revisit.',
    stack: ['JavaScript', 'Node.js', 'Express.js', 'Gemini'],
    problem:
      'A beginner deciding between mobile, frontend and backend development needs a starting point. A list of courses alone gives little guidance about which skills to practice first.',
    approach:
      'Learners answer 20 questions about their skills and goals. Gemini analyzes the responses and recommends a path. Learners can resume the assessment, explore tracks and mark individual steps complete.',
    decision:
      'The Express server separates Gemini integration from the browser interface. The assessment collects the inputs for a recommendation, while the roadmap presents that recommendation as individual tasks a learner can track.',
  },
  {
    slug: 'store-management-system',
    name: 'Store Management System',
    repo: 'store-management-system',
    demo: 'https://store-master-2026.netlify.app/',
    discipline: 'Browser application design',
    summary:
      'StoreMaster connects product records, sales, stock levels and profit calculations in one dashboard.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    problem:
      'Recording a sale in one place and updating inventory in another makes it easy to lose track of remaining stock or confuse sales revenue with profit.',
    approach:
      'A product record brings together quantity, cost and selling price. Processing a sale reduces the available quantity and updates revenue, daily profit and product-level figures.',
    decision:
      'Plain JavaScript handles the calculations and updates the dashboard without a framework or database. This makes the transaction flow easy to inspect, but the in-memory model is suited to a demonstration rather than permanent bookkeeping.',
  },
  {
    slug: 'school-management-database',
    name: 'School Database System',
    repo: 'school-management-database',
    discipline: 'Relational data modeling',
    summary:
      'Model students, classes, teachers and exams in MySQL, then use queries to find results and gaps in scheduling.',
    stack: ['MySQL', 'SQL', 'Relational design'],
    problem:
      'One student takes many exams, and each exam has many participants. Keeping everything in a single record would repeat student details and make missing exam schedules difficult to spot.',
    approach:
      'The schema separates students, guardians, teachers, rooms, classes and exams. Result records connect students to exams and hold their marks. Joins bring those records together for academic reports.',
    decision:
      'The reporting queries answer different questions from the same tables. Aggregation summarizes performance, while checking classes without matching exams exposes gaps that a report limited to recorded scores would miss.',
  },
];
