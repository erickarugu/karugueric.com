"use client";

import { motion } from "motion/react";

const rows = [
  { k: "currently", v: "Training AI agents @ Turing" },
  { k: "previously", v: "Co-Founder & CTO @ Fleetsimplify" },
];

export function PhotoSlot() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.2 }}
      className="mx-auto w-full max-w-md lg:mx-0 lg:max-w-none"
    >
      <div className="overflow-hidden rounded-2xl border border-border-strong bg-background-raised shadow-[0_0_0_1px_rgba(255,255,255,0.02)]">
        <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
          <span className="ml-3 font-mono text-xs text-muted-dim">
            eric.jpg
          </span>
        </div>

        <div className="relative aspect-4/3 w-full overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_15%,rgba(186,255,61,0.18),transparent)]" />
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
          <div className="flex h-full flex-col items-center justify-center gap-3">
            <span className="font-mono text-7xl font-medium leading-none text-foreground/90">
              E<span className="text-accent">K</span>
            </span>
            <span className="font-mono text-xs tracking-[0.2em] text-muted-dim">
              NAIROBI, KE
            </span>
          </div>
        </div>

        <div className="divide-y divide-border border-t border-border">
          {rows.map((row) => (
            <div
              key={row.k}
              className="flex items-center justify-between px-4 py-3 font-mono text-xs"
            >
              <span className="text-muted-dim">{row.k}</span>
              <span className="text-foreground/90">{row.v}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
