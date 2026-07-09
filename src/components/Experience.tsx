"use client";

import { motion } from "motion/react";
import { experience, education, certification } from "@/lib/data";
import { SectionHeading } from "./Projects";

export function Experience() {
  return (
    <section id="experience" className="border-b border-border py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          kicker="Experience"
          title="Where I've led, built, and shipped"
        />

        <div className="mt-16 grid gap-16 lg:grid-cols-[1fr_320px]">
          <ol className="relative flex flex-col gap-12 border-l border-border pl-8">
            {experience.map((item, i) => (
              <motion.li
                key={item.role + item.org}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="relative"
              >
                <span className="absolute -left-[2.28rem] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-background bg-accent" />
                <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-lg font-medium text-foreground">
                    {item.role}{" "}
                    <span className="font-normal text-muted">
                      · {item.org}
                    </span>
                  </h3>
                  <span className="font-mono text-xs text-muted-dim">
                    {item.period}
                  </span>
                </div>
                <ul className="flex flex-col gap-2">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-2 text-sm leading-relaxed text-muted"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-dim" />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.li>
            ))}
          </ol>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex h-fit flex-col gap-6 rounded-xl border border-border-strong bg-background-raised p-6"
          >
            <div>
              <h4 className="text-xs font-medium uppercase tracking-wider text-muted-dim">
                Education
              </h4>
              <p className="mt-2 text-sm font-medium text-foreground">
                {education.degree}
              </p>
              <p className="text-sm text-muted">{education.school}</p>
              <p className="font-mono text-xs text-muted-dim">
                {education.period}
              </p>
            </div>
            <div className="h-px bg-border" />
            <div>
              <h4 className="text-xs font-medium uppercase tracking-wider text-muted-dim">
                Certification
              </h4>
              <p className="mt-2 text-sm font-medium text-foreground">
                {certification.name}
              </p>
              <p className="text-sm text-muted">{certification.issuer}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
