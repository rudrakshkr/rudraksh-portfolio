import type { IconType } from "react-icons";
import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiNextdotjs,
  SiPrisma,
  SiSocketdotio,
  SiPython,
  SiTailwindcss,
  SiGit,
  SiGithub,
  SiHtml5,
  SiCss,
  SiVite,
  SiReactrouter,
  SiFramer,
  SiNeon,
  SiRazorpay,
  SiSharp,
  SiGooglegemini,
  SiCloudinary,
  SiBrevo,
  SiJsonwebtokens,
  SiJest,
  SiPostman,
  SiLinux,
  SiNpm,
  SiPnpm,
  SiVercel,
  SiRender,
  SiRailway,
} from "react-icons/si";
import {
  FiCpu,
  FiDatabase,
  FiLayers,
  FiMail,
  FiMessageSquare,
  FiServer,
  FiShield,
} from "react-icons/fi";
import { VscVscode } from "react-icons/vsc";
import { TbPlugConnected } from "react-icons/tb";

const marks = {
  JavaScript: [SiJavascript, "#f7df1e"],
  TypeScript: [SiTypescript, "#3178c6"],
  Python: [SiPython, "#3673a5"],
  SQL: [FiDatabase, "#2460c5"],
  HTML5: [SiHtml5, "#e65426"],
  CSS3: [SiCss, "#663399"],
  React: [SiReact, "#05abd6"],
  "Next.js": [SiNextdotjs, "#0c0c0c"],
  Vite: [SiVite, "#8162fc"],
  "React Router": [SiReactrouter, "#e53e4a"],
  "Tailwind CSS": [SiTailwindcss, "#00abc5"],
  "Framer Motion": [SiFramer, "#141524"],
  "Node.js": [SiNodedotjs, "#42934b"],
  Express: [SiExpress, "#101114"],
  "REST APIs": [FiServer, "#2776ce"],
  "Socket.IO": [SiSocketdotio, "#15151b"],
  WebSockets: [TbPlugConnected, "#5e40c3"],
  PostgreSQL: [SiPostgresql, "#336791"],
  Prisma: [SiPrisma, "#152843"],
  Neon: [SiNeon, "#00b883"],
  Razorpay: [SiRazorpay, "#1f45ba"],
  Cloudinary: [SiCloudinary, "#3359db"],
  Sharp: [SiSharp, "#70a54a"],
  "Gemini API": [SiGooglegemini, "#577bff"],
  Brevo: [SiBrevo, "#08814c"],
  JWT: [SiJsonwebtokens, "#551aba"],
  RBAC: [FiShield, "#128358"],
  "Email OTP": [FiMail, "#2852bf"],
  Postman: [SiPostman, "#ff6c37"],
  Jest: [SiJest, "#99425b"],
  Linux: [SiLinux, "#13161a"],
  Git: [SiGit, "#f05032"],
  GitHub: [SiGithub, "#13161a"],
  "VS Code": [VscVscode, "#137bce"],
  npm: [SiNpm, "#cb3837"],
  pnpm: [SiPnpm, "#e6a029"],
  Vercel: [SiVercel, "#000000"],
  Render: [SiRender, "#171724"],
  Railway: [SiRailway, "#191523"],
  "LLM integration": [FiCpu, "#00756a"],
  "Prompt engineering": [FiMessageSquare, "#2456ca"],
  "Multimodal AI": [FiLayers, "#8842dd"],
} satisfies Record<string, [IconType, string]>;

export type Technology = keyof typeof marks;
export const technologies = Object.keys(marks) as Technology[];

const titles: Partial<Record<Technology, string>> = {
  JavaScript: "JavaScript (ES6+)",
  Express: "Express.js",
  Prisma: "Prisma ORM",
  RBAC: "Role-based access control",
  "Email OTP": "Email OTP authentication",
  "Gemini API": "Google Gemini API",
  JWT: "JSON Web Tokens",
  Razorpay: "Razorpay API",
};

export function Tech({ name, iconOnly = false }: { name: Technology; iconOnly?: boolean }) {
  const [Icon, color] = marks[name];
  return (
    <span className="tech" title={titles[name] || name} data-tech={name}>
      <Icon color={color} aria-hidden />
      <span className={iconOnly ? "visually-hidden" : undefined}>{name}</span>
    </span>
  );
}
