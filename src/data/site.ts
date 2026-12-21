export const profile = {
  name: 'Shevanka Kurniawan',
  fullName: 'Shevanka Bagus Dwiyudi Kurniawan',
  email: 'shevanka.kurniawan@gmail.com',
  github: 'https://github.com/Shevanka',
  linkedin: 'https://linkedin.com/in/shevanka-kurniawan',
  facts: [
    ['Study', 'D4 Informatics Eng., PENS'],
    ['Since', '2025 · GPA 3.62 / 4.00'],
    ['Focus', 'Backend · Full-stack · Mobile'],
    ['Open to', 'Internships · Competition teams'],
  ] as const,
};

export const about = [
  'I started with C in my first semester and moved into web and mobile because I like building things other people open every day.',
  "Most of my projects begin with a real problem: a kiosk owner losing customer records, a campus help desk run through chat, students who can't find teammates. I write the README first, then the tests, then the feature.",
  "I'm comfortable leading a small team, and I'm still learning system design and writing cleaner code.",
];

export const skills: [string, string[]][] = [
  ['Languages', ['PHP', 'Java', 'Python', 'TypeScript', 'Dart', 'C']],
  ['Backend', ['Laravel', 'Node.js / Express', 'REST APIs', 'Sanctum / JWT']],
  ['Frontend & mobile', ['React', 'Tailwind CSS', 'Flutter', 'Android (Java)', 'PySide6']],
  ['Data', ['PostgreSQL', 'MySQL', 'SQLite']],
  ['Practice', ['Git & GitHub', 'Docker Compose', 'PHPUnit', 'pytest', 'Linux']],
];

type Entry = { date: string; title: string; detail?: string };

export const experience: { heading: string; items: Entry[] }[] = [
  {
    heading: 'Education',
    items: [
      {
        date: '2025 to now',
        title: 'D4 Informatics Engineering, PENS Surabaya',
        detail: 'GPA 3.62 / 4.00. Data structures, networks, operating systems, databases, OOP.',
      },
      {
        date: '2025',
        title: 'GDGoC Binus: Android Developer track',
        detail: 'Final project: Flutter app built from a Figma design.',
      },
    ],
  },
  {
    heading: 'Awards',
    items: [
      {
        date: '2026',
        title: 'Semifinalist, STACK 2026: GDGoC ITB',
        detail: 'Team Leader of team Pocyoo, case "Smarter Campus and Learning".',
      },
      {
        date: '2024',
        title: '3rd place, BIONIX national competition',
        detail: 'Business and IT olympiad by Information Systems ITS.',
      },
      {
        date: '2024',
        title: 'Best IoT Project Award',
        detail: 'Sensor and microcontroller prototype with telemetry.',
      },
    ],
  },
  {
    heading: 'Activities',
    items: [
      {
        date: 'Oct 2026',
        title: 'Liaison Officer, LKMM Pra-Dasar',
        detail: 'Dept. of Informatics & Computer Engineering, PENS.',
      },
      { date: 'Sep 2026', title: 'Health staff, Pekan Komunitas HIMIT PENS' },
      {
        date: '2025',
        title: 'Event staff, blood donation drive',
        detail: 'EEPIS Bidikmisi community with PMI.',
      },
    ],
  },
];
