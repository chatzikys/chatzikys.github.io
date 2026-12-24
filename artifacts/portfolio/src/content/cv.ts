/** Everything on the Resume page and in the CV PDF. The About page reuses the awards, software and languages. */

export interface CvEntry {
  title: string;
  place?: string;
  date: string;
  points: string[];
}

export const cv = {
  headline: 'Electrical & Computer Engineering Student, Power Systems',
  summary:
    'Electrical & Computer Engineering student at Aristotle University of Thessaloniki, focused on power systems and high voltage. Hands-on experience in medium-voltage substation maintenance, control panel design and residential installations, backed by a vocational qualification as an electrician.',

  experience: [
    {
      title: 'Electrical Engineering Intern',
      place: 'AMPPE S.A., Thessaloniki',
      date: 'Jul 2026 – Aug 2026',
      points: [
        'Supported preventive maintenance and electrical testing of medium-voltage substations.',
        'Measured insulation resistance, winding resistance and turns ratio on power transformers.',
        'Sampled transformer oil and ran dielectric tests to assess insulation condition.',
        'Used single-line diagrams and schematics in inspections, assembly and commissioning.',
      ],
    },
    {
      title: 'Sales Associate (part-time)',
      place: 'myFOS O.E., Thessaloniki',
      date: 'Feb 2024 – Present',
      points: [
        'Advise electricians, contractors and engineers on switchgear, lighting and installation materials.',
        'Match products to technical specifications and support customers on installation practice.',
      ],
    },
    {
      title: 'Freelance Electrical Technician',
      place: 'Self-employed',
      date: 'Jul 2022 – Present',
      points: [
        'Install, maintain and repair residential electrical installations, including fault diagnosis.',
        'Carry out panel upgrades, lighting and wiring changes, structured cabling and FTTH.',
      ],
    },
  ] as CvEntry[],

  education: [
    {
      title: 'MEng, Electrical & Computer Engineering',
      place: 'Aristotle University of Thessaloniki',
      date: '2022 – 2027 (expected)',
      points: [
        'Coursework: High Voltage Engineering, Lightning Protection & Grounding Systems, Transmission & Distribution of Electric Energy, Power Plant Systems, Power Electronics.',
      ],
    },
    {
      title: 'Technician in Electrical Systems, Installations & Networks',
      place: '1st Vocational High School of Neapoli, grade 19.5 / 20',
      date: '2019 – 2022',
      points: [],
    },
  ] as CvEntry[],

  coursework: [
    {
      title: 'Lightning Protection Study',
      date: 'Jun 2026',
      points: [
        'Individual project: lightning, earthing and surge protection for a shopping centre with rooftop solar and EV chargers, to ELOT EN IEC 62305.',
      ],
    },
    {
      title: 'High Voltage Laboratory',
      date: 'Nov 2025 – Jun 2026',
      points: [
        'Team of five: impulse voltage and current tests, insulator string flashover, air-gap breakdown.',
      ],
    },
    {
      title: 'AC/DC/AC Converter Study',
      date: 'Feb 2026',
      points: [
        'Individual assignment: simulated an 87 kW DC link and designed a harmonic filter for it.',
      ],
    },
  ] as CvEntry[],

  volunteering: [
    {
      title: 'Vice Chair',
      place: 'IEEE Power & Energy Society Student Branch Chapter, AUTH (member since Nov 2025)',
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

  skills: [
    { label: 'Software', items: ['DIgSILENT PowerFactory', 'ATP-EMTP', 'AutoCAD', 'Fusion 360 (3D CAD)'] },
    {
      label: 'Testing',
      items: ['Insulation resistance', 'winding resistance', 'turns ratio', 'dielectric oil tests', 'RCD tests'],
    },
    {
      label: 'Practical',
      items: ['Panel design and wiring', 'star–delta motor control', 'schematics and single-line diagrams', 'structured cabling and FTTH', 'PCB making and soldering', '3D printing'],
    },
    { label: 'Driving licence', items: ['category B'] },
  ],

  awards: [
    'Eurobank “Moving Education Forward” Excellence Award',
    'Neapoli–Sykies Municipality Academic Excellence Scholarship',
  ],

  languages: [
    { name: 'Greek', level: 'native' },
    { name: 'English', level: 'C2' },
  ],
};
