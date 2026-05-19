"use client";

import { profile } from "@/lib/profile";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="sobre" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading
          label="01 — Sobre mim"
          title="Engenharia mobile com visão de produto e dados"
          description="Da primeira linha de Java ao tech lead em um dos maiores bancos da América Latina."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65 }}
            className="gradient-border glass-card rounded-2xl p-8 lg:p-10"
          >
            <p className="text-base leading-relaxed text-[var(--text-muted)] sm:text-lg whitespace-pre-line">
              {profile.summary.trim()}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-[family-name:var(--font-syne)] text-lg font-semibold text-[var(--text-primary)]">
                Competências principais
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {profile.competencies.map((c) => (
                  <li
                    key={c}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs text-[var(--text-muted)]"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-[family-name:var(--font-syne)] text-lg font-semibold text-[var(--text-primary)]">
                Certificações
              </h3>
              <ul className="mt-4 space-y-2">
                {profile.certifications.map((cert) => (
                  <li
                    key={cert}
                    className="flex items-start gap-2 text-sm text-[var(--text-muted)]"
                  >
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-hot)]" />
                    {cert}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
