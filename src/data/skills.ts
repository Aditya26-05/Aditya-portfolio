export interface Skill {
  name: string;
  description: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Programming',
    icon: 'code',
    skills: [
      { name: 'Python', description: 'Primary language for AI/ML, data science, and backend development' },
      { name: 'Java', description: 'Object-oriented programming and Android development' },
      { name: 'SQL', description: 'Database querying, data manipulation, and management' },
      { name: 'JavaScript', description: 'Web development and interactive interfaces' },
    ],
  },
  {
    title: 'Data Science',
    icon: 'bar-chart-3',
    skills: [
      { name: 'NumPy', description: 'Numerical computing and array operations' },
      { name: 'Pandas', description: 'Data manipulation, analysis, and preprocessing' },
      { name: 'Matplotlib', description: 'Data visualization and chart creation' },
      { name: 'Data Analysis', description: 'Extracting insights from structured and unstructured data' },
      { name: 'Data Visualization', description: 'Transforming data into visual narratives' },
    ],
  },
  {
    title: 'Machine Learning / AI',
    icon: 'brain',
    skills: [
      { name: 'Scikit-learn', description: 'Machine learning model training and evaluation' },
      { name: 'Machine Learning', description: 'Supervised and unsupervised learning techniques' },
      { name: 'NLP', description: 'Natural Language Processing and text analysis' },
      { name: 'Computer Vision', description: 'Image processing and visual data analysis' },
      { name: 'AI/ML Fundamentals', description: 'Core concepts of artificial intelligence and ML theory' },
    ],
  },
  {
    title: 'Development',
    icon: 'layout',
    skills: [
      { name: 'React', description: 'Component-based UI development' },
      { name: 'HTML', description: 'Semantic web markup and structure' },
      { name: 'CSS', description: 'Styling, layout, and responsive design' },
      { name: 'Android Studio', description: 'Native Android application development' },
    ],
  },
  {
    title: 'Tools',
    icon: 'wrench',
    skills: [
      { name: 'Git', description: 'Version control and collaborative development' },
      { name: 'GitHub', description: 'Code hosting, collaboration, and project management' },
      { name: 'VS Code', description: 'Primary code editor and development environment' },
      { name: 'Power BI', description: 'Business intelligence and interactive dashboards' },
    ],
  },
];
