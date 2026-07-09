// ============================================================
// portfolioData.js — Centralized configuration for Kavya Agarwal Portfolio
// All external links, personal info, and content in one place.
// Update this file to change any content across the entire site.
// ============================================================

export const personalInfo = {
  name: "Kavya Agarwal",
  firstName: "Kavya",
  brandName: "Kavya",
  title: "AI Engineer & Full Stack Developer",
  location: "Bhubaneswar, Odisha, India",

  phone: "+91 9897980281",

  emails: {
    primary: "kavyaag1617@gmail.com",
    secondary: "kavyaag1617@gmail.com",
  },

  summary:
    "Computer Science undergraduate at IIIT Bhubaneswar passionate about Artificial Intelligence, Full Stack Development, Machine Learning, and building intelligent applications using LangChain, LangGraph, RAG, and modern web technologies.",

  resumeUrl: "/Kavya_Agarwal_Resume.pdf",
};

export const socialLinks = {
  github: "https://github.com/KA18202005",

  linkedin: "https://linkedin.com/in/kavya-agarwal-8939a8312",

  instagram: "https://instagram.com/_kavya.ag15_",
};

export const heroContent = {
  greeting: "Hi, I'm Kavya Agarwal",

  titleHighlight: "AI Engineer & Full Stack Developer",

  subtitle:
"Building AI-powered applications, RAG systems, Machine Learning solutions, and scalable Full Stack products using FastAPI, Next.js, Gemini, and modern web technologies.",

  ctaPrimary: {
    text: "View My Work",
    href: "#projects",
  },

  ctaSecondary: {
    text: "Contact Me",
    href:
      "mailto:kavyaag1617@gmail.com?subject=Let's Connect",
  },

  ctaResume: {
    text: "Download Resume",
    href: "/Kavya_Agarwal_Resume.pdf",
  },
};

export const aboutContent = {
  heading: "Hello!",

  bio: ` Hi, I'm <span class="text-black text-xl font-black tracking-wide uppercase">KAVYA AGARWAL</span>, a Computer Science undergraduate at IIIT Bhubaneswar passionate about Artificial Intelligence, Machine Learning, Agentic AI, Retrieval-Augmented Generation (RAG), and Full Stack Development.

I enjoy building production-ready AI applications with FastAPI, Next.js, LangChain, LangGraph, vector databases, and modern cloud technologies. `,

  techStack: [
    "Generative AI",
    "LangChain",
    "FastAPI",
    "Next.js",
    "Machine Learning",
  ],
};

export const skillsContent = {
  badge: "How I Build AI Products",

  heading: "From idea to intelligent application",

  description:
    "I follow a structured engineering workflow to transform ideas into production-ready AI applications with modern Full Stack technologies.",

  cards: [
    {
      number: "01",
      title: "Understand the Problem",
      text: "Every project begins with understanding the business problem, defining objectives, researching users, and planning an effective AI-driven solution.",
    },

    {
      number: "02",
      title: "Design AI Architecture",
      text: "I design scalable architectures using FastAPI, Next.js, vector databases, Retrieval-Augmented Generation (RAG), and Agentic AI workflows.",
    },

    {
      number: "03",
      title: "Build & Integrate",
      text: "Developing robust backend APIs, responsive frontends, AI pipelines, authentication, databases, and seamless LLM integrations into a complete product.",
    },

    {
      number: "04",
      title: "Deploy & Optimize",
      text: "Deploying applications on cloud platforms, optimizing performance, monitoring usage, and continuously improving the product based on feedback.",
    },
  ],

  endText: "Let's Build Something Amazing 🚀",
};

// Brand New Technical Skills Data
export const technicalSkills = {
  categories: [
    {
      title: "Programming Languages",
      skills: [
        { name: "C++", level: 95 },
        { name: "Python", level: 92 },
        { name: "JavaScript", level: 90 },
        { name: "C", level: 88 }
      ]
    },

    {
      title: "Generative AI",
      skills: [
        { name: "LangChain", level: 92 },
        { name: "LangGraph", level: 90 },
        { name: "RAG", level: 92 },
        { name: "Prompt Engineering", level: 90 },
        { name: "Agentic AI", level: 88 },
        { name: "MCP", level: 86 }
      ]
    },

    {
      title: "Full Stack Development",
      skills: [
        { name: "Next.js", level: 92 },
        { name: "React.js", level: 90 },
        { name: "FastAPI", level: 90 },
        { name: "Flask", level: 84 },
        { name: "Tailwind CSS", level: 92 },
        { name: "Streamlit", level: 88 }
      ]
    },

    {
      title: "Machine Learning",
      skills: [
        { name: "Scikit-Learn", level: 90 },
        { name: "PyTorch", level: 82 },
        { name: "NLP", level: 88 },
        { name: "Deep Learning", level: 82 }
      ]
    },

    {
      title: "Databases",
      skills: [
        { name: "MongoDB", level: 92 },
        { name: "MySQL", level: 88 },
        { name: "Qdrant Cloud", level: 90 },
        { name: "ChromaDB", level: 88 },
        { name: "FAISS", level: 85 }
      ]
    },

    {
      title: "Tools & Core CS",
      skills: [
        { name: "Git & GitHub", level: 95 },
        { name: "Docker", level: 82 },
        { name: "VS Code", level: 98 },
        { name: "DSA", level: 96 },
        { name: "OOP", level: 92 },
        { name: "DBMS", level: 90 }
      ]
    }
  ]
};

