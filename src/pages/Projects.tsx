import { projects } from "../data/projects";
import ProjectCard from "../component/projectCard/ProjectCard";
import Reveal from "../component/reveal/Reveal";

export default function Projects() {
  return (
    <main className="min-h-screen bg-gray-50 text-black py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-10">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#2f6fb8]">Work</p>
          <h1 className="text-4xl font-bold mt-1">My Projects</h1>
          <p className="mt-3 text-gray-700 max-w-2xl mx-auto">
            Things I've built and run myself, from the data model and security to deployment.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.id} delayMs={i * 80} className="h-full">
              <ProjectCard p={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
}
