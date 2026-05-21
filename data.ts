import { Project, Skill } from "./types";

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Student Attendance Management System",
    description: "A secure and highly intuitive educational operations dashboard boasting robust biometric simulation, credentials-based login, live class registry synchronization, and interactive analytical statistics tracking.",
    tech: ["React", "Custom Router", "Express", "Node.js", "MongoDB", "Tailwind CSS"],
    image: "/src/assets/images/student_attendance_thumb_1779380151329.png",
    github: "https://github.com/ffdhanush806-stack?tab=repositories",
    live: "https://agent-697dca822f57c948e--majestic-truffle-02649e.netlify.app/#/login",
    category: "Full Stack Utility",
    metrics: { label: "Database Sync", value: "Realtime" }
  },
  {
    id: 2,
    title: "TruthShield: Fake News & Phishing Detector",
    description: "An advanced cybersecurity shield and system node that classifies text sincerity, detects fake news articles, and cross-references URL profiles instantly to catch malicious phishing elements.",
    tech: ["React", "HCI Engineering", "Machine Learning Core", "Node.js", "Express", "Tailwind CSS"],
    image: "/src/assets/images/truthshield_thumb_1779380128693.png",
    github: "https://github.com/ffdhanush806-stack?tab=repositories",
    live: "https://truth-shield-1022080468170.asia-southeast1.run.app/",
    category: "Cybersecurity & ML",
    metrics: { label: "Scan Precision", value: "98.7%" }
  }
];

export const SKILLS: Skill[] = [
  // Languages
  { name: "JavaScript", category: "Language", level: 92, description: "ES6+, Async pipelines, event loop engineering, and architectural modular closures." },
  { name: "Java", category: "Language", level: 80, description: "Object-oriented program core, clean data modeling, and robust type structures." },
  
  // Web Technology
  { name: "React", category: "Web Technology", level: 90, description: "Modern React (v18 & v19) state machines, clean context models, and responsive node structures." },
  { name: "Node.js", category: "Web Technology", level: 88, description: "Express routers, secure server-side API proxy, filesystem architectures, and event loops." },
  { name: "HTML", category: "Web Technology", level: 95, description: "Semantics, structural markup blocks, search configuration, and secure layouts." },
  { name: "CSS", category: "Web Technology", level: 92, description: "Tailwind modules, modern grid mechanics, fluid layout logic, and hardware-accelerated animations." },
  { name: "MongoDB", category: "Web Technology", level: 82, description: "Document grouping schema design, transaction security, index modeling, and secure aggregation." },

  // Tools & Design
  { name: "Git & GitHub", category: "Tools & Design", level: 90, description: "Secure branch synchronization, multi-user pull requests, conflict resolution, and trunk deployment pipelines." },
  { name: "AI Tools", category: "Tools & Design", level: 94, description: "Advanced prompt architecture, context engineering, integration with Google Gemini, and cognitive API interfaces." },
  { name: "UI/UX Design", category: "Tools & Design", level: 88, description: "Glassmorphism layouts, responsive density structures, color space pairings, and fluid kinetic transitions." }
];