// Brand New Leadership Data
export const leadershipList = [
  {
    title: "Team Lead – Tata InnoVent Hackathon",
    description:
      "Leading the development of an AI-powered solution for the Tata InnoVent Hackathon. Responsible for system architecture, task planning, backend development, and coordinating the overall project execution.",
    role: "Team Lead",
    badge: "Leadership",
  },

  {
    title: "Team Lead – Odoo Hackathon",
    description:
      "Leading a multidisciplinary team to design and build an innovative solution for the Odoo Hackathon while managing project planning, feature implementation, and team collaboration.",
    role: "Team Lead",
    badge: "Leadership",
  },

  {
    title: "Open Source Contributor",
    description:
      "Actively contribute to open-source projects through GitHub by submitting pull requests, improving documentation, and collaborating with developers worldwide.",
    role: "Contributor",
    badge: "Open Source",
  },

  {
    title: "Competitive Programmer",
    description:
      "Solved 1000+ DSA problems across LeetCode and GeeksforGeeks while strengthening algorithmic thinking and problem-solving skills.",
    role: "Problem Solver",
    badge: "DSA",
  }
];


// Brand New Soft Skills Data
export const softSkillsList = [
  { name: "Leadership", icon: "👑", desc: "Guiding teams, managing tasks, and driving project completion with shared vision." },
  { name: "Public Speaking", icon: "🎤", desc: "Confident stage presence, anchoring summits, and delivering articulate technical ideas." },
  { name: "Team Collaboration", icon: "🤝", desc: "Collaborating across fields, building racing carts, and engineering code in sync." },
  { name: "Communication", icon: "💬", desc: "Clear, concise, and structured interactions in both business and technical contexts." },
  { name: "Problem Solving", icon: "🧩", desc: "Breaking down complex engineering tasks into clean, logical, and modular pieces." },
  { name: "Adaptability", icon: "🌟", desc: "Quick to pick up new frameworks like FastAPI, Spring Boot, or automation tools like n8n." },
  { name: "Creativity", icon: "🎨", desc: "Blending cinematic aesthetics with software structure to build premium experiences." },
  { name: "Time Management", icon: "⏰", desc: "Balancing B.Tech studies, event hosting, and developing robust software platforms." }
];

export const projects = [
  {
    id: "memora",
    number: "01",
    badge: "⭐ Flagship Project",
    title: "Memora",

    description:
      "An AI-powered personal knowledge management system that transforms documents into an intelligent second brain. Memora supports PDF ingestion, semantic search, Retrieval-Augmented Generation (RAG), Knowledge Graph visualization, AI-generated quizzes, revision planning, and retention prediction to help users learn and retain knowledge efficiently.",

    techTags: [
      "Next.js",
      "FastAPI",
      "Gemini",
      "LangChain",
      "MongoDB",
      "ChromaDB",
      "Machine Learning",
      "RAG"
    ],

    links: {
      github: "https://github.com/KA18202005/Memora",
      demo: "https://memora-sigma-six.vercel.app/"
    },

    isFlagship: true
  },

  {
    id: "interview-ai",

    number: "02",

    title: "Interview AI",

    description:
      "An AI-powered interview preparation platform that analyzes resumes, matches them against job descriptions, generates ATS scores, conducts mock interviews, and creates personalized career roadmaps using Google's Gemini AI.",

    techTags: [
      "React",
      "FastAPI",
      "Gemini",
      "MongoDB",
      "Tailwind CSS"
    ],

    links: {
      github: "https://github.com/KA18202005/InterviewAI",
      demo: "https://interview-ai-chi-self.vercel.app/"
    },

    isFlagship: false
  },

  {
    id: "resume-expert",

    number: "03",

    title: "AI Resume Expert",

    description:
      "A resume analysis platform powered by Gemini AI that evaluates resumes against job descriptions, generates ATS scores, identifies missing skills, and provides personalized improvement suggestions.",

    techTags: [
      "Python",
      "Streamlit",
      "Gemini",
      "PyMuPDF"
    ],

    links: {
      github: "https://github.com/KA18202005/Resume-ATS",
      demo: "https://resume-ats-kavya.streamlit.app/"
    },

    isFlagship: false
  }
];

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

export const achievements = [
  {
    icon: "🏆",
    value: "1000+",
    title: "DSA Problems Solved",
    description:
      "Solved 1000+ coding problems across LeetCode, GeeksforGeeks, CodeStudio, and other platforms.",
  },

  {
    icon: "⭐",
    value: "2000+",
    title: "LeetCode Contest Rating",
    description:
      "Achieved a 2000+ contest rating by consistently participating in competitive programming contests.",
  },

  {
    icon: "🎓",
    value: "8.77",
    title: "Current CGPA",
    description:
      "Maintaining an excellent academic record in Computer Science Engineering at IIIT Bhubaneswar.",
  },

  {
    icon: "🤖",
    value: "3+",
    title: "Production AI Projects",
    description:
      "Built and deployed full-stack AI applications including Memora, Interview AI, and AI Resume Expert.",
  },
];

export const education = {
  degree: "B.Tech – Computer Science & Engineering",
  institution: "International Institute of Information Technology, Bhubaneswar",
  cgpa: "8.77",
  graduation: "2028",
  twelfth: "12th Science – 96%",
  tenth: "10th CBSE – 93.8%",
};

export const footerContent = {
  taglines: [
    "AI Engineer",
    "Generative AI • Machine Learning • Full Stack",
    "Building Intelligent Applications",
  ],

  credential:
    "B.Tech CSE • CGPA 8.77 • IIIT Bhubaneswar",

  copyright: `© ${new Date().getFullYear()} Kavya Agarwal • Built with React & Vite`,
};

// EmailJS Configuration
// Will read directly from environment variables in Vite (starting with VITE_)
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
