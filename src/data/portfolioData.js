// ============================================================
// portfolioData.js — Centralized configuration for Kavya Agarwal Portfolio
// All external links, personal info, and content in one place.
// ============================================================

export const personalInfo = {
  name: "Kavya Agarwal",
  firstName: "Kavya",
  brandName: "Kavya",
  title: "AI/ML Engineer | Full Stack Developer",
  location: "Bhubaneswar, Odisha, India",

  phone: "+91 9897980281",

  emails: {
    primary: "kavyaag1617@gmail.com",
    secondary: "kavyaag1617@gmail.com",
  },

  summary:
    "Computer Science undergraduate at IIIT Bhubaneswar building AI-powered and full-stack applications using LLMs, RAG, AI Agents, FastAPI, and Next.js. Solved 1400+ DSA problems with a 2000+ LeetCode Contest Rating and hands-on experience developing full-stack AI applications.",

  resumeUrl: "/Kavya_Agarwal_Resume.pdf",
};

export const socialLinks = {
  github: "https://github.com/KA18202005",
  linkedin: "https://linkedin.com/in/kavya-agarwal-8939a831",
  instagram: "https://instagram.com/_kavya.ag15_",
};

export const heroContent = {
  greeting: "Hi, I'm Kavya Agarwal",

  titleHighlight: "AI/ML Engineer | Full Stack Developer",

  subtitle:
    "Building AI-powered and full-stack applications using LLMs, RAG, AI Agents, FastAPI, Next.js, Gemini, and modern web technologies.",

  ctaPrimary: {
    text: "View My Work",
    href: "#projects",
  },

  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:kavyaag1617@gmail.com?subject=Let's Connect",
  },

  ctaResume: {
    text: "Download Resume",
    href: "/Kavya_Agarwal_Resume.pdf",
  },
};

export const aboutContent = {
  heading: "Hello!",

  bio: `
    Hi, I'm <span class="text-black text-xl font-black tracking-wide uppercase">KAVYA AGARWAL</span>,
    a Computer Science undergraduate at IIIT Bhubaneswar building AI-powered and full-stack applications.

    I work with LLMs, Retrieval-Augmented Generation (RAG), AI Agents, FastAPI, Next.js,
    vector databases, machine learning, and modern web technologies to turn ideas into
    complete software products.
  `,

  techStack: [
    "Generative AI",
    "RAG",
    "LangChain",
    "LangGraph",
    "FastAPI",
    "Next.js",
  ],
};

export const skillsContent = {
  badge: "How I Build AI Products",

  heading: "From idea to intelligent application",

  description:
    "I combine AI engineering and full-stack development to build complete applications, from backend APIs and databases to AI pipelines and user-facing interfaces.",

  cards: [
    {
      number: "01",
      title: "Understand the Problem",
      text:
        "Start by understanding the problem, defining requirements, identifying users, and designing a practical solution.",
    },

    {
      number: "02",
      title: "Design the Architecture",
      text:
        "Design application architecture using FastAPI, Next.js, databases, vector search, RAG pipelines, and AI workflows.",
    },

    {
      number: "03",
      title: "Build & Integrate",
      text:
        "Develop backend APIs, responsive interfaces, authentication, databases, AI pipelines, and LLM integrations into complete products.",
    },

    {
      number: "04",
      title: "Deploy & Improve",
      text:
        "Deploy applications using modern cloud platforms, test functionality, improve reliability, and iterate based on feedback.",
    },
  ],

  endText: "Let's Build Something Amazing 🚀",
};

// ============================================================
// TECHNICAL SKILLS
// ============================================================

