import Image from "next/image";
import Link from "next/link";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import Achievements from "@/components/Achievements";
import Skills from "@/components/Skills";
import Nav, { Logo } from "@/components/Nav";
import Projects from "@/components/Projects";
import CopyEmail from "@/components/CopyEmail";
import { contact, projectURL } from "@/data/portfolio";

function Socials() {
  return (
    <div className="socials">
      <a href={contact.github} aria-label="GitHub" target="_blank" rel="noopener noreferrer">
        <FiGithub />
      </a>
      <a href={contact.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
        <FiLinkedin />
      </a>
      <a href={"mailto:" + contact.email} aria-label="Email Rudraksh">
        <FiMail />
      </a>
    </div>
  );
}

function Hero() {
  return (
    <section className="wrap hero" id="home" aria-labelledby="name">
      <div className="intro">
        <div className="eyebrow">Full-Stack Software Engineer</div>
        <h1 id="name">
          Rudraksh
          <br />
          Kumar<span>.</span>
        </h1>
        <p>
          I build web applications end to end, from intuitive interfaces to the APIs and databases
          behind them. My work spans real-time messaging, e-commerce and AI-powered tools, including{" "}
          <Link href={projectURL("brandflight")}>BrandFlight</Link>, which won first place at Codex 48.
        </p>
        <p className="intro-focus">
          Currently, I’m diving deeper into{" "}
          <strong>
            system design
            <svg aria-hidden="true" viewBox="0 0 140 10" preserveAspectRatio="none">
              <path d="M2 8 Q54 -1 138 5" pathLength="140" />
            </svg>
          </strong>
          , exploring how architectural decisions shape the performance, reliability and scalability
          of applications.
        </p>
        <div className="actions">
          <a className="primary" href="#projects">
            View projects
          </a>
          <Socials />
        </div>
      </div>
      <figure>
        <Image
          src="/desk.webp"
          width={1402}
          height={1122}
          alt="Illustration of a developer working against a Himalayan backdrop"
          preload
        />
        <figcaption>
          Himachal Pradesh, India
          <svg aria-hidden="true" viewBox="0 0 90 44" fill="none">
            <path
              d="M3 3Q23 39 85 25m-14-6 15 6-12 11"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </figcaption>
        <svg className="steam" viewBox="0 0 45 45" fill="none" aria-hidden="true">
          <path d="M17 41C4 28 27 20 15 4" />
          <path d="M29 39C18 28 36 23 29 13" />
        </svg>
      </figure>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="wrap section" aria-labelledby="contact-title">
      <h2 id="contact-title">
        Get in touch<span>.</span>
      </h2>
      <p>I’m open to software engineering internships and project collaborations.</p>
      <div className="address">
        <a id="email" href={"mailto:" + contact.email}>
          {contact.email}
        </a>
        <CopyEmail />
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#projects">
        Skip to projects
      </a>
      <Nav />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Achievements />
        <Contact />
      </main>
      <footer className="wrap">
        <Logo />
        <span>© {new Date().getFullYear()} Rudraksh Kumar</span>
        <Socials />
      </footer>
    </>
  );
}
