"use client";

import { useState, type ReactNode } from "react";

type Props = {
  groups: Record<string, string[]>;
  icons: Record<string, ReactNode>;
};

export default function SkillFilter({ groups, icons }: Props) {
  const [group, setGroup] = useState("Core stack");
  return (
    <section id="skills" className="wrap section" aria-labelledby="skills-title">
      <div className="skill-head">
        <h2 id="skills-title">
          Skills<span>.</span>
        </h2>
        <div className="filters" role="group" aria-label="Filter skills">
          {Object.keys(groups).map((label) => (
            <button
              type="button"
              key={label}
              aria-pressed={group === label}
              aria-controls="tech-list"
              onClick={() => setGroup(label)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div role="status" className="visually-hidden">
        {group}, {groups[group].length} skills
      </div>
      <ul id="tech-list" key={group} className="tech-list">
        {groups[group].map((name, i) => (
          <li key={name} style={{ animationDelay: Math.min(i, 11) * 22 + "ms" }}>
            {icons[name]}
          </li>
        ))}
      </ul>
    </section>
  );
}
