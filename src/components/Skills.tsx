import SkillFilter from "./SkillFilter";
import { Tech, type Technology, technologies } from "./Tech";

const groups: Record<string, Technology[]> = {
  "Core stack": [
    "React",
    "TypeScript",
    "JavaScript",
    "Next.js",
    "Node.js",
    "Express",
    "PostgreSQL",
    "Prisma",
    "Socket.IO",
    "Tailwind CSS",
    "Gemini API",
    "Git",
  ],
  Languages: ["JavaScript", "TypeScript", "Python", "SQL", "HTML5", "CSS3"],
  Frontend: ["React", "Next.js", "Vite", "React Router", "Tailwind CSS", "Framer Motion"],
  Backend: [
    "Node.js",
    "Express",
    "REST APIs",
    "Socket.IO",
    "WebSockets",
    "JWT",
    "RBAC",
    "Email OTP",
    "Razorpay",
    "Brevo",
    "Cloudinary",
    "Sharp",
  ],
  "Data & AI": [
    "PostgreSQL",
    "Prisma",
    "Neon",
    "SQL",
    "Gemini API",
    "LLM integration",
    "Prompt engineering",
    "Multimodal AI",
  ],
  Tools: [
    "Git",
    "GitHub",
    "Linux",
    "VS Code",
    "Postman",
    "Jest",
    "npm",
    "pnpm",
    "Vercel",
    "Render",
    "Railway",
  ],
  All: technologies,
};

export default function Skills() {
  // Render the SVGs on the server so the client only needs the filter controls.
  const icons = Object.fromEntries(
    technologies.map((name) => [name, <Tech key={name} name={name} />])
  );
  return <SkillFilter groups={groups} icons={icons} />;
}
