/**
 * Everything on the Resume page. The About page reuses the awards, software and languages.
 * The PDF in public/ is a separate file, which also lists the course projects: when one changes, update the other.
 */

export interface CvEntry {
  title: string;
  place?: string;
  date: string;
  points: string[];
}

export const cv = {
  headline: 'Electrical & Computer Engineering Student, Power Systems & High Voltage',

  education: [
    {
      title: 'MEng, Electrical & Computer Engineering',
      place: 'Aristotle University of Thessaloniki',
      date: '2022 – 2027 (expected)',
      points: [],
    },
    {
      title: 'Technician in Electrical Systems, Installations & Networks',
      place: '1st Vocational High School of Neapoli',
      date: '2019 – 2022',
      points: ['Grade 19.5 / 20'],
    },
  ] as CvEntry[],

  experience: [
    {
      title: 'Electrical Engineering Intern',
      place: 'AMPPE S.A., Thessaloniki',
      date: 'Jul 2026 – Aug 2026',
      points: [
        'Tested power transformers in medium-voltage substations: insulation and winding resistance, turns ratio.',
        'Sampled transformer oil and ran dielectric tests to assess insulation condition.',
        'Supported inspections, assembly and commissioning, working from single-line diagrams.',
      ],
    },
    {
      title: 'Sales Associate (part-time)',
      place: 'myFOS O.E., Thessaloniki',
      date: 'Feb 2024 – Present',
      points: [
        'Advise electricians, contractors and engineers on switchgear, lighting and installation materials.',
      ],
    },
    {
      title: 'Freelance Electrical Technician',
      place: 'Self-employed, mainly summer jobs',
      date: 'Jul 2022 – Present',
      points: [
        'Small residential jobs: installations, repairs, fault diagnosis, panel upgrades, cabling and FTTH.',
      ],
    },
  ] as CvEntry[],

  skills: [
    { label: 'Software', items: ['DIgSILENT PowerFactory', 'ATP-EMTP', 'PSIM (Powersim)', 'AutoCAD', 'Fusion 360', 'Python'] },
    {
      label: 'Practical',
      items: ['panel wiring', 'motor control', 'single-line diagrams', 'RCD testing', 'PCB making and soldering'],
    },
    { label: 'Driving licence', items: ['category B'] },
  ],

  languages: [
    { name: 'Greek', level: 'native' },
    { name: 'English', level: 'C2' },
  ],

  leadership: [
    {
      title: 'Vice Chair',
      place: 'IEEE Power & Energy Society Student Branch Chapter, AUTH',
      date: 'Mar 2026 – Present',
      points: [],
    },
    {
      title: 'Moderator and Administrator',
      place: 'THMMY.gr, forum of electrical engineering students',
      date: 'Sep 2022 – Present',
      points: [],
    },
  ] as CvEntry[],

  awards: [
    {
      title: '“Moving Education Forward” Excellence Award',
      place: 'Eurobank, for national entrance exam results',
      date: 'Dec 2022',
      points: [],
    },
    {
      title: 'Academic Excellence Scholarship',
      place: 'Municipality of Neapoli–Sykies',
      date: 'Oct 2022',
      points: [],
    },
  ] as CvEntry[],
};
