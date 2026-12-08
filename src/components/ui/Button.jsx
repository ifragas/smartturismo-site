
export default function Button({
  children,
  variant = 'primary',
  icon: Icon,
  href = '#',
  className = '',
}) {
  const base =
    'group relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 cursor-pointer';

  const variants = {
    primary: `
      border border-emerald-300/60
      bg-gradient-to-br from-[#34D399] via-emerald-brand to-emerald-dark
      text-white
      shadow-[0_2px_0_#047857,0_4px_12px_rgba(16,185,129,0.20),inset_0_1px_1px_rgba(255,255,255,0.5)]
      hover:-translate-y-0.5
      hover:shadow-[0_3px_0_#047857,0_7px_16px_rgba(16,185,129,0.26),inset_0_1px_1px_rgba(255,255,255,0.6)]
      active:translate-y-0.5
      active:shadow-[0_1px_0_#047857,0_2px_6px_rgba(16,185,129,0.18),inset_0_2px_4px_rgba(0,0,0,0.12)]
    `,
    outline: `
      border-2 border-white/70
      text-white
      backdrop-blur-sm
      hover:bg-white/10
    `,
    ghost: `
      text-navy
      hover:bg-navy/5
    `,
  };

  return (
    <a
      href={href}
      className={`${base} ${variants[variant] || variants.primary} ${className}`}
    >
      {/* Reflexo superior e acabamento interno */}
      {variant === 'primary' && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-[1px] rounded-full border border-white/25 bg-[linear-gradient(180deg,rgba(255,255,255,0.27)_0%,rgba(255,255,255,0.10)_35%,transparent_72%)]"
          />

          {/* Reflexo diagonal animado */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-1/3 top-0 h-full w-1/3 -skew-x-[25deg] bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-[420%]"
          />

          {/* Brilho sutil na parte inferior */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-[15%] right-[15%] h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
          />
        </>
      )}

      {/* Conteúdo do botão */}
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {Icon && <Icon size={18} strokeWidth={2.5} />}
        {children}
      </span>
    </a>
  );
}
