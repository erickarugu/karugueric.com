"use client";

import { motion } from "motion/react";
import { about } from "@/lib/data";
import { SectionHeading } from "./Projects";

const terminalLines = [
  { k: "role", v: "Senior LLM Training Engineer @ Turing" },
  { k: "previously", v: "Co-Founder & CTO @ Fleetsimplify" },
  { k: "focus", v: "fintech infra, distributed systems, AI agents" },
  { k: "location", v: "Nairobi, Kenya (Remote)" },
];

export function About() {
  return (
    <section id="about" className="border-b border-border py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading kicker="About" title="A bit about me" />

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_360px]">
          <div className="flex flex-col gap-5">
            {about.paragraphs.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="text-lg leading-relaxed text-muted"
              >
                {p}
              </motion.p>
            ))}

            <motion.blockquote
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-4 border-l-2 border-accent pl-5 text-lg italic text-foreground/90"
            >
              If you want the one-line version: I&apos;d rather ship
              something small and correct than something big and fragile.
            </motion.blockquote>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="h-fit overflow-hidden rounded-2xl border border-border-strong bg-background-raised"
          >
            <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
              <span className="ml-3 font-mono text-xs text-muted-dim">
                whoami.sh
              </span>
            </div>
            <div className="p-6 font-mono text-sm leading-loose">
              <p className="text-muted-dim">
                <span className="text-accent">$</span> whoami --verbose
              </p>
              {terminalLines.map((line) => (
                <p key={line.k} className="text-foreground/90">
                  <span className="text-muted-dim">{line.k}:</span>{" "}
                  <span className="text-foreground">{line.v}</span>
                </p>
              ))}
              <p className="mt-2 text-muted-dim">
                <span className="text-accent">$</span> status
              </p>
              <p className="text-foreground/90">
                shipping<span className="text-accent">.</span>
                <span className="animate-pulse">_</span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
