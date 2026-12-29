import Image from "next/image";
import Link from "next/link";
import { Globe } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import { projects, projectURL, screenURL, type Project } from "@/data/portfolio";
import { Tech } from "./Tech";

export function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="project-links">
      <a
        href={project.demo}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={project.name + " live site"}
      >
        <Globe size={17} aria-hidden />
        Live site
      </a>
      <a
        href={project.source}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={project.name + " source on GitHub"}
      >
        <FiGithub size={17} aria-hidden />
        GitHub
      </a>
    </div>
  );
}

export default function Projects() {
  return (
    <section className="wrap section" id="projects" aria-labelledby="work-title">
      <h2 id="work-title">
        Selected projects<span>.</span>
      </h2>
      <div className="projects">
        {projects.map((project) => (
          <article className={"project-card " + project.slug} key={project.slug}>
            <Link
              className="project-open"
              href={projectURL(project.slug)}
              aria-label={"Explore " + project.name}
            >
              <div className="cover">
                <Image
                  className="drawing"
                  src={"/" + project.slug + ".webp"}
                  width={1024}
                  height={506}
                  alt=""
                />
                <Image
                  className="app-preview"
                  src={screenURL(project.slug, project.screens[0].file)}
                  width={600}
                  height={360}
                  alt=""
                />
              </div>
              <div className="card-info">
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
                <div className="card-stack">
                  {project.stack.slice(0, 5).map((name) => (
                    <Tech name={name} key={name} iconOnly />
                  ))}
                </div>
              </div>
              <span className="case-label">View case study</span>
            </Link>
            <ProjectLinks project={project} />
          </article>
        ))}
      </div>
    </section>
  );
}
