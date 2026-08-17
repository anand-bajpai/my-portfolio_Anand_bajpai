export const profile = {
  name: "Anand Bajpai",
  role: "Full Stack Software Engineer",
  roleSub: "(MERN Stack)",
  location: "Noida, Uttar Pradesh, India",
  email: "bajpaianand1013871@gmail.com",
  phone: "+91-7897478339",
  github: "https://github.com/anand-bajpai",
  linkedin: "https://www.linkedin.com/in/anand-bajpai-48a314298",
  summary:
    "Full Stack Developer with two internships and three independently shipped MERN applications — from database design through production deployment. Comfortable owning a feature end to end: React interfaces, secure Express/Node APIs with JWT authentication, and MongoDB data models.",
  summary2:
    "Currently working at NCA IT Solution as a Full Stack Developer Intern, building reusable components for live client projects and designing role-based REST APIs. Hands-on with Vercel/Render deployment, on-page SEO, and load-speed optimization.",
  summary3: "Looking for a Software Engineer role building scalable, production-grade web applications.",
};

export const stats = [
  { num: "2", label: "INTERNSHIPS" },
  { num: "10", label: "SHIPPED PROJECTS" },
  { num: "9.02", label: "FINAL SEM SGPA" },
  { num: "10+", label: "COMPONENTS BUILT" },
];

export const skillGroups = [
  {
    title: "Frontend",
    tags: ["React.js", "Responsive Design", "REST Integration", "HTML5 / CSS3"],
  },
  {
    title: "Backend",
    tags: ["Node.js", "Express.js", "JWT Auth", "RBAC"],
  },
  {
    title: "Database",
    tags: ["MongoDB", "Schema Design", "CRUD"],
  },
  {
    title: "Languages",
    tags: ["JavaScript ES6+", "Python (basic)"],
  },
  {
    title: "Tools & Platforms",
    tags: ["Git / GitHub", "VS Code", "Postman", "Vercel", "Render"],
  },
  {
    title: "AI-Assisted Dev",
    tags: ["ChatGPT", "Claude", "Cursor"],
  },
];

export const experience = [
  {
    title: "Full Stack Developer Intern",
    org: "NCA IT Solution, Noida, India",
    date: "JUN 2026 — PRESENT",
    points: [
      "Built 10+ reusable React.js components for live client projects, cutting delivery time on new frontend features.",
      "Designed secure REST APIs in Express.js/Node.js with JWT authentication and role-based access control.",
      "Modeled MongoDB schemas supporting core CRUD operations for production client applications.",
      "Worked directly with senior developers and designers during requirement gathering, sprint planning, and feature implementation.",
      "Managed deployment and environment configuration for full-stack releases (Vercel/Render), plus on-page SEO and load-speed optimization.",
    ],
  },
  {
    title: "Full Stack Developer Trainee",
    org: "Analyze Infotech, Lucknow, India",
    date: "JUN 2025 — AUG 2025",
    points: [
      "Delivered full-stack MERN applications end to end, connecting React frontends to Express/Node REST APIs and MongoDB.",
      "Designed responsive interfaces and improved application load performance through code-level optimizations.",
      "Completed all assigned modules ahead of sprint deadlines within an Agile team, partnering with mentors on code reviews and debugging.",
    ],
  },
];

export type Project = {
  title: string;
  description: string;
  stack: string[];
  github?: string;
  live?: string;
};

// Pulled live from https://github.com/anand-bajpai?tab=repositories via the
// GitHub API. The first three match the resume's named projects and use the
// resume's fuller descriptions; the rest are additional shipped repos.
export const projects: Project[] = [
  {
    title: "Student Management System",
    description:
      "School/student management platform with JWT-based login and role-based dashboards. Complete CRUD workflows for student records via RESTful APIs, backed by MongoDB.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    github: "https://github.com/anand-bajpai/Student_-school_management-",
  },
  {
    title: "Lost & Found Management System",
    description:
      "Platform to track lost and found items with secure JWT authentication. Search/filter by category and status, plus real-time item status updates (reported, matched, resolved) on a mobile-friendly UI.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    github: "https://github.com/anand-bajpai/Lost_and_found_mern_project",
  },
  {
    title: "NCA IT Solution — Corporate Website",
    description:
      "Production website with a course management module and admin panel. SEO optimization and contact-form lead capture, with performance tuning for faster page loads.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/anand-bajpai/NCA-IT-ERP",
    live: "https://nca-it-erp.vercel.app",
  },
  {
    title: "Super Deal Bazar",
    description:
      "Commission-based multi-vendor e-commerce platform with an escrow payment flow — vendors list products, buyers checkout, and funds are held until order completion.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/anand-bajpai/super-deal-bazar",
  },
  {
    title: "Order Karo — Food Delivery App",
    description:
      "MERN-stack food ordering and delivery platform covering restaurant listings, cart/checkout flow, and order tracking end to end.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/anand-bajpai/order_Karo_food_delivery_app",
  },
  {
    title: "MERN School Management System — AI Integration",
    description:
      "A follow-up school management build on the MERN stack with AI-assisted features layered onto the core student/records workflows.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/anand-bajpai/MERN--School-Management-System-AI-Integration",
  },
  {
    title: "Bharat Live 24",
    description:
      "A hyperlocal news website delivering fast, reliable local news for Sitapur and surrounding districts.",
    stack: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/anand-bajpai/bharat-live-24",
  },
  {
    title: "Globle — Mobile Selling Website",
    description: "An e-commerce storefront built for browsing and purchasing mobile phones online.",
    stack: ["JavaScript", "HTML", "CSS"],
    github: "https://github.com/anand-bajpai/Globle_Mobile_Selling_website",
  },
  {
    title: "F&O Trading Profit/Loss Calculator",
    description:
      "An options profit calculator that auto-computes turnover, taxes, and brokerage by lot size, surfacing net profit after all charges — accurate and trader-friendly.",
    stack: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/anand-bajpai/F-O-Trading-Profit-Loss-calculator-",
  },
  {
    title: "Student Dropout Prediction",
    description: "A data science project predicting student dropout risk from academic and demographic features.",
    stack: ["Python"],
    github: "https://github.com/anand-bajpai/Student-Dropout-Prediction",
  },
  {
    title: "Admin ERP",
    description:
      "An admin dashboard/ERP panel for managing core business operations — records, users, and workflows — through a centralized interface. (Description inferred from repo name — edit in portfolioData.ts if this needs correcting.)",
    stack: ["JavaScript"],
    github: "https://github.com/anand-bajpai/Admin-ERP",
  },
  {
    title: "Issue Tracker",
    description:
      "A bug/task tracking app for logging issues, assigning ownership, and following progress from open to resolved. (Description inferred from repo name — edit in portfolioData.ts if this needs correcting.)",
    stack: ["MERN Stack"],
    github: "https://github.com/anand-bajpai/issue-tracker",
  },
];

export const education = {
  degree: "Bachelor of Technology — CSE",
  school: "Institute of Engineering and Technology, Sitapur",
  date: "2022 — 2026",
  grades: [
    { label: "CGPA", value: "7.0/10" },
    { label: "Final Sem SGPA", value: "9.02" },
    { label: "Class XII", value: "70.5%" },
    { label: "Class X", value: "71.33%" },
  ],
};

export const certifications = [
  "Cisco — Introduction to Data Science",
  "Cisco — JavaScript Essentials 2",
  "Cisco — Python Essentials 2",
  "Oracle Certified Foundations Associate",
  "ChatGPT for Everyone (GUVI/HCL)",
];
