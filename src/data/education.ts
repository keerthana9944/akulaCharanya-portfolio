export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  period: string;
  result: string;
}

export interface ConferenceEntry {
  id: string;
  title: string;
}

export const educationEntries: EducationEntry[] = [
  {
    id: 'msc',
    degree: 'MSc — Healthcare Informatics and Data Analytics',
    institution: 'The Apollo University, Chittoor',
    period: '2025–Present',
    result: '9.8/10 CGPA (First Semester)',
  },
  {
    id: 'bsc',
    degree: 'BSc (Hons.) — Community Science',
    institution: 'Professor Jayashankar Telangana Agricultural University',
    period: '2020–2024',
    result: '77.86% · Foods & Nutrition',
  },
];

export const conferenceEntries: ConferenceEntry[] = [
  {
    id: 'thit',
    title: 'Transforming Healthcare with IT (THIT) Conference',
  },
  {
    id: 'iiser',
    title: 'Integrative Biosciences: Data Driven Discovery Across Scales — IISER Tirupati',
  },
];
