export interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  image: string;
  github: string;
  live: string;
  category: string;
  metrics: { label: string; value: string };
}

export interface Skill {
  name: string;
  category: "Language" | "Web Technology" | "Tools & Design";
  level: number; // 0 - 100 for visual bars
  description: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: Date;
}
