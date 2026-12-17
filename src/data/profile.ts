export interface HighlightMetric {
  id: string;
  value: string;
  label: string;
}

export interface AboutPillar {
  id: string;
  title: string;
  iconName: 'heart-pulse' | 'bar-chart' | 'brain' | 'activity';
}

export const profile = {
  name: 'Akula Charanya',
  wordmark: 'Charanya.',
  initials: 'AC',
  designation: 'Healthcare Informatics & Data Analytics',
  heroLabel: 'HEALTHCARE INFORMATICS & AI',
  heroHeading: 'Akula Charanya.',
  heroTagline: 'Connecting healthcare, data and intelligence.',
  heroDescription:
    'MSc Healthcare Informatics and Data Analytics student exploring evidence-grounded AI, clinical informatics, and data-driven healthcare.',
  heroAchievement: 'MSc · Healthcare Informatics & AI',
  location: 'Hyderabad, India',
  email: 'akulacharanya0603@gmail.com',
  linkedin: 'https://www.linkedin.com/in/akula-charanya-22b0a4256',
  github: 'https://github.com/akulacharanya0603-coder',
  cvUrl: '/documents/Akula_Charanya_CV.pdf',
  cvFileName: 'Akula_Charanya_CV.pdf',
  contactHeading: "Let's Connect.",
  contactDescription:
    'Open to research, internships, and collaboration in healthcare informatics, analytics, and digital health.',
} as const;

export const highlights: HighlightMetric[] = [
  {
    id: 'degree',
    value: 'MSc',
    label: 'Healthcare Informatics & Data Analytics',
  },
  {
    id: 'projects',
    value: '2',
    label: 'Academic Projects in AI & Analytics',
  },
  {
    id: 'internship',
    value: 'Clinical',
    label: 'Dietetics Internship Experience',
  },
];

export const aboutContent = {
  heading: 'About Me',
  paragraph:
    "I'm an MSc Healthcare Informatics and Data Analytics student at The Apollo University, with a background in Foods & Nutrition and clinical internship experience. I'm interested in combining healthcare knowledge, data analytics, and artificial intelligence to support informed clinical decisions and patient-centered innovation.",
  pillars: [
    { id: 'clinical', title: 'Clinical Science', iconName: 'heart-pulse' },
    { id: 'analytics', title: 'Healthcare Analytics', iconName: 'bar-chart' },
    { id: 'ai', title: 'Artificial Intelligence', iconName: 'brain' },
    { id: 'digital', title: 'Digital Health', iconName: 'activity' },
  ] as AboutPillar[],
};

export const researchInterestTags: string[] = [
  'Healthcare AI',
  'Healthcare Data Analytics',
  'Digital Health',
  'Clinical Decision Support',
  'Clinical Research',
  'Public Health',
  'Health Information Systems',
];

export const strengthsList: string[] = [
  'Analytical Thinking',
  'Communication',
  'Teamwork',
  'Problem-Solving',
  'Adaptability',
  'Time Management',
  'Quick Learning',
];

export const languagesList: { name: string; level: string }[] = [
  { name: 'English', level: 'Full Professional' },
  { name: 'Hindi', level: 'Professional Working' },
  { name: 'Telugu', level: 'Native / Bilingual' },
];
