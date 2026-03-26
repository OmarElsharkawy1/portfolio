"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Project } from "@/data/projects";

function FadeIn({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay }}
    >
      {children}
    </motion.div>
  );
}

export default function ProjectDetail({ project }: { project: Project }) {
  return (
    <main className="min-h-screen">
      {/* Header */}
      <div className="relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-purple-600/15 to-transparent rounded-full blur-3xl" />

        <div className="relative max-w-4xl mx-auto px-6 pt-12 pb-16">
          <Link
            href="/"
            className="inline-flex items-center text-sm text-neutral-400 hover:text-white transition-colors mb-8"
          >
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to projects
          </Link>

          <FadeIn>
            <p className="text-sm uppercase tracking-widest text-purple-400 mb-3">
              {project.role} &middot; {project.platform}
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              {project.title}
            </h1>
            <p className="text-lg text-neutral-400 max-w-2xl">
              {project.subtitle}
            </p>
          </FadeIn>

          {/* Tech badges */}
          <FadeIn delay={0.1}>
            <div className="flex flex-wrap gap-2 mt-6">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-3 py-1.5 rounded-full border border-neutral-700 text-neutral-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 space-y-20 pb-24">
        {/* Problem */}
        <FadeIn>
          <section>
            <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
              The Problem
            </h2>
            <p className="text-neutral-300 leading-relaxed">
              {project.problem}
            </p>
          </section>
        </FadeIn>

        {/* Solution */}
        <FadeIn>
          <section>
            <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              The Solution
            </h2>
            <p className="text-neutral-300 leading-relaxed">
              {project.solution}
            </p>
          </section>
        </FadeIn>

        {/* Screenshots Gallery */}
        <FadeIn>
          <section>
            <h2 className="text-2xl font-bold mb-8">App Screenshots</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {project.images.map((img, i) => (
                <motion.div
                  key={img.src}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="group"
                >
                  <div className="relative aspect-[9/19] rounded-xl overflow-hidden border border-neutral-800 group-hover:border-purple-500/40 transition-colors">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <p className="text-xs text-neutral-500 mt-2 text-center">
                    {img.caption}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>
        </FadeIn>

        {/* Highlights */}
        <FadeIn>
          <section>
            <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Technical Highlights
            </h2>
            <ul className="space-y-3">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-neutral-300">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-purple-500 flex-shrink-0" />
                  {h}
                </li>
              ))}
            </ul>
          </section>
        </FadeIn>

        {/* Metrics */}
        <FadeIn>
          <section>
            <h2 className="text-2xl font-bold mb-6">Metrics</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-5 text-center"
                >
                  <p className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                    {m.value}
                  </p>
                  <p className="text-xs text-neutral-500 mt-1">{m.label}</p>
                </div>
              ))}
            </div>
          </section>
        </FadeIn>
      </div>

      <footer className="py-12 text-center text-sm text-neutral-500">
        &copy; {new Date().getFullYear()} Omar El Sharkawy
      </footer>
    </main>
  );
}
