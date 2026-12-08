import { Smartphone, ArrowRight, Download } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import SectionDivider from '../ui/SectionDivider';

function AppleIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
    </svg>
  );
}

function GooglePlayIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path fill="#00A0FF" d="M4.5 3.5C4 4.1 3.7 5 3.7 6.1v27.8c0 1.1.3 2 .8 2.6l.2.2 15.6-15.6v-.4L4.7 3.3z" />
      <path fill="#FFBC00" d="m24.4 24.8-4.1-4.1v-.4l4.1-4.1.1.1 4.9 2.8c1.4.8 1.4 2.1 0 2.9l-4.9 2.7z" />
      <path fill="#FF3A44" d="M24.5 24.7 20.3 20.5 4.5 36.3c.5.5 1.2.6 2.1.1l17.9-11.7z" />
      <path fill="#00D248" d="M24.5 15.3 6.6 3.6C5.7 3.1 5 3.2 4.5 3.7l15.8 15.8 4.2-4.2z" />
    </svg>
  );
}

const STORES = [
  {
    name: 'App Store',
    platform: 'iPhone e iPad',
    icon: AppleIcon,
    status: 'Em análise pela Apple',
    description:
      'Versão iOS em fase final de revisão. Em breve, o SmartTurismo estará disponível para download direto na loja da Apple.',
  },
  {
    name: 'Google Play',
    platform: 'Android',
    icon: GooglePlayIcon,
    status: 'Publicação em andamento',
    description:
      'Versão Android em processo de publicação na loja oficial do Google, garantindo segurança e atualizações automáticas.',
  },
];

export default function AppStores() {
  return (
    <section
      id="lojas"
      className="relative isolate overflow-hidden bg-surface-soft py-24 md:py-32"
    >
      {/* Elementos decorativos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-10 z-0 h-96 w-96 rounded-full bg-emerald-brand/10 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-10 z-0 h-80 w-80 rounded-full bg-navy/5 blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        {/* Cabeçalho */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-brand/20 bg-white/90 px-4 py-2 shadow-sm">
            <Smartphone size={15} className="text-emerald-dark" />
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-navy">
              Disponibilidade
            </span>
          </div>

          <SectionTitle>
            SmartTurismo nas <highlight>lojas oficiais.</highlight>
          </SectionTitle>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-text-muted md:text-lg">
            Os aplicativos do SmartTurismo estão em fase final de publicação
            nas lojas oficiais da Apple e do Google. Em breve, sua cidade
            também estará disponível para download direto nas lojas.
          </p>
        </div>

        {/* Cards das lojas */}
        <div className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
          {STORES.map((store) => (
            <article
              key={store.name}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/80 bg-white/95 p-8 shadow-[0_8px_30px_rgba(7,27,66,0.08)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-emerald-brand/30 hover:shadow-[0_20px_45px_rgba(7,27,66,0.12)]"
            >
              {/* Badge "Em breve" */}
              <div className="absolute right-6 top-6 inline-flex items-center gap-2 rounded-full border border-amber-brand/30 bg-amber-brand/10 px-3 py-1.5">
                <span className="h-1.5 w-1.5 animate-dot-pulse rounded-full bg-amber-brand" />
                <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-amber-700">
                  Em breve
                </span>
              </div>

              {/* Ícone da loja */}
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-navy/[0.06] text-navy transition-all duration-300 group-hover:bg-navy group-hover:text-white">
                <store.icon className="h-8 w-8" />
              </div>

              <h3 className="text-xl font-bold tracking-tight text-navy">
                {store.name}
              </h3>

              <p className="mt-1 text-sm font-medium text-emerald-dark">
                {store.platform}
              </p>

              <p className="mt-4 flex-1 text-sm leading-relaxed text-text-muted">
                {store.description}
              </p>

              <div className="mt-6 flex items-center gap-2 border-t border-slate-100 pt-5">
                <span className="text-xs font-semibold text-slate-500">
                  {store.status}
                </span>
              </div>

              <div className="absolute bottom-0 left-0 h-1 w-0 bg-emerald-brand transition-all duration-500 group-hover:w-full" />
            </article>
          ))}
        </div>

        {/* Nota de rodapé */}
        <div className="mx-auto mt-12 max-w-2xl">
          <a
            href="https://wa.me/5551980487802?text=Ol%C3%A1!%20Gostaria%20de%20receber%20o%20aplicativo%20SmartTurismo%20diretamente%20por%20link."
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center gap-2 rounded-2xl border border-emerald-brand/20 bg-emerald-brand/5 px-6 py-4 text-center transition-all duration-300 hover:border-emerald-brand/40 hover:bg-emerald-brand/10"
          >
            <Download size={16} className="shrink-0 text-emerald-dark" />
            <span className="text-sm font-medium text-navy">
              Enquanto isso, solicite o aplicativo diretamente pelo WhatsApp
            </span>
            <ArrowRight
              size={16}
              className="shrink-0 text-emerald-dark transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>

      <SectionDivider color="var(--color-navy)" />
    </section>
  );
}