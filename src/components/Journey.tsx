"use client";

import { profile } from "@/lib/profile";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";

export function Journey() {
  return (
    <section id="trajetoria" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading
          label="02 — Trajetória"
          title="Da logística ao core bancário"
          description="Mais de oito anos construindo apps Android — do Java inicial ao Kotlin em escala enterprise."
        />

        <div className="relative mt-16">
          <div
            className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-[var(--accent)] via-[var(--border-subtle)] to-transparent lg:left-[11px]"
            aria-hidden
          />

          <ol className="space-y-12">
            {profile.experience.map((job, index) => (
              <motion.li
                key={`${job.company}-${job.period}`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="relative pl-10 lg:pl-14"
              >
                <span
                  className="absolute left-0 top-1.5 flex h-[15px] w-[15px] items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[var(--bg-deep)] shadow-[0_0_20px_var(--accent-dim)] lg:h-[23px] lg:w-[23px]"
                  aria-hidden
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] lg:h-2 lg:w-2" />
                </span>

                <article className="glass-card gradient-border rounded-2xl p-6 transition-colors hover:border-[var(--border-glow)] lg:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="font-[family-name:var(--font-jetbrains)] text-xs uppercase tracking-wider text-[var(--accent)]">
                        {job.period} · {job.duration}
                      </p>
                      <h3 className="mt-1 font-[family-name:var(--font-syne)] text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                        {job.role}
                      </h3>
                      <p className="mt-0.5 text-base font-medium text-[var(--text-muted)]">
                        {job.company}
                      </p>
                      <p className="text-sm text-[var(--text-muted)] opacity-80">
                        {job.location}
                      </p>
                    </div>
                    <ul className="flex flex-wrap gap-2">
                      {job.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full bg-[var(--accent-dim)] px-3 py-1 text-xs font-medium text-[var(--accent)]"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                    {job.description}
                  </p>
                </article>
              </motion.li>
            ))}
          </ol>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20"
        >
          <h3 className="section-label mb-8">Formação acadêmica</h3>
          <div className="grid gap-4 sm:grid-cols-3">
            {profile.education.map((edu) => (
              <div
                key={edu.institution}
                className="glass-card rounded-xl p-6 transition-transform hover:-translate-y-1"
              >
                <p className="font-[family-name:var(--font-jetbrains)] text-xs text-[var(--accent-hot)]">
                  {edu.period}
                </p>
                <p className="mt-2 font-[family-name:var(--font-syne)] font-semibold text-[var(--text-primary)]">
                  {edu.institution}
                </p>
                <p className="mt-1 text-sm text-[var(--text-muted)]">{edu.degree}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
