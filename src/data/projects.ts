export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  categoryTag: string[];
  description: string;
  longDescription: string;
  problem: string;
  solution: string;
  technologies: string[];
  features: string[];
  developmentProcess: string[];
  challenges: string[];
  futureImprovements: string[];
  year: string;
  github?: string;
  demo?: string;
  featured?: boolean;
  status: 'completed' | 'in-progress' | 'planned';
  phase: string;
  phaseColor: string;
}

export const projects: Project[] = [
  {
    id: 'online-marketplace',
    number: '01',
    title: 'Online Marketplace for Local Businesses',
    category: 'Python Development',
    categoryTag: ['PYTHON'],
    phase: 'Foundation',
    phaseColor: 'rgba(255,255,255,0.15)',
    year: '2023',
    description:
      'An online marketplace concept designed to connect local businesses with customers through digital product and business listings.',
    longDescription:
      'A web-based marketplace platform built to bridge the gap between local businesses and their potential customers. The application enables businesses to create digital storefronts, list their products and services, and reach a broader customer base through an organized online presence.',
    problem:
      'Local businesses often lack the digital infrastructure to reach customers beyond their immediate physical vicinity, limiting their growth potential.',
    solution:
      'A centralized online marketplace where local businesses can create profiles, list products/services, and customers can discover, search, and browse offerings across categories.',
    technologies: ['Python', 'Database', 'Web Development'],
    features: [
      'Business listings and profiles',
      'Product and service listings',
      'Search functionality',
      'Category-based browsing',
      'User and business management',
    ],
    developmentProcess: [
      'Requirements analysis for local business needs',
      'Database schema design for businesses and products',
      'Backend development with Python',
      'Frontend interface implementation',
      'Search and filter functionality',
      'Testing and refinement',
    ],
    challenges: [
      'Designing a flexible schema to accommodate diverse business types',
      'Implementing efficient search across multiple categories',
      'Creating an intuitive interface for non-technical business owners',
    ],
    futureImprovements: [
      'Payment gateway integration',
      'Review and rating system',
      'Location-based business discovery',
      'Mobile application',
      'Analytics dashboard for business owners',
    ],
    status: 'completed',
  },
  {
    id: 'milk-dairy-management',
    number: '02',
    title: 'Milk Dairy Management System',
    category: 'Android Development',
    categoryTag: ['ANDROID'],
    phase: 'Mobile',
    phaseColor: 'rgba(255,255,255,0.2)',
    year: '2023',
    description:
      'An Android application designed to simplify dairy management, record keeping and day-to-day dairy operations.',
    longDescription:
      'A comprehensive Android application built to digitize and streamline the daily operations of milk dairies. The system replaces manual record-keeping with an efficient digital solution, enabling dairy operators to manage customers, track milk collection records, and maintain accurate daily entries.',
    problem:
      'Traditional dairy businesses rely heavily on manual registers and paper-based record keeping, leading to errors, data loss, and inefficient operations.',
    solution:
      'A mobile-first Android application that provides dairy operators with digital tools for customer management, milk record tracking, and daily entry management in an intuitive interface.',
    technologies: ['Android Studio', 'Java', 'Database'],
    features: [
      'Customer management',
      'Milk collection records',
      'Daily entry tracking',
      'Data management and organization',
      'Simple and intuitive mobile interface',
    ],
    developmentProcess: [
      'Research into dairy business workflows',
      'UI/UX design for mobile interface',
      'Database design for dairy records',
      'Android application development with Java',
      'Testing with sample dairy data',
      'UI refinement for ease of use',
    ],
    challenges: [
      'Designing an interface simple enough for non-technical dairy operators',
      'Handling daily data entry efficiently on mobile devices',
      'Ensuring data persistence and reliability',
    ],
    futureImprovements: [
      'Cloud backup and sync',
      'Automated billing and invoice generation',
      'Multi-language support',
      'Reporting and analytics features',
      'SMS notifications for customers',
    ],
    status: 'completed',
  },
  {
    id: 'student-performance-prediction',
    number: '03',
    title: 'Student Performance Prediction',
    category: 'Data Science / Machine Learning',
    categoryTag: ['DATA SCIENCE', 'MACHINE LEARNING'],
    phase: 'Data Science',
    phaseColor: 'rgba(255,255,255,0.3)',
    year: '2024',
    description:
      'A machine learning project that analyzes student-related data and predicts academic performance.',
    longDescription:
      'A data science project that applies machine learning techniques to analyze various student-related factors and predict academic performance. The project encompasses the full data science pipeline from data cleaning and exploratory analysis to feature engineering, model training, and evaluation.',
    problem:
      'Educational institutions need data-driven methods to identify at-risk students early and understand factors that influence academic performance.',
    solution:
      'A machine learning pipeline that processes student data, identifies key performance indicators, and builds predictive models to forecast academic outcomes.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib'],
    features: [
      'Data cleaning and preprocessing',
      'Exploratory Data Analysis (EDA)',
      'Feature engineering',
      'Machine learning model training',
      'Model evaluation and comparison',
      'Data visualization',
    ],
    developmentProcess: [
      'Dataset collection and understanding',
      'Data cleaning and preprocessing',
      'Exploratory Data Analysis',
      'Feature selection and engineering',
      'Model training and hyperparameter tuning',
      'Model evaluation and visualization',
    ],
    challenges: [
      'Handling missing and inconsistent data',
      'Selecting the most relevant features',
      'Balancing model complexity with interpretability',
    ],
    futureImprovements: [
      'Deep learning model comparison',
      'Real-time prediction API',
      'Web-based dashboard for educators',
      'Additional data source integration',
      'Explainable AI features',
    ],
    status: 'completed',
  },
  {
    id: 'house-price-prediction',
    number: '04',
    title: 'House Price Prediction',
    category: 'Machine Learning',
    categoryTag: ['MACHINE LEARNING'],
    phase: 'Machine Learning',
    phaseColor: 'rgba(255,255,255,0.4)',
    year: '2024',
    description:
      'A supervised machine learning project that predicts house prices using property-related features.',
    longDescription:
      'A regression-based machine learning project that analyzes property characteristics to predict house prices. The project demonstrates end-to-end machine learning workflow including data preprocessing, exploratory analysis, feature engineering, model selection, and prediction.',
    problem:
      'Estimating property values accurately is complex, involving many interrelated features such as location, size, condition, and market trends.',
    solution:
      'A supervised learning approach using regression algorithms to learn patterns from historical property data and predict prices for new properties based on their features.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn'],
    features: [
      'Data preprocessing and cleaning',
      'Exploratory analysis',
      'Feature engineering',
      'Regression modeling',
      'Model evaluation',
      'Price prediction',
    ],
    developmentProcess: [
      'Dataset acquisition and exploration',
      'Data cleaning and preprocessing',
      'Feature analysis and engineering',
      'Model selection and training',
      'Hyperparameter optimization',
      'Performance evaluation and prediction',
    ],
    challenges: [
      'Handling non-linear relationships between features',
      'Feature scaling and normalization',
      'Avoiding overfitting with limited data',
    ],
    futureImprovements: [
      'Ensemble model implementation',
      'Location-based feature enrichment',
      'Web application for price estimation',
      'Market trend analysis',
      'Automated feature selection',
    ],
    status: 'completed',
  },
  {
    id: 'data-analytics-dashboard',
    number: '05',
    title: 'Data Analytics Dashboard',
    category: 'Data Science / Analytics',
    categoryTag: ['DATA SCIENCE'],
    phase: 'Analytics',
    phaseColor: 'rgba(255,255,255,0.5)',
    year: '2025',
    description:
      'An interactive analytics dashboard that transforms raw data into meaningful insights through visualizations, KPIs and trend analysis.',
    longDescription:
      'A comprehensive data analytics dashboard built to transform raw datasets into actionable business insights. The project involves data cleaning, transformation, and the creation of interactive visualizations that enable stakeholders to explore KPIs, trends, and patterns in the data.',
    problem:
      'Raw data in its unprocessed form is difficult to interpret and does not readily provide the actionable insights needed for informed decision-making.',
    solution:
      'An interactive dashboard that processes, cleans, and visualizes data through charts, KPIs, and filtering capabilities, making complex data accessible and understandable.',
    technologies: ['Python', 'SQL', 'Power BI', 'Data Visualization'],
    features: [
      'Data cleaning and transformation',
      'KPI analysis and tracking',
      'Interactive charts and visualizations',
      'Data filtering and drill-down',
      'Trend analysis',
      'Business insights generation',
    ],
    developmentProcess: [
      'Data source identification and collection',
      'Data cleaning with Python and SQL',
      'Data modeling and transformation',
      'Dashboard design and layout',
      'Visualization creation in Power BI',
      'Interactive filtering implementation',
    ],
    challenges: [
      'Designing intuitive visualizations for diverse audiences',
      'Optimizing query performance for large datasets',
      'Balancing information density with clarity',
    ],
    futureImprovements: [
      'Real-time data integration',
      'Automated report generation',
      'Predictive analytics features',
      'Mobile-responsive dashboard',
      'Advanced statistical analysis',
    ],
    status: 'completed',
  },
  {
    id: 'ai-personal-assistant',
    number: '06',
    title: 'AI Personal Assistant / Chatbot',
    category: 'AI / Machine Learning',
    categoryTag: ['AI', 'MACHINE LEARNING'],
    phase: 'AI Focus',
    phaseColor: 'rgba(255,255,255,0.7)',
    year: '2025',
    description:
      'An intelligent conversational assistant designed to understand user queries and provide useful contextual responses.',
    longDescription:
      'An AI-powered conversational assistant that leverages natural language processing and large language model APIs to understand user intent and deliver contextually relevant responses. The system maintains conversation history to provide coherent multi-turn interactions.',
    problem:
      'Users need a quick, intelligent way to get answers and assistance without navigating complex interfaces or searching through multiple sources.',
    solution:
      'An AI chatbot that processes natural language queries, maintains conversation context, and generates helpful responses using modern NLP techniques and LLM API integration.',
    technologies: ['Python', 'NLP', 'Machine Learning', 'LLM API'],
    features: [
      'Conversational interaction',
      'Natural language processing',
      'Context-aware responses',
      'Question answering',
      'Chat history management',
      'AI API integration',
    ],
    developmentProcess: [
      'Research into NLP and conversational AI',
      'API integration and prompt engineering',
      'Conversation flow design',
      'Context management implementation',
      'Response quality optimization',
      'User interface development',
    ],
    challenges: [
      'Managing conversation context across multiple turns',
      'Optimizing prompt engineering for relevant responses',
      'Handling edge cases in natural language understanding',
    ],
    futureImprovements: [
      'Voice input and output',
      'Multi-modal capabilities',
      'Custom knowledge base integration',
      'Personality customization',
      'Task automation features',
    ],
    featured: true,
    status: 'completed',
  },
];

export const projectCategories = [
  'ALL',
  'PYTHON',
  'ANDROID',
  'DATA SCIENCE',
  'MACHINE LEARNING',
  'AI',
] as const;

export type ProjectCategory = (typeof projectCategories)[number];
