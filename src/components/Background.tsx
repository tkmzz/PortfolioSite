export function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="grid-bg absolute inset-0" />
      <div
        className="glow-orb animate-pulse-glow -left-32 top-1/4 h-[420px] w-[420px]"
        style={{ background: "rgba(0, 229, 199, 0.18)" }}
      />
      <div
        className="glow-orb animate-pulse-glow right-0 top-0 h-[360px] w-[360px]"
        style={{
          background: "rgba(255, 45, 106, 0.12)",
          animationDelay: "2s",
        }}
      />
      <div
        className="glow-orb bottom-0 left-1/3 h-[280px] w-[280px]"
        style={{ background: "rgba(0, 229, 199, 0.08)" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--bg-deep)]" />
    </div>
  );
}
