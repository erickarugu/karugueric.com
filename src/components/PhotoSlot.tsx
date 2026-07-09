"use client";

import { motion } from "motion/react";
import { User } from "lucide-react";

export function PhotoSlot() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.2 }}
      className="relative mx-auto w-full max-w-xs lg:mx-0"
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-dashed border-border-strong bg-background-raised"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_20%,rgba(186,255,61,0.14),transparent)]" />
        <div className="flex h-full flex-col items-center justify-center gap-3 p-8 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-border-strong text-muted-dim">
            <User className="h-7 w-7" />
          </div>
          <p className="font-mono text-xs text-muted-dim">photo coming soon</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
