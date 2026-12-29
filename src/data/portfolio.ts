import type { Technology } from "@/components/Tech";

export const contact = {
  email: "rudrakshkumar2908@gmail.com",
  github: "https://github.com/rudrakshkr",
  linkedin: "https://www.linkedin.com/in/rudraksh-kumar2908/",
  resume: "/rudraksh-resume.pdf",
};

export type Screen = {
  file: string;
  title: string;
  alt: string;
  video?: string;
};

export type Project = {
  name: string;
  slug: string;
  category: string;
  summary: string;
  introduction: string;
  demo: string;
  source: string;
  award?: string;
  stack: Technology[];
  screens: Screen[];
  story: string;
  details: [string, string][];
};

export const projects: Project[] = [
  {
    name: "BrandFlight",
    slug: "brandflight",
    category: "Content auditing",
    summary:
      "A pre-publication review tool that checks campaign copy and artwork against brand rules.",
    introduction:
      "I built BrandFlight to catch unsupported claims, off-brand language and hard-to-read artwork while a campaign is still a draft.",
    demo: "https://brand-flight.vercel.app",
    source: "https://github.com/rudrakshkr/BrandFlight",
    award: "1st place at Codex 48 · Oct–Nov 2026",
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Gemini API",
      "Express",
      "Prisma",
      "Sharp",
      "Cloudinary",
      "JWT",
      "RBAC",
    ],
    screens: [
      {
        file: "studio",
        title: "Campaign studio",
        alt: "A creator drafts a Kullu Valley Shawl campaign alongside the audit checklist.",
      },
      {
        file: "report",
        title: "Audit findings",
        alt: "The audit report flags unsupported claims and suggests changes next to the original copy.",
      },
      {
        file: "overview",
        title: "Manager overview",
        alt: "Workspace overview with submission counts, approval status and the campaign register.",
      },
      {
        file: "rulebook",
        title: "Brand rulebook",
        alt: "A manager configures brand colors, voice and identity in the rulebook.",
      },
      {
        file: "mobile",
        title: "Mobile studio",
        alt: "The campaign editor, reference and audit panels stacked on a phone.",
      },
      {
        file: "studio",
        title: "Product walkthrough",
        video: "tour.mp4",
        alt: "A silent 28-second tour of campaign creation, auditing and the manager’s rulebook.",
      },
    ],
    story: "Can a reviewer tell why a claim was flagged?",
    details: [
      [
        "Check the claim",
        "A shawl ad can say “100% cashmere” even when the catalog says otherwise. I check terms and numbers against approved facts, mask detected personal details and send the remaining text to Gemini for a tone and claims review.",
      ],
      [
        "Read the artwork",
        "Gemini locates text in an image and Sharp samples the pixels around it. I compare colors with the brand palette, check WCAG 2.1 contrast and flag missing alt text. If a region is too complex to measure reliably, a reviewer checks it.",
      ],
      [
        "Keep the evidence",
        "Each issue includes the rule, evidence, severity and a suggested fix. Creators can request an exception, and the reviewer records a decision. A Release Passport lets the team verify which version received approval.",
      ],
    ],
  },
  {
    name: "Nexus Messaging App",
    slug: "nexus",
    category: "Real-time messaging",
    summary:
      "Group chats with live presence, read receipts and an AI copilot that picks out tasks.",
    introduction:
      "I built Nexus so people can chat, share files and catch up on what they missed without scrolling through an entire group conversation.",
    demo: "https://nexus-messaging-app.vercel.app",
    source: "https://github.com/rudrakshkr/nexus-messaging-app",
    stack: [
      "React",
      "Node.js",
      "Socket.IO",
      "PostgreSQL",
      "Gemini API",
      "Express",
      "Prisma",
      "JWT",
      "Cloudinary",
    ],
    screens: [
      {
        file: "main",
        title: "Group conversation",
        alt: "The conversation list and active group thread with replies, image attachments and message receipts.",
      },
      {
        file: "ai-function",
        title: "Nexus Copilot",
        alt: "Copilot shows a chat summary, action items and links beside the conversation. The composer shows rewrite options.",
      },
      {
        file: "add-members",
        title: "Adding group members",
        alt: "A group admin searches the member directory and selects a new participant.",
      },
      {
        file: "sign-up",
        title: "Account creation",
        alt: "The sign-up form displays inline field validation.",
      },
      {
        file: "main",
        title: "Product walkthrough",
        video: "tour.mp4",
        alt: "A silent 23-second tour of group chats, adding members, Copilot summaries, tasks, shared links and message rewrites.",
      },
    ],
    story: "How do you keep a busy chat responsive?",
    details: [
      [
        "Show a message immediately",
        "I use optimistic updates to show outgoing messages as soon as the sender presses send. Socket.IO carries new messages, typing events and presence updates. Delivery and read receipts tell the sender what happened next.",
      ],
      [
        "Load history in batches",
        "Cursor-based pagination fetches older messages as someone scrolls back. People can reply, edit, delete and upload media through Cloudinary. JWT authentication identifies each user, and group roles determine who can manage members.",
      ],
      [
        "Make it easy to catch up",
        "I integrated Gemini to summarize conversation history and extract action items. The copilot sits beside the thread so people can check the source messages and rewrite a reply without leaving the conversation.",
      ],
    ],
  },
  {
    name: "PahariKnits",
    slug: "pahariknits",
    category: "E-commerce",
    summary: "A Himalayan knitwear store with verified payments, inventory tracking and returns.",
    introduction:
      "I built the shopping experience and the tools behind it, from browsing a Kullu shawl to verifying its payment and managing the order.",
    demo: "https://pahariknits.in",
    source: "https://github.com/rudrakshkr/pahari-knits",
    stack: ["React", "Node.js", "PostgreSQL", "Razorpay", "Prisma", "Express", "JWT"],
    screens: [
      {
        file: "main",
        title: "Storefront",
        alt: "The PahariKnits storefront introduces the Himalayan apparel collection.",
      },
      {
        file: "product-detail",
        title: "Product details",
        alt: "The Kullu Valley Shawl page includes product photography, details, availability and a quantity selector.",
      },
      {
        file: "admin-main",
        title: "Inventory dashboard",
        alt: "The store dashboard separates active items from archived and out-of-stock products.",
      },
      {
        file: "admin-add-product",
        title: "Catalog editor",
        alt: "The admin product form has fields for pricing, categories, descriptions and stock.",
      },
      {
        file: "main",
        title: "Product walkthrough",
        video: "tour.mp4",
        alt: "A silent 24-second tour of the shop, shawl details, stock levels and the admin catalog editor.",
      },
    ],
    story: "What happens after a shopper taps pay?",
    details: [
      [
        "Verify the payment",
        "Shoppers sign in with an email one-time code and check out through Razorpay. The server verifies the payment and ties it to an order, so the store can trace a purchase back to its payment record.",
      ],
      [
        "Keep stock consistent",
        "A shopper may already have some of an item in their cart. I account for those quantities when checking availability and update inventory as orders are placed to reduce overselling.",
      ],
      [
        "Manage the order lifecycle",
        "I separated JWT-protected catalog and order operations from the storefront. The store team can manage products and track orders, returns and refund status from the admin area.",
      ],
    ],
  },
];

export const projectURL = (slug: string) => "/projects/" + slug + "/";
export const screenURL = (slug: string, file: string) => "/screens/" + slug + "/" + file + ".webp";
