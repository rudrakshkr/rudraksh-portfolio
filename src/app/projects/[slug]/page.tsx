import { notFound } from "next/navigation";
import { LayoutGrid, Trophy } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { projects, projectURL } from "@/data/portfolio";
import { ProjectLinks } from "@/components/Projects";
import { Tech } from "@/components/Tech";
import Gallery from "@/components/Gallery";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  return { title: project.name + " | Rudraksh Kumar", description: project.introduction };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  return (
    <>
      <header className="study-header">
        <div className="wrap">
          <Link className="logo" href="/" aria-label="Rudraksh Kumar, home">
            RK<span>.</span>
          </Link>
          <Link href="/#projects" className="all-projects">
            <LayoutGrid size={17} aria-hidden />
            All projects
          </Link>
        </div>
      </header>
      <main className={"wrap study " + slug}>
        <section className="study-hero" aria-labelledby="project-name">
          <div className="study-intro">
            <div className="eyebrow">{project.category}</div>
            <h1 id="project-name">
              {project.name}
              <span>.</span>
            </h1>
            {project.award && (
              <div className="winner">
                <Trophy size={17} aria-hidden />
                {project.award}
              </div>
            )}
            <p>{project.introduction}</p>
            <ProjectLinks project={project} />
          </div>
          <Gallery slug={slug} screens={project.screens} />
          <div className="stack">
            <h2>Tech stack</h2>
            <ul>
              {project.stack.map((name) => (
                <li key={name}>
                  <Tech name={name} />
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="section story" aria-labelledby="story-title">
          <div>
            <div className="eyebrow">Engineering notes</div>
            <h2 id="story-title">{project.story}</h2>
            <Image src={"/" + slug + ".webp"} alt="" width={1024} height={506} />
          </div>
          <div className="decisions">
            {project.details.map(([title, text]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>
        <div className="up-next">
          <Link href="/#projects" className="all-projects">
            <LayoutGrid size={17} aria-hidden />
            All projects
          </Link>
          <Link className="next-project" href={projectURL(next.slug)}>
            <div>
              <span>Next project</span>
              <strong>{next.name}</strong>
            </div>
            <Image src={"/" + next.slug + ".webp"} alt="" width={1024} height={506} />
          </Link>
        </div>
      </main>
    </>
  );
}
