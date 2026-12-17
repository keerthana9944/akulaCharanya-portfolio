export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  period: string;
  bullets: [string, string];
}

export const experienceEntries: ExperienceEntry[] = [
  {
    id: 'virinchi',
    role: 'Junior Dietitian Intern',
    organization: 'Virinchi Hospitals, Hyderabad',
    period: 'March 2024 – May 2024',
    bullets: [
      'Assisted with therapeutic diet planning and dietary assessments.',
      'Supported nutrition counselling, patient monitoring, and diet record maintenance.',
    ],
  },
  {
    id: 'rawep',
    role: 'Rural Agricultural Work Experience Programme',
    organization: 'PJTAU',
    period: 'January 2024 – March 2024',
    bullets: [
      'Participated in community nutrition and public-health education.',
      'Assisted with field surveys and data collection.',
    ],
  },
  {
    id: 'mpic',
    role: 'Nutritionist — Experiential Learning Programme',
    organization: 'Millet Processing and Incubation Centre, PJTAU',
    period: 'August 2023 – December 2023',
    bullets: [
      'Participated in food processing and nutritional evaluation.',
      'Assisted with laboratory activities and quality-control practices.',
    ],
  },
];
