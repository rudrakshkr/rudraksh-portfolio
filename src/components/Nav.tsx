"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { contact } from "@/data/portfolio";

const sections = ["Home", "Projects", "Skills", "Achievements", "Contact"];

export function Logo() {
  return (
    <a className="logo" href="#home" aria-label="Rudraksh Kumar, home">
      RK<span>.</span>
    </a>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const targets = sections.map((name) => document.getElementById(name.toLowerCase()));
    function updateSection() {
      const atEnd =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3;
      const index = targets.reduce(
        (last, target, i) =>
          target && target.getBoundingClientRect().top <= window.innerHeight * 0.32 ? i : last,
        0,
      );
      setActive(atEnd ? "Contact" : sections[index]);
    }
    updateSection();
    window.addEventListener("scroll", updateSection, { passive: true });
    window.addEventListener("resize", updateSection);
    return () => {
      window.removeEventListener("scroll", updateSection);
      window.removeEventListener("resize", updateSection);
    };
  }, []);

  return (
    <header
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div
        className="wrap nav-row"
        onClick={(event) => {
          if ((event.target as Element).closest("a")) setOpen(false);
        }}
      >
        <Logo />
        <a className="resume" href={contact.resume} download>
          <Download size={17} aria-hidden /> Resume
        </a>
        <button
          className="menu-toggle"
          ref={toggle}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" aria-label="Main" className={open ? "is-open" : ""}>
          {sections.map((name) => (
            <a
              key={name}
              aria-current={name === active ? "location" : undefined}
              href={"#" + name.toLowerCase()}
            >
              {name}
            </a>
          ))}
        </nav>
      </div>
      {open && <div aria-hidden className="scrim" onClick={() => setOpen(false)} />}
    </header>
  );
}
