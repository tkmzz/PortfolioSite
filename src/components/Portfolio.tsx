"use client";

import { profile } from "@/lib/profile";
import { motion } from "framer-motion";
import Link from "next/link";
import { SectionHeading } from "./SectionHeading";

export function Portfolio() {
  return (
    <section id="portfolio" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading
          label="03 — Portfólio"
          title="Cases e projetos em construção"
          description="Em breve: estudos de caso detalhados com impacto de negócio, arquitetura e métricas."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {profile.portfolio.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.55 }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-[var(--accent-dim)] to-[var(--accent-hot-dim)]">
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(-45deg, transparent, transparent 8px, rgba(0,229,199,0.08) 8px, rgba(0,229,199,0.08) 16px)",
                  }}
                />
                <span className="absolute left-4 top-4 rounded-full border border-[var(--accent)] bg-[var(--bg-deep)]/80 px-3 py-1 font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-wider text-[var(--accent)] backdrop-blur-sm">
                  {project.status}
                </span>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-[family-name:var(--font-syne)] text-5xl font-bold text-[var(--text-primary)]/10 transition-transform group-hover:scale-110">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-[family-name:var(--font-syne)] text-lg font-bold text-[var(--text-primary)]">
                  {project.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--text-muted)]">
                  {project.description}
                </p>
                <Link
                  href={project.href}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)] opacity-60 pointer-events-none"
                  aria-disabled
                  tabIndex={-1}
                >
                  Abrir projeto
                  <span aria-hidden>{'\u2192'}</span>
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 text-center text-sm text-[var(--text-muted)]"
        >
          Quer ser avisado quando os cases estiverem no ar?{" "}
          <Link href="#contato" className="text-[var(--accent)] hover:underline">
            Entre em contato
          </Link>
          .
        </motion.p>
      </div>
    </section>
  );
}
