"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { featuredProjects, otherProjects } from "@/lib/data";
import { BrowserFrame } from "./BrowserFrame";

export function Projects() {
  return (
    <section id="work" className="border-b border-border py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          kicker="Things I've built"
          title="A few projects, and the story behind each"
        />

        <div className="mt-16 flex flex-col gap-24">
          {featuredProjects.map((project) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
            >
              <a href={project.links[0].href} target="_blank" rel="noreferrer">
                <BrowserFrame
                  src={project.image}
                  alt={`Screenshot of ${project.name}`}
                  domain={project.domain}
                  aspectRatio={project.imageAspect}
                />
              </a>

              <div className="mt-6 max-w-3xl">
                <span
                  className="font-mono text-xs"
                  style={{ color: project.accent }}
                >
                  {project.kicker}
                </span>

                <h3 className="mt-2 text-xl font-medium text-foreground sm:text-2xl">
                  {project.name}
                </h3>
                <p className="mt-3 leading-relaxed text-muted">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border-strong px-3 py-1 font-mono text-xs text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-5">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-accent"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-24">
          <h3 className="mb-8 text-sm font-medium uppercase tracking-wider text-muted-dim">
            A few more
          </h3>
          <div className="grid gap-4 sm:grid-cols-3">
            {otherProjects.map((project, i) => (
              <motion.a
                key={project.name}
                href={project.href}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group flex flex-col rounded-xl border border-border-strong bg-background-raised p-6 transition-colors hover:border-accent/50"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-foreground">
                    {project.name}
                  </h4>
                  <ArrowUpRight className="h-4 w-4 text-muted-dim transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                </div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-background px-2.5 py-0.5 font-mono text-[11px] text-muted-dim"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({
  kicker,
  title,
  subtitle,
}: {
  kicker: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="max-w-2xl"
    >
      <span className="font-mono text-xs uppercase tracking-wider text-accent">
        {kicker}
      </span>
      <h2 className="mt-3 text-balance text-3xl font-medium text-foreground sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 leading-relaxed text-muted">{subtitle}</p>
      )}
    </motion.div>
  );
}
