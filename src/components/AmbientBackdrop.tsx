export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Primary deep institutional blue base gradient */}
      <div className="cockpit-base-gradient absolute inset-0" />

      {/* Precision geometric architectural grid */}
      <div className="tech-grid-pattern absolute inset-0 opacity-80" />

      {/* Ambient LED blue focal halo behind central CTA cluster */}
      <div className="animate-ambient-breathe cockpit-focal-halo absolute left-1/2 top-[430px] h-[280px] w-[340px] -translate-x-1/2 rounded-full blur-[78px]" />

      {/* Subtle architectural concentric curves inspired by automotive instrumentation */}
      <svg
        className="absolute left-1/2 top-[270px] w-[460px] -translate-x-1/2 opacity-[0.14]"
        viewBox="0 0 460 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M20 70 C 120 18, 340 18, 440 70"
          stroke="url(#ledArcTop)"
          strokeWidth="1"
        />
        <path
          d="M0 150 C 120 96, 340 96, 460 150"
          stroke="url(#ledArcMid)"
          strokeWidth="0.75"
          strokeDasharray="3 6"
        />
        <path
          d="M36 375 C 145 340, 315 340, 424 375"
          stroke="url(#ledArcBottom)"
          strokeWidth="0.85"
        />
        <defs>
          <linearGradient id="ledArcTop" x1="20" y1="70" x2="440" y2="70" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00A8FF" stopOpacity="0" />
            <stop offset="0.5" stopColor="#00A8FF" stopOpacity="0.95" />
            <stop offset="1" stopColor="#00A8FF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ledArcMid" x1="0" y1="150" x2="460" y2="150" gradientUnits="userSpaceOnUse">
            <stop stopColor="#086EA8" stopOpacity="0" />
            <stop offset="0.5" stopColor="#7FD4FF" stopOpacity="0.8" />
            <stop offset="1" stopColor="#086EA8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ledArcBottom" x1="36" y1="375" x2="424" y2="375" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00A8FF" stopOpacity="0" />
            <stop offset="0.5" stopColor="#00A8FF" stopOpacity="0.65" />
            <stop offset="1" stopColor="#00A8FF" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* Subtle horizontal LED light beams */}
      <div className="absolute inset-x-0 top-[396px] h-px overflow-hidden opacity-45">
        <div className="animate-led-beam led-beam-cyan h-full w-[42%]" />
      </div>

      <div className="absolute inset-x-0 top-[685px] h-px overflow-hidden opacity-30">
        <div className="animate-led-beam-slow led-beam-ice h-full w-[38%]" />
      </div>

      {/* Subtle lateral edge illumination rails */}
      <div className="led-rail-vertical absolute inset-y-0 left-0 w-px opacity-25" />
      <div className="led-rail-vertical absolute inset-y-0 right-0 w-px opacity-25" />
    </div>
  );
}
