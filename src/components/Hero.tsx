"use client";

import { motion } from "motion/react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { profile, highlights } from "@/lib/data";
import { PhotoSlot } from "./PhotoSlot";

export function Hero() {
  return (
    <section
      id="top"
      className="bg-grid relative overflow-hidden border-b border-border"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(186,255,61,0.12),transparent)]" />
      <div className="relative mx-auto grid max-w-6xl gap-16 px-6 py-24 sm:py-32 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border-strong px-3 py-1 text-xs text-muted"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            Open to select engagements
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-balance text-4xl font-medium tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            Hey, I&apos;m Eric. I build software that doesn&apos;t crash when
            it counts.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
          >
            I&apos;m a fullstack engineer and system architect based in
            Nairobi. I spent three years as Co-Founder and CTO of a mobility
            startup, and these days I split my time between training AI
            coding agents and building my own products.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-ink transition-transform hover:-translate-y-0.5"
            >
              See what I&apos;ve built
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-border-strong px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              Say hi
            </a>
            <span className="inline-flex items-center gap-1.5 text-sm text-muted-dim">
              <MapPin className="h-3.5 w-3.5" />
              {profile.location}
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-1.5 border-t border-border pt-6 text-sm text-muted-dim"
          >
            {highlights.map((h, i) => (
              <span key={h} className="inline-flex items-center gap-2">
                {i > 0 && <span className="text-border-strong">/</span>}
                {h}
              </span>
            ))}
          </motion.div>
        </div>

        <PhotoSlot />
      </div>
    </section>
  );
}
