"use client";

import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function ProjectsSection() {
  return (
    <section id="projects" className="px-6 py-24 max-w-6xl mx-auto">
      <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
        Projects
      </h2>
      <p className="text-center text-neutral-400 mb-16 max-w-lg mx-auto">
        Case studies from production apps I&apos;ve built. Screenshots and
        architecture &mdash; no client source code.
      </p>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
