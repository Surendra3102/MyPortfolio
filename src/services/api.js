import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 8000,
});

export const fallbackPortfolioData = {
  profile: {
    name: "Surendra Appanagiri",
    title: "Python Full Stack Developer & AI Engineer",
    tagline: "Architecting Digital Realities.",
    bio: "B.Tech graduate in CSE (AI) with strong expertise in Python, React JS, Django REST Framework, and AI-powered backend systems. Experienced in building responsive full-stack applications, scalable APIs, and automated lead workflows.",
    objective: "B.Tech graduate in CSE (AI) with strong skills in Python, React, and backend development. Seeking a full-time FullStack + AI role where I can contribute to building scalable applications, APIs, and AI-powered tools while expanding my expertise in modern development workflows and cloud technologies.",
    email: "surendraappanagiri@gmail.com",
    phone: "+91 8106679878",
    location: "Hyderabad, Telangana",
    github_url: "https://github.com/Surendra3102",
    linkedin_url: "https://linkedin.com/in/iamsurendra",
    status_badge: "SYSTEM ONLINE_",
    photo_url: "/surendra.jpg"
  },
  skill_categories: [
    {
      id: 1,
      name: "Backend & APIs",
      slug: "backend",
      skills: [
        { id: 1, name: "Python", proficiency: 95, icon_name: "code", is_featured: true },
        { id: 2, name: "Django", proficiency: 92, icon_name: "terminal", is_featured: true },
        { id: 3, name: "Django REST Framework", proficiency: 92, icon_name: "api", is_featured: true },
        { id: 4, name: "REST API", proficiency: 92, icon_name: "hub", is_featured: true },
        { id: 5, name: "JWT Authentication", proficiency: 88, icon_name: "key", is_featured: false },
        { id: 6, name: "API Integration", proficiency: 88, icon_name: "webhook", is_featured: false }
      ]
    },
    {
      id: 2,
      name: "Frontend & UI",
      slug: "frontend",
      skills: [
        { id: 7, name: "React JS", proficiency: 90, icon_name: "javascript", is_featured: true },
        { id: 8, name: "JavaScript (ES6+)", proficiency: 90, icon_name: "data_object", is_featured: true },
        { id: 9, name: "HTML5 & CSS3", proficiency: 92, icon_name: "html", is_featured: true },
        { id: 10, name: "Tailwind CSS", proficiency: 88, icon_name: "palette", is_featured: false },
        { id: 11, name: "Three.js / WebGL", proficiency: 78, icon_name: "3d_rotation", is_featured: true }
      ]
    },
    {
      id: 3,
      name: "AI / ML & NLP",
      slug: "ai-ml",
      skills: [
        { id: 12, name: "Natural Language Processing", proficiency: 85, icon_name: "psychology", is_featured: true },
        { id: 13, name: "Machine Learning (Basics)", proficiency: 82, icon_name: "memory", is_featured: true },
        { id: 14, name: "Generative AI (Basics)", proficiency: 80, icon_name: "auto_awesome", is_featured: false },
        { id: 15, name: "Streamlit", proficiency: 88, icon_name: "view_in_ar", is_featured: false }
      ]
    },
    {
      id: 4,
      name: "Databases",
      slug: "databases",
      skills: [
        { id: 16, name: "MySQL", proficiency: 88, icon_name: "database", is_featured: true },
        { id: 17, name: "MongoDB", proficiency: 82, icon_name: "storage", is_featured: true },
        { id: 18, name: "PostgreSQL", proficiency: 85, icon_name: "dataset", is_featured: false }
      ]
    },
    {
      id: 5,
      name: "Cloud, DevOps & Tools",
      slug: "devops-tools",
      skills: [
        { id: 19, name: "AWS (EC2, S3, ASG, VPN)", proficiency: 85, icon_name: "cloud", is_featured: true },
        { id: 20, name: "Git & GitHub CI/CD", proficiency: 92, icon_name: "device_hub", is_featured: true },
        { id: 21, name: "Brevo CRM & Automation", proficiency: 90, icon_name: "mark_email_read", is_featured: true },
        { id: 22, name: "Vercel & Render", proficiency: 90, icon_name: "rocket_launch", is_featured: false },
        { id: 23, name: "GoDaddy Domain & DNS", proficiency: 88, icon_name: "language", is_featured: false }
      ]
    }
  ],
  projects: [
    {
      id: 1,
      title: "Infynex Global — HR Consultancy Platform",
      slug: "infynex-global-hr-consultancy",
      subtitle: "Full-Stack Portal with 4 Lead Capture Workflows & Automated Brevo Email Integration",
      description: "Revamped company's web portal with a modern, high-converting UI/UX. Designed and built four specialized interactive lead capture forms (Enquiry, Employer, Candidate, Employee) with automated email notifications, client workflows, and cloud hosting.",
      key_features: [
        "Engineered 4 dedicated form workflows: Enquiry, Employer, Candidate, and Employee to capture qualified inbound leads",
        "Integrated Brevo for automated client notifications and instantaneous lead routing",
        "Architected decoupled Django REST APIs communicating with responsive React JS frontend",
        "Configured and deployed production environments across Vercel (Frontend) and Render (Backend) with GoDaddy DNS"
      ],
      tech_stack: ["React JS", "Django", "Django REST Framework", "Brevo", "Vercel", "Render", "GoDaddy"],
      github_url: "https://github.com/Surendra3102",
      live_demo_url: "https://infynexglobal.com",
      image_url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
      category: "Full Stack",
      is_featured: true
    },
    {
      id: 2,
      title: "Smart Meal Application",
      slug: "smart-meal-application",
      subtitle: "Real-Time Meal Ordering & Order Tracking System with JWT Protection",
      description: "Designed and developed a responsive meal ordering web platform with live order status tracking, secure token-based user authentication, MySQL relational database modeling, and automated CI/CD deployment pipelines.",
      key_features: [
        "Responsive React frontend for intuitive meal browsing, customization, and checkout",
        "Built secure login/logout system utilizing JSON Web Tokens (JWT) and protected client route guards",
        "Tested transaction flow rigorously with over 50 mock order states to prevent race conditions",
        "Configured continuous integration and deployment (CI/CD) with GitHub Actions and Render"
      ],
      tech_stack: ["React", "Django", "MySQL", "JWT", "GitHub Actions", "Render"],
      github_url: "https://github.com/Surendra3102",
      live_demo_url: "https://github.com/Surendra3102",
      image_url: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
      category: "Full Stack",
      is_featured: true
    },
    {
      id: 3,
      title: "Resume Screening System",
      slug: "resume-screening-system",
      subtitle: "NLP-Powered Semantic Resume Matcher & Keyword Extraction Engine",
      description: "An intelligent recruitment machine learning tool that analyzes uploaded resumes against job descriptions, computes semantic compatibility scores, and extracts prioritized technical keywords using NLP techniques.",
      key_features: [
        "Built NLP vectorizer comparing resume embeddings against target job description benchmarks",
        "Leveraged ML models to extract, score, and rank technical domain keywords",
        "Constructed interactive Streamlit dashboard displaying visual match breakdowns and candidate skill gaps",
        "Designed end-to-end Python ML data processing pipeline"
      ],
      tech_stack: ["Python", "NLP", "Machine Learning", "Streamlit", "Scikit-Learn"],
      github_url: "https://github.com/Surendra3102",
      live_demo_url: "https://github.com/Surendra3102",
      image_url: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=1200&q=80",
      category: "AI/ML",
      is_featured: true
    },
    {
      id: 4,
      title: "Blog Management System",
      slug: "blog-management-system",
      subtitle: "Scalable Publishing Platform with REST API Architecture & CRUD Operations",
      description: "Developed a full-featured blogging and content publishing platform with role-based authentication, modular CRUD operations for posts/comments, and scalable REST API endpoints.",
      key_features: [
        "Comprehensive user authentication, session security, and author permissions",
        "Full CRUD post management with responsive layout and rich text support",
        "Engineered modular REST APIs using Django REST Framework for headless capability"
      ],
      tech_stack: ["Django", "Django REST Framework", "HTML/CSS", "JavaScript", "SQLite"],
      github_url: "https://github.com/Surendra3102",
      live_demo_url: "https://github.com/Surendra3102",
      image_url: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80",
      category: "Backend API",
      is_featured: true
    }
  ],
  experiences: [
    {
      id: 1,
      role: "Full Stack Developer (Freelance)",
      company: "Infynex Global",
      duration: "2023 - Present",
      location: "Remote / Hyderabad",
      description: "Revamped HR consultancy platform with clean modern UI/UX, built 4 lead generation forms (Enquiry, Employer, Candidate, Employee), automated Brevo email pipelines, and orchestrated production cloud deployments.",
      key_achievements: [
        "Built and deployed end-to-end full stack solution using React JS and Django REST Framework",
        "Automated email notifications and lead processing with Brevo CRM integration",
        "Deployed and managed production domains and SSL via Vercel, Render, and GoDaddy DNS"
      ],
      technologies: ["React JS", "Django", "Django REST Framework", "Brevo", "AWS", "Vercel", "Render"],
      is_freelance: true
    },
    {
      id: 2,
      role: "Full Stack & AI Engineer (Projects & Solutions)",
      company: "Independent Development",
      duration: "2022 - 2024",
      location: "Hyderabad, Telangana",
      description: "Architected and deployed data-driven web applications and AI tools including Smart Meal Application with real-time tracking, Resume Screening System with NLP embeddings, and scalable Django REST backends.",
      key_achievements: [
        "Engineered JWT-protected authenticated APIs with MySQL database backends",
        "Developed NLP model workflows with Streamlit visual dashboards",
        "Implemented automated CI/CD workflows using GitHub Actions"
      ],
      technologies: ["Python", "React", "Django", "MySQL", "NLP", "Machine Learning", "GitHub CI/CD"],
      is_freelance: false
    }
  ],
  education: [
    {
      id: 1,
      degree: "B.Tech in Computer Science and Engineering (AI)",
      institution: "Audisankara College of Engineering and Technology",
      duration: "Dec 2021 – May 2024",
      grade: "CGPA: 8.6 / 10.0",
      description: "Specialized in Artificial Intelligence, Machine Learning, Data Structures & Algorithms, Object-Oriented Software Design, Database Management Systems, and Web Application Architecture."
    }
  ],
  certifications: [
    {
      id: 1,
      title: "AI Certified Foundations Associate",
      issuer: "Oracle University",
      issue_date: "2024",
      credential_url: "https://oracle.com"
    },
    {
      id: 2,
      title: "Python Full Stack Development",
      issuer: "Naresh IT",
      issue_date: "2024",
      credential_url: "https://nareshit.com"
    },
    {
      id: 3,
      title: "Python Programming",
      issuer: "Great Learning",
      issue_date: "2023",
      credential_url: "https://mygreatlearning.com"
    },
    {
      id: 4,
      title: "TCS iON Young Professional Certificate",
      issuer: "TCS iON",
      issue_date: "2023",
      credential_url: "https://learning.tcsionhub.in"
    }
  ]
};

export const fetchPortfolioData = async () => {
  try {
    const response = await apiClient.get('/portfolio/');
    return response.data;
  } catch (error) {
    console.warn("Backend API unavailable or unreachable, using fallback dataset.", error);
    return fallbackPortfolioData;
  }
};

export const sendContactMessage = async (formData) => {
  try {
    const response = await apiClient.post('/contact/', formData);
    return { success: true, data: response.data };
  } catch (error) {
    console.error("Contact API error:", error);
    // Even if backend is offline in preview, return friendly simulated response
    if (!error.response) {
      return { 
        success: true, 
        isOfflineSimulated: true, 
        message: "Message queued successfully (Local Offline Simulation). Connect Django backend for persistent storage!" 
      };
    }
    return { 
      success: false, 
      error: error.response?.data || "Unable to transmit message. Please check input parameters." 
    };
  }
};