export const technicalSkills = {
  categories: [
    {
      title: "Programming Languages",
      skills: [
        { name: "C++" },
        { name: "Python" },
        { name: "C" },
      ],
    },

    {
      title: "Frontend",
      skills: [
        { name: "Next.js" },
        { name: "React.js" },
        { name: "Tailwind CSS" },
        { name: "HTML" },
        { name: "CSS" },
      ],
    },

    {
      title: "Backend",
      skills: [
        { name: "FastAPI" },
        { name: "Flask" },
        { name: "Streamlit" },
      ],
    },

    {
      title: "AI / LLM Engineering",
      skills: [
        { name: "LangChain" },
        { name: "LangGraph" },
        { name: "Gemini" },
        { name: "RAG" },
        { name: "AI Agents" },
        { name: "MCP" },
      ],
    },

    {
      title: "Machine Learning",
      skills: [
        { name: "PyTorch" },
        { name: "Scikit-learn" },
        { name: "TensorFlow" },
        { name: "NLP" },
        { name: "Deep Learning" },
      ],
    },

    {
      title: "Databases & Vector Search",
      skills: [
        { name: "MongoDB Atlas" },
        { name: "PostgreSQL" },
        { name: "MySQL" },
        { name: "Qdrant" },
        { name: "ChromaDB" },
        { name: "FAISS" },
      ],
    },

    {
      title: "Cloud & Deployment",
      skills: [
        { name: "Vercel" },
        { name: "Railway" },
        { name: "Render" },
      ],
    },

    {
      title: "Tools",
      skills: [
        { name: "Git" },
        { name: "GitHub" },
        { name: "Docker" },
        { name: "Hugging Face" },
        { name: "Ollama" },
        { name: "VS Code" },
        { name: "n8n" },
      ],
    },

    {
      title: "Core CS",
      skills: [
        { name: "Data Structures & Algorithms" },
        { name: "OOP" },
        { name: "DBMS" },
        { name: "Operating Systems" },
      ],
    },
  ],
};

// ============================================================
// LEADERSHIP
// ============================================================

export const leadershipList = [
  {
    title: "Team Leader – Odoo Hackathon 2026",
    description:
      "Selected for the Final Round of Odoo Hackathon 2026 as Team Leader, leading a team of 3 to develop TransitOps, a transportation management solution.",
    role: "Team Leader",
    badge: "Hackathon",
  },

  {
    title: "Competitive Programmer",
    description:
      "Solved 1400+ Data Structures & Algorithms problems across LeetCode and other coding platforms while achieving a 2000+ LeetCode Contest Rating.",
    role: "Problem Solver",
    badge: "DSA",
  },
];

// ============================================================
// SOFT SKILLS
// ============================================================

export const softSkillsList = [
  {
    name: "Leadership",
    icon: "👑",
    desc: "Leading teams, coordinating tasks, and driving projects toward completion.",
  },

  {
    name: "Problem Solving",
    icon: "🧩",
    desc: "Breaking complex engineering problems into structured and practical solutions.",
  },

  {
    name: "Team Collaboration",
    icon: "🤝",
    desc: "Collaborating with teammates across development, integration, and project execution.",
  },

  {
    name: "Communication",
    icon: "💬",
    desc: "Communicating technical ideas clearly and working effectively within teams.",
  },

  {
    name: "Adaptability",
    icon: "🌟",
    desc: "Learning and applying new frameworks, AI tools, and engineering technologies.",
  },
];

// ============================================================
// PROJECTS
// ============================================================

