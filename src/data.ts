import { Project, EducationItem, Skill, WhatIDo, GalleryImage, Achievement, FunFact } from './types';

export const portfolioOwner = {
  name: "Mohammed Usman Pathan",
  title: "Mohammed Usman Pathan | Personal Portfolio",
  tagline: "Learning • Building • Growing",
  email: "usmanpathan0107@gmail.com",
  socials: {
    github: "https://github.com/usmanpathan01",
    linkedin: "https://linkedin.com/in/usmanpathan",
    instagram: "https://instagram.com/usmanpathan",
  },
  aboutMe: "I am a BSc Data Science student with a deep passion for technology, artificial intelligence, and software engineering. I specialize in web development and data science, finding joy in building useful, premium digital products and uncovering hidden insights in data. Constantly exploring the boundaries of AI tools, Python, and modern web frameworks, I'm committed to continuous learning and technical excellence."
};

export const typingTitles = [
  "BSc Data Science Student",
  "AI Enthusiast",
  "Future Data Scientist",
  "Web Developer",
  "Tech Explorer"
];

export const educationHistory: EducationItem[] = [
  {
    id: "edu-1",
    degree: "BSc in Data Science",
    institution: "Mumbai University",
    duration: "2026 - Present",
    description: "Currently pursuing a specialized undergraduate degree focused on the mathematical and computational foundations of modern technology.",
    achievements: [
      "Core topics: Machine Learning algorithms, Advanced Statistical Inference, Python for Data Science, SQL & Database Systems.",
      "Maintained top-tier academic standing with special focus on neural network design and data pipelines.",
      "Active member of the University AI & Coding Society, hosting student webinars on prompt engineering."
    ]
  },
  {
    id: "edu-2",
    degree: "Higher Secondary Education (IT & Math)",
    institution: "C.M Jr College Of Science & Commerce",
    duration: "2024 - 2026",
    description: "Completed secondary education with a rigorous focus on sciences, scoring high distinctions in Computer Science and Mathematics.",
    achievements: [
      "Built a student registration and grades tracking database using Python and MySQL as a capstone project.",
      "Represented school in state-level coding olympiads and mathematical competitions."
    ]
  }
];

export const skillsList: Skill[] = [
  { name: "HTML", category: "frontend", percentage: 95, iconName: "Html5" },
  { name: "CSS", category: "frontend", percentage: 90, iconName: "Css3" },
  { name: "JavaScript", category: "frontend", percentage: 85, iconName: "Code" },
  { name: "Python", category: "backend", percentage: 88, iconName: "Terminal" },
  { name: "SQL", category: "data", percentage: 82, iconName: "Database" },
  { name: "MS Excel", category: "tools", percentage: 85, iconName: "FileSpreadsheet" },
  { name: "AI Tools", category: "tools", percentage: 92, iconName: "Sparkles" },
  { name: "Data Analysis", category: "data", percentage: 80, iconName: "BarChart3" },
  { name: "Problem Solving", category: "tools", percentage: 88, iconName: "Lightbulb" }
];

export const whatIDoList: WhatIDo[] = [
  {
    id: "do-1",
    title: "Studying Data Science",
    description: "Uncovering clean patterns in complex datasets, training predictive models, and analyzing multi-variable statistical trends.",
    iconName: "GraduationCap"
  },
  {
    id: "do-2",
    title: "Learning Python",
    description: "Deepening my expertise in scientific libraries (Pandas, NumPy, Scikit-learn) and designing custom scripts for automation.",
    iconName: "Binary"
  },
  {
    id: "do-3",
    title: "Building Websites",
    description: "Crafting fully responsive, highly interactive web applications using clean frameworks, tailored to deliver seamless user experiences.",
    iconName: "Layout"
  },
  {
    id: "do-4",
    title: "Exploring Artificial Intelligence",
    description: "Engaging with Large Language Models, deep neural architectures, prompt mechanics, and AI agent frameworks.",
    iconName: "Brain"
  },
  {
    id: "do-5",
    title: "Creating Personal Projects",
    description: "Translating theoretical knowledge into production-ready software, merging analytical algorithms with intuitive visual web dashboards.",
    iconName: "FolderGit2"
  },
  {
    id: "do-6",
    title: "Improving Technical Skills",
    description: "Constantly solving competitive algorithmic challenges and learning advanced software patterns to build fast and secure apps.",
    iconName: "TrendingUp"
  }
];

