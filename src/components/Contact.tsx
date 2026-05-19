"use client";

import { profile } from "@/lib/profile";
import { motion } from "framer-motion";
import Link from "next/link";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  return (
    <section id="contato" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="gradient-border relative overflow-hidden rounded-3xl bg-[var(--bg-elevated)] p-10 lg:p-16"
        >
          <div
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[var(--accent-dim)] blur-3xl"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-[var(--accent-hot-dim)] blur-3xl"
            aria-hidden
          />

          <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionHeading
                label="04 — Contato"
                title="Vamos construir algo de impacto?"
                description="Aberto a oportunidades em engenharia mobile, liderança técnica e projetos na interseção com dados."
              />
            </div>

            <div className="flex flex-col gap-4">
              <Link
                href={`mailto:${profile.email}`}
                className="group flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deep)]/50 px-6 py-5 transition-all hover:border-[var(--accent)] hover:bg-[var(--accent-dim)]"
              >
                <span>
                  <span className="block font-[family-name:var(--font-jetbrains)] text-xs text-[var(--text-muted)]">
                    E-mail
                  </span>
                  <span className="mt-1 block text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                    {profile.email}
                  </span>
                </span>
                <span className="text-[var(--accent)] opacity-0 transition-opacity group-hover:opacity-100">
                  →
                </span>
              </Link>

              <Link
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deep)]/50 px-6 py-5 transition-all hover:border-[var(--accent-hot)] hover:bg-[var(--accent-hot-dim)]"
              >
                <span>
                  <span className="block font-[family-name:var(--font-jetbrains)] text-xs text-[var(--text-muted)]">
                    LinkedIn
                  </span>
                  <span className="mt-1 block text-[var(--text-primary)] group-hover:text-[var(--accent-hot)]">
                    Perfil profissional
                  </span>
                </span>
                <span className="text-[var(--accent-hot)] opacity-0 transition-opacity group-hover:opacity-100">
                  ↗
                </span>
              </Link>

              <p className="px-2 text-sm text-[var(--text-muted)]">{profile.location}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
