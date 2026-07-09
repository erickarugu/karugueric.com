"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Check, Copy, Mail } from "lucide-react";
import { profile } from "@/lib/data";
import { GithubIcon, LinkedinIcon, XIcon } from "./BrandIcons";

const links = [
  { label: "GitHub", href: profile.github, icon: GithubIcon },
  { label: "LinkedIn", href: profile.linkedin, icon: LinkedinIcon },
  { label: "Twitter / X", href: profile.twitter, icon: XIcon },
];

function EmailButton() {
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);

  const reveal = async () => {
    const email = String.fromCharCode(...profile.emailCodes);
    setRevealed(true);
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard access denied; email is still shown below for manual copy
    }
  };

  if (!revealed) {
    return (
      <button
        onClick={reveal}
        className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-ink transition-transform hover:-translate-y-0.5"
      >
        <Mail className="h-4 w-4" />
        Copy my email
        <Copy className="h-4 w-4" />
      </button>
    );
  }

  return (
    <a
      href={`mailto:${String.fromCharCode(...profile.emailCodes)}`}
      className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-ink transition-transform hover:-translate-y-0.5"
    >
      <Mail className="h-4 w-4" />
      {String.fromCharCode(...profile.emailCodes)}
      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
    </a>
  );
}

export function Contact() {
  return (
    <section id="contact" className="bg-grid relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_100%,rgba(186,255,61,0.1),transparent)]" />
      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-mono text-xs uppercase tracking-wider text-accent"
        >
          Say hi
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="mt-4 text-balance text-3xl font-medium text-foreground sm:text-4xl"
        >
          Got something interesting? I&apos;d like to hear it.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto mt-4 max-w-lg leading-relaxed text-muted"
        >
          I like hearing about interesting problems, fractional CTO work, or
          just talking shop. Drop me a line, I usually reply within a day.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <EmailButton />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 flex items-center justify-center gap-6"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
            >
              <link.icon className="h-4 w-4" />
              {link.label}
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
