
export default function SectionDivider({
  color = 'var(--color-emerald-brand)',
  accent = false,
}) {
  return (
    <div
      aria-hidden="true"
      className="absolute bottom-0 left-0 right-0 h-10 md:h-14 leading-[0] pointer-events-none z-10"
    >
      <svg
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        className="w-full h-full block"
      >
        <path
          d="M0,28 C360,12 720,48 1080,25 C1240,15 1360,19 1440,23 L1440,56 L0,56 Z"
          fill={color}
        />

        {accent && (
          <path
            d="M0,28 C360,12 720,48 1080,25 C1240,15 1360,19 1440,23"
            fill="none"
            stroke="var(--color-amber-brand)"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.75"
          />
        )}
      </svg>
    </div>
  );
}
