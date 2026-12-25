export const profile = {
  name: 'Shevanka Kurniawan',
  fullName: 'Shevanka Bagus Dwiyudi Kurniawan',
  email: 'shevanka.kurniawan@gmail.com',
  github: 'https://github.com/Shevanka',
  linkedin: 'https://linkedin.com/in/shevanka-kurniawan',
};

export const about =
  'I start from a real problem, like a kiosk owner losing customer records. I write the README first, then the tests, then the feature.';

export const skills: [string, string][] = [
  ['Backend', 'Laravel, Express, REST APIs'],
  ['Web and mobile', 'React, Tailwind CSS, Flutter, Android'],
  ['Languages', 'PHP, Java, Python, TypeScript, Dart, C'],
  ['Data and tools', 'PostgreSQL, MySQL, SQLite, Docker, Git, Linux'],
];

export const experience: { heading: string; items: [date: string, title: string][] }[] = [
  {
    heading: 'Education',
    items: [
      ['Since 2025', 'D4 Informatics Engineering, PENS Surabaya. GPA 3.62 / 4.00'],
      ['2025', 'Android Developer track, GDGoC Binus'],
    ],
  },
  {
    heading: 'Awards',
    items: [
      ['2026', 'Semifinalist and team leader, STACK 2026 by GDGoC ITB'],
      ['2024', '3rd place, BIONIX national competition by ITS'],
      ['2024', 'Best IoT Project Award'],
    ],
  },
  {
    heading: 'Activities',
    items: [
      ['Oct 2026', 'Liaison Officer, LKMM Pra-Dasar, PENS'],
      ['Sep 2026', 'Health staff, Pekan Komunitas HIMIT PENS'],
      ['2025', 'Event staff, blood donation drive with PMI'],
    ],
  },
];