export const projectsList: Project[] = [
  {
    id: "proj-1",
    title: "AI Customer Churn Predictor",
    description: "A machine learning pipeline that predicts customer attrition based on demographics, credit scores, and product activity indicators.",
    longDescription: "Designed an end-to-end data science project utilizing a clean Random Forest classifier. Cleaned noisy structured datasets, evaluated hyperparameter matrices, and built a custom interactive UI using modern layouts to let stakeholders tweak customer fields in real-time to observe churn risk scores.",
    techStack: ["Python", "Pandas", "Scikit-Learn", "Matplotlib", "Streamlit"],
    image: "images/gallery1.jpg",
    githubUrl: "https://github.com/zkbusinesshub",
    liveUrl: "#",
    category: "data-science"
  },
  {
    id: "proj-2",
    title: "Interactive Analytics Dashboard",
    description: "A premium glassmorphic dashboard built to display relational dataset analytics dynamically with clean fluid animations.",
    longDescription: "Developed a stunning front-end data dashboard leveraging customizable SVG charts. Includes detailed CSV file parsing capabilities, responsive layout grids, and deep multi-variable filtering that re-renders statistics on-the-fly, styled meticulously to fit premium Dark Navy aesthetics.",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Recharts", "Lucide Icons"],
    image: "images/gallery3.jpg",
    githubUrl: "https://github.com/zkbusinesshub/zk-digital-solutions",
    liveUrl: "#",
    category: "web-dev"
  },
  {
    id: "proj-3",
    title: "Gemini-Powered Smart Assistant",
    description: "A high-performance assistant utilizing the Google GenAI SDK to summarize, analyze, and query massive custom text databases.",
    longDescription: "Integrated a serverless API proxy using Node.js and the official @google/genai SDK. Features smart context management, prompt template configurations, and an elegant conversational interface designed with smooth sliding cards and rich markdown support.",
    techStack: ["React", "Express", "@google/genai", "TypeScript", "Tailwind CSS"],
    image: "images/gallery5.jpg",
    githubUrl: "https://github.com/zkbusinesshub/zk-digital-solutions",
    liveUrl: "#",
    category: "ai"
  },
  {
    id: "proj-4",
    title: "EcoPath Optimizer",
    description: "An algorithmic project focused on graph traversal techniques to compute lowest-emission transit corridors in smart cities.",
    longDescription: "Implements modified Dijkstra's and A* pathfinding models in Python to calculate eco-efficient routes. Features an interactive leaflet map in the frontend that visualizes the nodes, carbon offsets, and comparative routing alternatives.",
    techStack: ["Python", "Flask", "SQL", "Leaflet.js", "Tailwind CSS"],
    image: "images/gallery4.jpg",
    githubUrl: "https://github.com/usmanpathan01/ecopath-optimizer",
    liveUrl: "#",
    category: "data-science"
  }
];

export const galleryImages: GalleryImage[] = [
  {
    id: "img-1",
    src: "images/gallery1.jpg",
    caption: "Premium Data Science Dashboard with modern glowing UI visualization widgets.",
    category: "Data Science"
  },
  {
    id: "img-2",
    src: "images/gallery2.jpg",
    caption: "Midnight coding session - focus, mechanical keyboards, and clean reactive components.",
    category: "Programming"
  },
  {
    id: "img-3",
    src: "images/gallery3.jpg",
    caption: "Futuristic artificial neural network concept rendering representing deep cognitive connections.",
    category: "AI"
  },
  {
    id: "img-4",
    src: "images/gallery4.jpg",
    caption: "Minimalist, distraction-free study space featuring clean design, coffee, and math notebooks.",
    category: "Setup"
  },
  {
    id: "img-5",
    src: "images/gallery5.jpg",
    caption: "Advanced silicon microchip trace architecture representing the physical foundations of AI systems.",
    category: "Hardware"
  },
  {
    id: "img-6",
    src: "images/gallery6.jpg",
    caption: "Exploring numerical systems and machine learning structures on a custom glass equations whiteboard.",
    category: "Math"
  }
];

export const achievementsList: Achievement[] = [
  {
    id: "ach-1",
    count: 12,
    suffix: "+",
    label: "Projects Completed",
    iconName: "Briefcase"
  },
  {
    id: "ach-2",
    count: 8,
    suffix: "+",
    label: "Skills Mastered",
    iconName: "BookOpen"
  },
  {
    id: "ach-3",
    count: 6,
    suffix: "+",
    label: "Specialist Certificates",
    iconName: "Award"
  },
  {
    id: "ach-4",
    count: 500,
    suffix: "h+",
    label: "Dedicated Coding & Learning",
    iconName: "Clock"
  }
];

export const funFactsList: FunFact[] = [
  {
    id: "fun-1",
    fact: "Fascinated by semiconductor architectures and how quantum computing will redefine future model speed.",
    iconName: "Cpu"
  },
  {
    id: "fun-2",
    fact: "Passionate about orchestrating autonomous multi-agent systems to solve complex daily automation challenges.",
    iconName: "Sparkles"
  },
  {
    id: "fun-3",
    fact: "A strict believer in Apple-standard attention to detail—obsessed with perfect padding, visual ratios, and letter tracking.",
    iconName: "Compass"
  },
  {
    id: "fun-4",
    fact: "Continuously drafting micro-SaaS business models, bridging pure data analytics with consumer experiences.",
    iconName: "Lightbulb"
  },
  {
    id: "fun-5",
    fact: "I spend at least 45 minutes every morning reading tech newsletters and researching cutting-edge papers on arXiv.",
    iconName: "RefreshCw"
  }
];
