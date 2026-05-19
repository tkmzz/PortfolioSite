import { profile } from "@/lib/profile";
import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 sm:flex-row lg:px-8">
        <p className="font-[family-name:var(--font-jetbrains)] text-xs text-[var(--text-muted)]">
          © {year} {profile.shortName}. Todos os direitos reservados.
        </p>
        <nav className="flex flex-wrap justify-center gap-6">
          {profile.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
