"use client";

import { profile } from "@/lib/profile";
import { motion } from "framer-motion";
import Link from "next/link";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[100dvh] items-center pt-24 pb-20"
    >
      <div className="mx-auto w-full max-w-6xl px-6 lg:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-4xl"
        >
          <motion.p
            variants={item}
            className="section-label mb-6 flex items-center gap-3"
          >
            <span className="inline-block h-px w-8 bg-[var(--accent)]" />
            Disponível para novos desafios
          </motion.p>

          <motion.h1
            variants={item}
            className="font-[family-name:var(--font-syne)] text-[clamp(2.5rem,7vw,4.75rem)] font-extrabold leading-[1.05] tracking-tight"
          >
            <span className="text-gradient">{profile.name}</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-2xl font-[family-name:var(--font-syne)] text-xl font-semibold text-[var(--text-primary)] sm:text-2xl"
          >
            {profile.role}
          </motion.p>

          <motion.p
            variants={item}
            className="mt-4 font-[family-name:var(--font-jetbrains)] text-sm text-[var(--text-muted)] sm:text-base"
          >
            {profile.tagline}
          </motion.p>

          <motion.p
            variants={item}
            className="mt-2 text-sm text-[var(--text-muted)]"
          >
            {profile.location}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              href="#trajetoria"
              className="group relative overflow-hidden rounded-full bg-[var(--accent)] px-8 py-3.5 text-sm font-semibold text-[var(--bg-deep)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <span className="relative z-10">Ver trajetória</span>
            </Link>
            <Link
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[var(--border-subtle)] px-8 py-3.5 text-sm font-medium text-[var(--text-primary)] transition-all hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              LinkedIn
            </Link>
            <Link
              href="#portfolio"
              className="text-sm text-[var(--text-muted)] underline-offset-4 transition-colors hover:text-[var(--accent-hot)] hover:underline"
            >
              Portfólio em breve →
            </Link>
          </motion.div>

          <motion.ul
            variants={item}
            className="mt-16 flex flex-wrap gap-3"
          >
            {profile.highlights.map((h) => (
              <li
                key={h}
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2 font-[family-name:var(--font-jetbrains)] text-xs text-[var(--text-muted)]"
              >
                {h}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
          aria-hidden
        >
          <span className="font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
            Scroll
          </span>
          <div className="h-12 w-px bg-gradient-to-b from-[var(--accent)] to-transparent animate-float" />
        </motion.div>
      </div>
    </section>
  );
}
