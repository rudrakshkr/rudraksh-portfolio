import Image from "next/image";
import Link from "next/link";
import { SiCodewars, SiLeetcode } from "react-icons/si";
import { AudioLines, Braces, CodeXml, GraduationCap, Timer, Trophy } from "lucide-react";
import { projectURL } from "@/data/portfolio";

const experiences = [
  {
    name: "WCC Launchpad 30",
    note: "Certificate of participation in a 30-hour national hackathon",
    when: "Oct 2026",
    Icon: Timer,
  },
  {
    name: "AssemblyAI Voice Agent Hackathon",
    note: "Certificate of completion",
    when: "Oct 2026",
    Icon: AudioLines,
  },
  {
    name: "Navachar Code Fest",
    note: "Participation focused on data structures and algorithms",
    when: "2026",
    Icon: Braces,
  },
  { name: "National Level Online Coding Competition", note: "Participant", Icon: CodeXml },
  {
    name: "McKinsey.org Forward Program",
    note: "Professional development in problem-solving, communication and adaptability",
    Icon: GraduationCap,
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="section wrap" aria-labelledby="honors-title">
      <h2 id="honors-title">
        Achievements<span>.</span>
      </h2>
      <div className="wins">
        <Link href={projectURL("brandflight")} className="win codex">
          <div>
            <div className="place">
              <Trophy aria-hidden size={17} />
              1st place
            </div>
            <h3>Codex 48</h3>
            <p>
              I led the development of BrandFlight, which placed first out of 50 finalists from
              1,239 teams.
            </p>
            <span className="win-link">Explore BrandFlight</span>
          </div>
          <Image src="/cup.webp" width={680} height={673} alt="" />
        </Link>
        <div className="win utsav">
          <div>
            <div className="place">
              <Trophy aria-hidden size={17} />
              1st place
            </div>
            <h3>TECH Utsav</h3>
            <p>Inter-university technical debugging competition.</p>
          </div>
          <Image src="/medal.webp" width={580} height={563} alt="" />
        </div>
      </div>
      <div className="records">
        <div className="ranks">
          <h3>Problem solving</h3>
          <div className="rank">
            <SiLeetcode aria-hidden />
            <div>
              <strong>100+</strong>
              <span>LeetCode problems solved</span>
            </div>
          </div>
          <div className="rank">
            <SiCodewars aria-hidden />
            <div>
              <strong>6 kyu</strong>
              <span>Codewars rank</span>
            </div>
          </div>
        </div>
        <div className="events">
          <h3>Hackathons & professional development</h3>
          <ul>
            {experiences.map(({ Icon, name, note, when }) => (
              <li key={name}>
                <Icon aria-hidden size={22} strokeWidth={1.8} />
                <div>
                  <h4>{name}</h4>
                  <p>{note}</p>
                </div>
                {when && <span>{when}</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
