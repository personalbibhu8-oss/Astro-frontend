// Moon-phase progress: the moon waxes from crescent to full as the person
// completes their birth chart — a visual metaphor that fits an astrology app
// far better than generic numbered dots.

const PHASES = [
  { key: 'dob', label: 'Date' },
  { key: 'time', label: 'Time' },
  { key: 'place', label: 'Place' },
];

function MoonIcon({ phase, active, done }) {
  // phase: 0 = crescent, 1 = half, 2 = full
  const fill = active || done ? '#D4A24C' : '#3D3A5C';
  const glow = active ? 'drop-shadow(0 0 8px rgba(212,162,76,0.6))' : 'none';

  return (
    <svg width="28" height="28" viewBox="0 0 28 28" style={{ filter: glow }}>
      <circle cx="14" cy="14" r="12" fill="#181A36" stroke={fill} strokeWidth="1.5" />
      {phase === 0 && (
        <path d="M14 2 A12 12 0 0 1 14 26 A8 12 0 0 0 14 2" fill={fill} />
      )}
      {phase === 1 && (
        <path d="M14 2 A12 12 0 0 1 14 26 Z" fill={fill} />
      )}
      {phase === 2 && (
        <circle cx="14" cy="14" r="12" fill={fill} />
      )}
    </svg>
  );
}

export default function MoonProgress({ currentStep }) {
  return (
    <div className="flex items-center justify-center gap-3 mb-10">
      {PHASES.map((p, i) => (
        <div key={p.key} className="flex items-center gap-3">
          <div className="flex flex-col items-center gap-2">
            <MoonIcon phase={i} active={i === currentStep} done={i < currentStep} />
            <span
              className={`text-xs font-body tracking-wide uppercase transition-colors ${
                i === currentStep ? 'text-gold' : i < currentStep ? 'text-mist-dim' : 'text-violet'
              }`}
            >
              {p.label}
            </span>
          </div>
          {i < PHASES.length - 1 && (
            <div
              className={`w-8 h-px mb-5 transition-colors ${
                i < currentStep ? 'bg-gold-dim' : 'bg-violet-deep'
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}
