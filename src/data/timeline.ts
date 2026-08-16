export interface TimelineEntry {
  id: string;
  phase: string;
  title: string;
  description: string;
  projectId?: string;
  direction: 'earlier' | 'current' | 'focus';
  technologies: string[];
}

export const timeline: TimelineEntry[] = [
  {
    id: 'phase-1',
    phase: 'Python Development',
    title: 'Online Marketplace for Local Businesses',
    description: 'Built a web-based marketplace connecting local businesses with customers through digital listings.',
    projectId: 'online-marketplace',
    direction: 'earlier',
    technologies: ['Python', 'Database', 'Web Development'],
  },
  {
    id: 'phase-2',
    phase: 'Android Development',
    title: 'Milk Dairy Management System',
    description: 'Developed a mobile application for digitizing dairy operations and record keeping.',
    projectId: 'milk-dairy-management',
    direction: 'earlier',
    technologies: ['Android Studio', 'Java', 'Database'],
  },
  {
    id: 'phase-3',
    phase: 'Data Science',
    title: 'Student Performance Prediction',
    description: 'Applied machine learning to analyze student data and predict academic outcomes.',
    projectId: 'student-performance-prediction',
    direction: 'current',
    technologies: ['Python', 'Pandas', 'Scikit-learn'],
  },
  {
    id: 'phase-4',
    phase: 'Machine Learning',
    title: 'House Price Prediction',
    description: 'Built regression models to predict property prices from feature data.',
    projectId: 'house-price-prediction',
    direction: 'current',
    technologies: ['Python', 'NumPy', 'Scikit-learn'],
  },
  {
    id: 'phase-5',
    phase: 'Data Analytics',
    title: 'Data Analytics Dashboard',
    description: 'Created interactive dashboards transforming raw data into business insights.',
    projectId: 'data-analytics-dashboard',
    direction: 'current',
    technologies: ['Python', 'SQL', 'Power BI'],
  },
  {
    id: 'phase-6',
    phase: 'AI Focus',
    title: 'AI Personal Assistant / Chatbot',
    description: 'Developing an intelligent conversational assistant with NLP and LLM integration.',
    projectId: 'ai-personal-assistant',
    direction: 'focus',
    technologies: ['Python', 'NLP', 'Machine Learning', 'LLM API'],
  },
];
