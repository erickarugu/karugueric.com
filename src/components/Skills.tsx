"use client";

import { motion } from "motion/react";
import { skills } from "@/lib/data";
import { SectionHeading } from "./Projects";

export function Skills() {
  return (
    <section id="skills" className="border-b border-border py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          kicker="Stack"
          title="Tools I reach for"
          subtitle="Not an exhaustive list, just the things I use often enough to have strong opinions about."
        />

        <div className="mt-16 grid gap-px overflow-hidden rounded-xl border border-border-strong bg-border sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="bg-background-raised p-6"
            >
              <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-accent">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-border-strong px-2.5 py-1 text-sm text-muted"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
