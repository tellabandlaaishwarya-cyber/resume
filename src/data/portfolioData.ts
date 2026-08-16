import { EducationItem, SkillCategory, CertificationItem, PersonalityTraitItem, ProjectItem } from '../types';

export const PERSONAL_INFO = {
  name: "Tellabandla Aishwarya",
  shortName: "Aishwarya",
  title: "B.Tech in Artificial Intelligence & Data Science",
  role: "Aspiring Software Engineer & Frontend Developer",
  email: "tellabandlaaishwarya@gmail.com",
  phone: "+91 7794915340",
  formattedPhone: "+91 77949 15340",
  location: "Anantapur, Andhra Pradesh, India",
  codechefUrl: "https://www.codechef.com/users/awec232t1a05I0",
  codechefUsername: "awec232t1a05I0",
  leetcodeProblemsCount: "150+",
  codechefProblemsCount: "1000+",
  cgpa: "8.39 / 10",
  careerObjective: "A motivated and adaptable individual with a strong desire for continuous learning and a knack for problem-solving. Eager to apply my knowledge and creativity to contribute meaningfully in a professional setting while growing into a role that adds value to the organization."
};

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: "btech-ai-ds",
    degree: "B.Tech in Artificial Intelligence and Data Science",
    institution: "Ashoka Women's Engineering College",
    location: "Kurnool / Andhra Pradesh",
    period: "2023 - 2027",
    percentage: "8.39 / 10",
    percentageType: "CGPA",
    scoreLabel: "Current CGPA: 8.39 / 10",
    highlights: [
      "Specialization in Artificial Intelligence, Machine Learning & Data Analytics",
      "Rigorous coursework in Data Structures, Algorithms, Object Oriented Programming, and Database Systems",
      "Active participant in technical symposiums and competitive coding hackathons"
    ]
  },
  {
    id: "intermediate-mpc",
    degree: "AP Board of Intermediate (MPC - Math, Physics, Chemistry)",
    institution: "SLN Degree College",
    location: "Anantapur, Andhra Pradesh",
    period: "2021 - 2023",
    percentage: "8.4 / 10",
    percentageType: "CGPA",
    scoreLabel: "GPA: 8.4 / 10 (84%)",
    highlights: [
      "Focused on advanced Mathematics, Calculus, Analytical Physics, and Chemistry",
      "Consistently achieved top tier academic performance and mathematical reasoning foundation"
    ]
  },
  {
    id: "secondary-school",
    degree: "AP Board of Secondary Education (SSC)",
    institution: "AP Model School",
    location: "Vidapanakal, Andhra Pradesh",
    period: "2020 - 2021",
    percentage: "8.4 / 10",
    percentageType: "CGPA",
    scoreLabel: "GPA: 8.4 / 10 (84%)",
    highlights: [
      "Strong foundational excellence in Science, Mathematics, and English Communication",
      "Active engagement in academic competitions and school leadership activities"
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Languages",
    iconName: "Code2",
    skills: [
      { name: "JAVA", level: "Advanced", description: "OOPs, Collections, Multithreading, DSA implementation" },
      { name: "SQL", level: "Proficient", description: "Relational Queries, Joins, Aggregations, Schema design" },
      { name: "Python", level: "Intermediate", description: "Data science scripts, CodeChef problem solving" },
      { name: "C++", level: "Intermediate", description: "Competitive programming, STL & memory concepts" }
    ]
  },
  {
    title: "Web Technologies",
    iconName: "Globe",
    skills: [
      { name: "HTML5", level: "Expert", description: "Semantic markup, Accessibility, Document layout" },
      { name: "CSS3", level: "Expert", description: "Flexbox, Grid, Responsive Design, Animations" },
      { name: "JavaScript (ES6+)", level: "Advanced", description: "Async/Await, DOM manipulation, Fetch API, LocalStorage" },
      { name: "Tailwind CSS", level: "Proficient", description: "Utility-first rapid responsive UI styling" }
    ]
  },
  {
    title: "Core Skills & DSA",
    iconName: "Cpu",
    skills: [
      { name: "Data Structures & Algorithms", level: "Expert", description: "Arrays, Linked Lists, Trees, Graphs, Sorting, Prefix Sums" },
      { name: "Problem Solving", level: "Expert", description: "1000+ CodeChef & 150+ LeetCode problems solved" },
      { name: "Object Oriented Design", level: "Advanced", description: "Encapsulation, Polymorphism, Abstraction, Clean Code" },
      { name: "Database Management", level: "Proficient", description: "Relational database structuring and querying" }
    ]
  },
  {
    title: "Tools & Platforms",
    iconName: "Wrench",
    skills: [
      { name: "VS Code", level: "Advanced", description: "Primary IDE with custom developer tooling & extensions" },
      { name: "GitHub / Git", level: "Proficient", description: "Version control, branching, repository management" },
      { name: "MS Excel", level: "Proficient", description: "Data analysis, formulas, formatting, charting" },
      { name: "MS Word & PowerPoint", level: "Proficient", description: "Technical documentation and presentation design" }
    ]
  }
];