export const projects = [
  {
    id: "hostelhub",
    number: "01",
    badge: "Featured Project",
    title: "HostelHub",

    description:
      "An AI-powered hostel maintenance and campus management platform with role-based workflows for students, maintenance staff, and administrators. Supports complaint management, AI-based classification and duplicate detection, notifications, announcements, and automated staff assignment.",

    techTags: [
      "Next.js",
      "FastAPI",
      "PostgreSQL",
      "Gemini",
      "SQLModel",
      "Alembic",
      "JWT",
      "RBAC",
    ],

    links: {
      github: "https://github.com/KA18202005/HostelHub",
      demo: "https://hostelhub-livid.vercel.app",
    },

    isFlagship: true,
  },

  {
    id: "memora",
    number: "02",
    badge: "⭐ Flagship Project",
    title: "Memora",

    description:
      "An AI-powered knowledge management platform using RAG for semantic search and document-based question answering. Memora supports PDF processing, embeddings, vector search, knowledge graph visualization, revision recommendations, and retention analytics.",

    techTags: [
      "Next.js",
      "FastAPI",
      "MongoDB Atlas",
      "Qdrant",
      "Gemini",
      "RAG",
      "Knowledge Graph",
      "Machine Learning",
    ],

    links: {
      github: "https://github.com/KA18202005/Memora",
      demo: "https://memora-sigma-six.vercel.app/",
    },

    isFlagship: true,
  },

  {
    id: "interview-ai",
    number: "03",
    badge: "AI Application",
    title: "InterviewAI",

    description:
      "An AI-powered interview preparation platform with resume analysis, ATS scoring, AI mock interviews, personalized interview feedback, career insights, learning recommendations, dashboard analytics, and PDF report generation.",

    techTags: [
      "Next.js",
      "FastAPI",
      "MongoDB Atlas",
      "Gemini",
      "JWT",
    ],

    links: {
      github: "https://github.com/KA18202005/InterviewAI",
      demo: "https://interview-ai-chi-self.vercel.app/",
    },

    isFlagship: false,
  },
];

// ============================================================
// CERTIFICATIONS
// ============================================================

export const certificates = {
  featured: [
    {
      name: "Machine Learning Specialization",
      issuer: "Stanford University",
      icon: "🧠",
    },

    {
      name: "Supervised Machine Learning: Regression & Classification",
      issuer: "DeepLearning.AI & Stanford University",
      icon: "📈",
    },

    {
      name: "Advanced Learning Algorithms",
      issuer: "DeepLearning.AI",
      icon: "🤖",
    },

    {
      name: "Unsupervised Learning, Recommenders & Reinforcement Learning",
      issuer: "DeepLearning.AI & Stanford University",
      icon: "🎯",
    },

    {
      name: "Google Certifications",
      issuer: "Google",
      icon: "✨",
    },
  ],

  viewAllUrl:
    "https://www.linkedin.com/in/kavya-agarwal-8939a8312/details/certifications/",
};

// ============================================================
// ACHIEVEMENTS
// ============================================================

export const achievements = [
  {
    icon: "🏆",
    value: "1400+",
    title: "DSA Problems Solved",
    description:
      "Solved 1400+ Data Structures & Algorithms problems across LeetCode and other coding platforms.",
  },

  {
    icon: "⭐",
    value: "2000+",
    title: "LeetCode Contest Rating",
    description:
      "Achieved a 2000+ LeetCode Contest Rating.",
  },

  {
    icon: "🎓",
    value: "8.77",
    title: "CGPA",
    description:
      "Current CGPA in Computer Science Engineering at IIIT Bhubaneswar.",
  },

  {
    icon: "🏆",
    value: "Finalist",
    title: "Odoo Hackathon 2026",
    description:
      "Selected for the Final Round of Odoo Hackathon 2026 as Team Leader with a team of 3.",
  },
];

// ============================================================
// EDUCATION
// ============================================================

export const education = {
  degree: "B.Tech – Computer Science & Engineering",
  institution:
    "International Institute of Information Technology, Bhubaneswar",
  cgpa: "8.77",
  graduation: "2028",
  twelfth: "12th Science – 96%",
  tenth: "10th CBSE – 93.8%",
};

// ============================================================
// FOOTER
// ============================================================

export const footerContent = {
  taglines: [
    "AI/ML Engineer",
    "Full Stack Developer",
    "Generative AI • RAG • AI Agents",
  ],

  credential: "B.Tech CSE • CGPA 8.77 • IIIT Bhubaneswar",

  copyright: `© ${new Date().getFullYear()} Kavya Agarwal • Built with React & Vite`,
};

// ============================================================
// EMAILJS CONFIGURATION
// ============================================================

export const emailjsConfig = {
  serviceId:
    import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",

  templateId:
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",

  publicKey:
    import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};