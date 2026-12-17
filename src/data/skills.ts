export interface SkillGroup {
  id: string;
  title: string;
  iconName: 'heart-handshake' | 'cpu' | 'bar-chart' | 'code' | 'wrench' | 'apple';
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'healthcare-informatics',
    title: 'Healthcare Informatics',
    iconName: 'heart-handshake',
    skills: [
      'EHR/EMR',
      'CDSS',
      'SNOMED CT',
      'Healthcare Information Systems',
      'Digital Health',
    ],
  },
  {
    id: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    iconName: 'cpu',
    skills: [
      'Generative AI',
      'LLMs',
      'RAG',
      'AI-assisted Clinical Decision Support',
    ],
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    iconName: 'bar-chart',
    skills: [
      'Microsoft Excel',
      'Data Cleaning',
      'Data Visualization',
      'Dashboard Development',
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    iconName: 'code',
    skills: ['Python', 'NumPy', 'Matplotlib', 'Database Fundamentals'],
  },
  {
    id: 'tools',
    title: 'Tools',
    iconName: 'wrench',
    skills: [
      'Streamlit',
      'ChromaDB',
      'Git',
      'GitHub',
      'Cloud Computing Fundamentals',
    ],
  },
  {
    id: 'clinical-knowledge',
    title: 'Clinical Knowledge',
    iconName: 'apple',
    skills: [
      'Foods & Nutrition',
      'Dietary Assessment',
      'Therapeutic Diet Planning',
      'Community Nutrition',
    ],
  },
];