export const PERSONALITY_TRAITS: PersonalityTraitItem[] = [
  {
    id: "growth-mindset",
    trait: "Growth Mindset",
    tagline: "Lifelong Learner & Feedback Driven",
    description: "Always open to learning and improving through continuous feedback, actively pushing boundaries in technical problem solving.",
    bulletPoints: [
      "Embraces challenging algorithmic problems as growth opportunities",
      "Actively seeks constructive peer and mentor feedback to refine code quality",
      "Continually explores emerging AI technologies and modern web stacks"
    ],
    icon: "TrendingUp"
  },
  {
    id: "problem-solving",
    trait: "Problem Solving Orientation",
    tagline: "Structured & Analytical Thinker",
    description: "Approaches complex challenges with structured solutions, breaking down large problems into manageable algorithmic components.",
    bulletPoints: [
      "Proven track record with 1000+ solved problems on CodeChef",
      "Employs methodical debugging, edge-case analysis, and time complexity optimization",
      "Translates real-world requirements into clean, maintainable software architectures"
    ],
    icon: "Target"
  },
  {
    id: "time-management",
    trait: "Time Management",
    tagline: "Efficient & Deadline Focused",
    description: "High ability to prioritize tasks, meet tight project deadlines under pressure, and maintain high code quality.",
    bulletPoints: [
      "Successfully balances B.Tech degree coursework with competitive programming regimes",
      "Structured schedule planning for training, mock tests, and project development",
      "Reliable delivery on academic milestones and team responsibilities"
    ],
    icon: "Clock"
  },
  {
    id: "adaptability",
    trait: "Adaptability",
    tagline: "Agile & Quick Onboarding",
    description: "Comfortable with rapid change, learning new frameworks and environments quickly with curiosity and resilience.",
    bulletPoints: [
      "Fast learner transitioning smoothly between Java, Python, C++, and modern Web tech",
      "Thrives in dynamic collaborative team settings and diverse technical stacks",
      "Resilient when tackling unforeseen system bugs or shifting project scopes"
    ],
    icon: "Sparkles"
  }
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "cert-ds-mindluster",
    title: "Data Science and Data Preparation",
    issuer: "Mind Luster",
    category: "Data Science",
    badgeColor: "from-blue-500 to-cyan-500",
    description: "Comprehensive certification covering data cleaning, preprocessing techniques, exploratory data analysis, and preparation pipelines for machine learning modeling."
  },
  {
    id: "cert-codechef-sorting",
    title: "Practice Sorting Problems Certification",
    issuer: "CodeChef",
    category: "Competitive Programming",
    badgeColor: "from-amber-500 to-orange-500",
    description: "Demonstrated mastery in sorting algorithms (Merge Sort, Quick Sort, Custom Comparators), algorithmic invariants, and in-place transformations."
  },
  {
    id: "cert-codechef-string",
    title: "Practice String Problems Certification",
    issuer: "CodeChef",
    category: "Competitive Programming",
    badgeColor: "from-emerald-500 to-teal-500",
    description: "Proficiency in string manipulation, pattern matching algorithms, two-pointer parsing, and hashing techniques on competitive test suites."
  },
  {
    id: "cert-codechef-prefixsum",
    title: "Practice Prefix Sum Problems Certification",
    issuer: "CodeChef",
    category: "Competitive Programming",
    badgeColor: "from-purple-500 to-indigo-500",
    description: "Expertise in range queries, 1D and 2D prefix array transformations, difference arrays, and optimizing subarray query complexities to O(1)."
  },
  {
    id: "cert-codechef-languages",
    title: "Language Certifications in Java, Python & C++",
    issuer: "CodeChef",
    category: "Languages",
    badgeColor: "from-rose-500 to-pink-500",
    description: "Verified language proficiency across Java, Python, and C++, showcasing deep syntax understanding, standard template libraries, and memory handling."
  },
  {
    id: "cert-nptel-english",
    title: "English Language for Competitive Exams",
    issuer: "NPTEL (National Programme on Technology Enhanced Learning)",
    category: "Academics",
    badgeColor: "from-violet-500 to-purple-600",
    description: "Academic certification demonstrating high-level verbal reasoning, grammatical precision, technical comprehension, and professional communication skills."
  },
  {
    id: "training-smart-interviews",
    title: "Smart Interviews - Data Structures & Algorithms Program",
    issuer: "Smart Interviews",
    category: "Competitive Programming",
    badgeColor: "from-indigo-600 to-blue-700",
    description: "Intensive training program focused on core DSA, recursion, dynamic programming, tree traversals, graph algorithms, and competitive coding interviews."
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "netflix-clone",
    title: "Netflix Clone - Streaming Experience",
    category: "Full-Featured Web Application",
    description: "A responsive movie streaming platform inspired by Netflix with real-time movie/TV catalog browsing, categorized carousels, and TMDB API integration.",
    longDescription: "This project is a movie streaming platform inspired by Netflix. Users can browse movies and TV shows in different categories like Trending, Popular, and Top Rated. An external API (like TMDB) is used to fetch real-time movie data, providing rich posters, synopses, user ratings, and release dates. The UI is fully responsive, working seamlessly across mobile, tablet, and desktop viewports. The main goal of this project was to elevate frontend engineering skills, master responsive CSS layouts, and implement real-world asynchronous API data flows.",
    technologies: ["JavaScript (ES6+)", "HTML5 / CSS3", "TMDB REST API", "Local Storage", "Responsive Design", "Flexbox & CSS Grid", "Asynchronous Fetch"],
    highlights: [
      "Real-time API integration fetching live movie & TV series metadata",
      "Categorized horizontal carousels: Trending Now, Top Rated, Action, Sci-Fi, Documentaries",
      "Dynamic Hero Banner featuring featured daily movie with live trailer preview simulation",
      "Detailed modal drawer with cast info, IMDb ratings, runtime, genres, and bookmarking to 'My List'",
      "Fully responsive navigation bar with scroll-aware opacity transitions"
    ],
    features: [
      "Dynamic search filtering across multiple genres and release years",
      "Interactive video trailer player modal with playback controls",
      "Bookmark / 'My List' persistent storage using browser local storage",
      "Touch-friendly carousel swiping and smooth navigation for mobile devices"
    ],
    featured: true
  }
];
