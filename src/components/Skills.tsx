"use client";

import { profile } from "@/lib/profile";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <section className="relative border-y border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading
          label="Stack"
          title="Domínio técnico em evolução contínua"
          description="Mobile em produção, liderança em squads e expansão para dados."
          align="center"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {profile.skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06, duration: 0.5 }}
              className="glass-card rounded-xl p-6"
            >
              <div className="mb-3 flex items-center justify-between gap-4">
                <span className="font-[family-name:var(--font-syne)] text-sm font-semibold text-[var(--text-primary)]">
                  {skill.name}
                </span>
                <span className="font-[family-name:var(--font-jetbrains)] text-xs text-[var(--accent)]">
                  {skill.level}%
                </span>
              </div>
              <div
                className="h-1.5 overflow-hidden rounded-full bg-[var(--border-subtle)]"
                role="presentation"
              >
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 + index * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-hot)]"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
