export interface Project {
  id: string;
  number: string;
  title: string;
  category: 'Software' | 'Android' | 'AI-ML' | 'Data Science' | 'Analytics';
  categoryTags: string[];
  date: string;
  year: '2025' | '2026';
  technologies: string[];
  description: string;
  longDescription: string;
  problem: string;
  solution: string;
  features: string[];
  githubUrl?: string;
  liveUrl?: string;
  status: 'Completed' | 'In Progress';
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    level: string;
    icon?: string;
  }[];
}

export interface TimelineNode {
  year: string;
  period: string;
  title: string;
  category: string;
  theme: 'Web' | 'Android' | 'NLP' | 'AI/ML' | 'Data Science' | 'Analytics';
  description: string;
  tech: string[];
  projectId?: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "ADITYA RAGHUVANSHI",
    role: "IT Student • Software Developer • AI/ML Enthusiast",
    tagline: "Building intelligent software, data-driven solutions, and interactive digital experiences.",
    location: "Kopargaon, Maharashtra, India",
    institution: "Sanjivani College of Engineering, Kopargaon",
    degree: "B.Tech — Information Technology Engineering",
    duration: "2024–2028",
    honours: "Honours in AI & ML — Scholars' Double-Degree Programme",
    focusAreas: [
      "AI/ML",
      "Software Development",
      "Data Science",
      "NLP",
      "Computer Vision",
      "Data Analytics"
    ],
    socials: {
      github: "https://github.com/Aditya26-05",
      linkedin: "https://linkedin.com/in/adityaraghuvanshi", // customizable / standard
      email: "mailto:raghuvanshisai@gmail.com",
      resume: "/resume.pdf", // configurable download link
    },
  },

  stats: [
    { label: "B.Tech IT Batch", value: "2024-28", suffix: "" },
    { label: "Core Projects", value: "06", suffix: "+" },
    { label: "Technologies", value: "15", suffix: "+" },
    { label: "Commitment & Quality", value: "100", suffix: "%" },
  ],

  projects: [
    {
      id: "online-marketplace",
      number: "01",
      title: "Online Marketplace for Local Businesses",
      category: "Software",
      categoryTags: ["Python", "Flask", "SQLite", "E-commerce"],
      date: "2025.02",
      year: "2025",
      technologies: ["Python", "Flask", "SQLite", "E-commerce", "Business Logic"],
      description: "A Python-based marketplace concept designed for local vendors to list products, manage inventory, and serve nearby customers more efficiently.",
      longDescription: "A web-based marketplace platform built to bridge the gap between local businesses and their potential customers. The application enables businesses to create digital storefronts, list products and services, and reach a broader customer base through an organized digital portal.",
      problem: "Local vendors frequently lack accessible digital tools to reach local customers beyond immediate foot traffic, limiting their operational scope and revenue growth.",
      solution: "A lightweight, modular Python & Flask e-commerce system that enables local store owners to quickly setup digital product catalogs, manage inventory, and manage order inquiries.",
      features: [
        "Digital vendor storefronts & catalog management",
        "Product search & category filtering",
        "Local customer order & inquiry workflow",
        "Inventory tracking dashboard for shop owners"
      ],
      githubUrl: "https://github.com/Aditya26-05",
      status: "Completed"
    },
    {
      id: "milk-dairy-management",
      number: "02",
      title: "Milk Dairy Management System",
      category: "Android",
      categoryTags: ["Android", "Java", "SQLite", "Database"],
      date: "2025.03",
      year: "2025",
      technologies: ["Android Studio", "Java", "SQLite", "Database", "Android UI"],
      description: "An Android-based management application designed to simplify dairy operations, billing, and daily transaction records.",
      longDescription: "A mobile application created to digitize traditional milk collection center records. Replaces manual paper registers with reliable local SQLite storage, automated billing calculation based on fat/quantity, and member account tracking.",
      problem: "Traditional dairy centers rely heavily on error-prone paper logs, leading to discrepancies during monthly payouts and customer disputes.",
      solution: "An intuitive Android native app that logs daily milk entries (FAT, SNF, Liters), calculates milk rates automatically, and generates summaries for farmers.",
      features: [
        "Farmer member profile management",
        "Daily morning & evening milk collection entry",
        "Automated rate calculation & billing ledger",
        "Offline-first local data persistence using SQLite"
      ],
      githubUrl: "https://github.com/Aditya26-05",
      status: "Completed"
    },
    {
      id: "ai-personal-assistant",
      number: "03",
      title: "AI Personal Assistant / Chatbot",
      category: "AI-ML",
      categoryTags: ["Python", "NLP", "AI/ML", "Chatbot"],
      date: "2025.04",
      year: "2025",
      technologies: ["Python", "NLP", "AI/ML", "Chatbot", "Text Processing"],
      description: "An intelligent assistant concept built to understand user queries, respond naturally, and assist with everyday tasks using NLP and ML-driven logic.",
      longDescription: "An intelligent conversational assistant combining natural language processing pipelines and intent recognition to deliver contextually aware answers and automate user routine workflows.",
      problem: "Navigating separate utilities for simple tasks and information retrieval creates context switching overhead.",
      solution: "A unified AI chatbot agent that parses user natural language inputs, classifies user intents, and triggers automated actions or rich answers.",
      features: [
        "Natural language intent parsing & entity extraction",
        "Contextual conversation history tracking",
        "Custom task automation module",
        "Interactive CLI & web chat UI"
      ],
      githubUrl: "https://github.com/Aditya26-05",
      status: "Completed"
    },
    {
      id: "student-performance-prediction",
      number: "04",
      title: "Student Performance Prediction",
      category: "Data Science",
      categoryTags: ["Python", "Pandas", "Scikit-learn", "Data Analysis"],
      date: "2025.05",
      year: "2025",
      technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "Data Analysis"],
      description: "A machine learning project that predicts student outcomes using academic and behavioral data patterns.",
      longDescription: "A predictive analytics project engineered to analyze historical academic logs, attendance records, and study habits to forecast student performance and flag academic risks early.",
      problem: "Educational institutions often identify struggling students only after examination results, when interventions are too late.",
      solution: "A supervised machine learning model pipeline that processes multi-dimensional student metrics and predicts final grades with high precision.",
      features: [
        "Comprehensive Exploratory Data Analysis (EDA)",
        "Feature encoding and standardization pipeline",
        "Regression & classification model evaluations",
        "Feature importance visualization for educators"
      ],
      githubUrl: "https://github.com/Aditya26-05",
      status: "Completed"
    },
    {
      id: "house-price-prediction",
      number: "05",
      title: "House Price Prediction",
      category: "AI-ML",
      categoryTags: ["Python", "Regression", "Scikit-learn", "ML"],
      date: "2026.06",
      year: "2026",
      technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "Regression"],
      description: "A regression-based project for predicting property prices using housing features and historical market attributes.",
      longDescription: "An advanced regression analysis model that evaluates house location, square footage, amenities, and market conditions to estimate fair market value.",
      problem: "Property valuation in volatile real estate markets is subjective and inconsistent across non-standardized feature sets.",
      solution: "A machine learning regression model (Random Forest / Gradient Boosting) trained on historical housing data to output accurate price estimates.",
      features: [
        "Outlier detection and missing value imputation",
        "Correlation matrix analysis of real estate attributes",
        "Multi-model regression benchmarking (Linear, Ridge, RF)",
        "Price estimation interface with confidence bounds"
      ],
      githubUrl: "https://github.com/Aditya26-05",
      status: "Completed"
    },
    {
      id: "data-analytics-dashboard",
      number: "06",
      title: "Data Analytics Dashboard",
      category: "Analytics",
      categoryTags: ["Python", "SQL", "Power BI", "Analytics"],
      date: "2026",
      year: "2026",
      technologies: ["Python", "SQL", "Power BI", "Dashboarding", "Analytics"],
      description: "A data analytics project focused on transforming raw business data into insights through dashboards and SQL-based analysis.",
      longDescription: "An end-to-end business intelligence analytics system that extracts raw operational data via SQL queries, performs data cleansing in Python, and presents interactive KPIs in Power BI.",
      problem: "Organizations struggle to synthesize disparate transactional data into actionable executive insights.",
      solution: "A dynamic Power BI & SQL dashboard suite capturing revenue trends, customer segments, and operational throughput.",
      features: [
        "Complex SQL queries for data aggregation & ETL",
        "Interactive KPI cards, trend graphs & drill-downs",
        "Customer segmentation analysis",
        "Automated report metrics summary"
      ],
      githubUrl: "https://github.com/Aditya26-05",
      status: "Completed"
    }
  ] as Project[],

  skills: [
    {
      title: "Programming Languages",
      description: "Core algorithmic foundations and software engineering languages",
      skills: [
        { name: "Python", level: "Advanced" },
        { name: "Java", level: "Intermediate" },
        { name: "JavaScript", level: "Advanced" },
        { name: "TypeScript", level: "Intermediate" },
      ]
    },
    {
      title: "Web Engineering",
      description: "Building responsive, modern, and interactive user interfaces",
      skills: [
        { name: "React", level: "Advanced" },
        { name: "Next.js", level: "Intermediate" },
        { name: "Tailwind CSS", level: "Advanced" },
        { name: "HTML / CSS", level: "Expert" },
        { name: "Flask", level: "Intermediate" },
      ]
    },
    {
      title: "Data Science & Analytics",
      description: "Data processing, statistical modeling, and business intelligence",
      skills: [
        { name: "NumPy", level: "Advanced" },
        { name: "Pandas", level: "Advanced" },
        { name: "Matplotlib / Seaborn", level: "Advanced" },
        { name: "Scikit-learn", level: "Intermediate" },
        { name: "SQL", level: "Advanced" },
        { name: "Power BI", level: "Intermediate" },
      ]
    },
    {
      title: "Artificial Intelligence & ML",
      description: "Machine learning algorithms, text processing, and computer vision",
      skills: [
        { name: "Machine Learning", level: "Intermediate" },
        { name: "NLP", level: "Intermediate" },
        { name: "Computer Vision", level: "Foundational" },
        { name: "Predictive Analytics", level: "Intermediate" },
      ]
    },
    {
      title: "Databases",
      description: "Relational and NoSQL data architectures",
      skills: [
        { name: "SQLite", level: "Advanced" },
        { name: "MySQL", level: "Intermediate" },
        { name: "MongoDB", level: "Intermediate" },
      ]
    },
    {
      title: "Developer Tools",
      description: "Version control, IDEs, and build environments",
      skills: [
        { name: "Git", level: "Advanced" },
        { name: "GitHub", level: "Advanced" },
        { name: "VS Code", level: "Expert" },
        { name: "Android Studio", level: "Intermediate" },
      ]
    }
  ] as SkillCategory[],

  journey: [
    {
      year: "2025",
      period: "Early 2025 (Feb)",
      title: "Online Marketplace for Local Businesses",
      category: "Software",
      theme: "Web",
      description: "Architected a Python & Flask local vendor e-commerce platform.",
      tech: ["Python", "Flask", "SQLite"],
      projectId: "online-marketplace"
    },
    {
      year: "2025",
      period: "Q1 2025 (Mar)",
      title: "Milk Dairy Management System",
      category: "Android",
      theme: "Android",
      description: "Developed a native Java & Android app to digitize rural dairy collection & billing records.",
      tech: ["Android Studio", "Java", "SQLite"],
      projectId: "milk-dairy-management"
    },
    {
      year: "2025",
      period: "Spring 2025 (Apr)",
      title: "AI Personal Assistant / Chatbot",
      category: "AI / ML",
      theme: "NLP",
      description: "Built an intelligent chatbot with text processing and intent parsing capabilities.",
      tech: ["Python", "NLP", "AI/ML"],
      projectId: "ai-personal-assistant"
    },
    {
      year: "2025",
      period: "Mid 2025 (May)",
      title: "Student Performance Prediction",
      category: "Data Science",
      theme: "AI/ML",
      description: "Trained machine learning models to forecast student performance using academic metrics.",
      tech: ["Pandas", "Scikit-learn", "NumPy"],
      projectId: "student-performance-prediction"
    },
    {
      year: "2026",
      period: "Mid 2026 (Jun)",
      title: "House Price Prediction",
      category: "Machine Learning",
      theme: "Data Science",
      description: "Constructed supervised regression models for real estate property valuation.",
      tech: ["Python", "Scikit-learn", "Regression"],
      projectId: "house-price-prediction"
    },
    {
      year: "2026",
      period: "2026",
      title: "Data Analytics Dashboard",
      category: "Analytics",
      theme: "Analytics",
      description: "Created comprehensive business analytics dashboards using SQL, Python, and Power BI.",
      tech: ["SQL", "Power BI", "Python"],
      projectId: "data-analytics-dashboard"
    }
  ] as TimelineNode[],

  education: {
    degree: "B.Tech — Information Technology Engineering",
    institution: "Sanjivani College of Engineering, Kopargaon",
    duration: "2024–2028",
    honours: "Honours in AI & ML — Scholars' Double-Degree Programme",
    focus: [
      "AI / Machine Learning",
      "Data Structures & Algorithms (DSA)",
      "Data Science & Analytics",
      "Software Development & System Design"
    ],
    highlights: [
      "Specialized coursework in Artificial Intelligence & Machine Learning",
      "Hands-on practical development across Web, Mobile & Data domains",
      "Focus on clean code principles, database design, and predictive analytics"
    ]
  }
};
