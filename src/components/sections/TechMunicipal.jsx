
import {
  Eye,
  TrendingUp,
  Info,
  Settings,
  Building2,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';

import SectionTitle from '../ui/SectionTitle';
import SectionDivider from '../ui/SectionDivider';

const BENEFITS = [
  {
    icon: Eye,
    title: 'Mais visibilidade',
    description:
      'Destaque os atrativos turísticos e amplie a presença digital do município.',
  },
  {
    icon: TrendingUp,
    title: 'Valorização dos empreendedores',
    description:
      'Conecte visitantes aos negócios locais e fortaleça a economia da região.',
  },
  {
    icon: Info,
    title: 'Informação acessível',
    description:
      'Reúna informações turísticas em um só lugar, de forma prática e organizada.',
  },
  {
    icon: Settings,
    title: 'Gestão simplificada',
    description:
      'Gerencie conteúdos e mantenha as informações do destino sempre atualizadas.',
  },
];

export default function TechMunicipal() {
  return (
    <section
      id="funcionalidades"
      className="relative isolate overflow-hidden bg-navy py-24 text-white md:py-32"
    >
      {/* Fundo decorativo */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-emerald-brand/10 blur-[110px]" />
        <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-navy-600/40 blur-[100px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 px-5 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8 xl:gap-4">

        {/* Conteúdo institucional */}
        <div className="relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-brand/30 bg-emerald-brand/10 px-4 py-2">
            <Building2 size={15} className="text-emerald-brand" />
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-300">
              Uma solução para municípios
            </span>
          </div>

          <SectionTitle align="left" color="text-white">
            Tecnologia que impulsiona o <highlight>turismo municipal</highlight>
          </SectionTitle>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 md:text-lg">
            Mais do que um aplicativo turístico, o SmartTurismo oferece
            ferramentas para divulgar destinos, valorizar empreendedores
            e organizar as informações do município em uma plataforma
            digital integrada.
          </p>

          {/* Benefícios */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {BENEFITS.map((benefit) => (
              <article
                key={benefit.title}
                className="group rounded-2xl border border-white/10 bg-white/[0.045] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-brand/30 hover:bg-white/[0.08]"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-brand/10 text-emerald-brand transition-all duration-300 group-hover:bg-emerald-brand group-hover:text-white">
                  <benefit.icon size={24} strokeWidth={1.7} />
                </div>

                <h3 className="text-base font-bold leading-snug text-white">
                  {benefit.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {benefit.description}
                </p>
              </article>
            ))}
          </div>

          {/* Destaque institucional */}
          <div className="mt-8 flex items-start gap-3 border-t border-white/10 pt-7">
            <CheckCircle2
              size={21}
              className="mt-0.5 shrink-0 text-emerald-brand"
            />

            <p className="text-sm leading-relaxed text-slate-300">
              Uma plataforma personalizável para apresentar o potencial
              turístico de cada município.
            </p>
          </div>
        </div>

        {/* Mockups em destaque */}
        <div className="relative mx-auto flex min-h-[440px] w-full max-w-[700px] items-center justify-center lg:min-h-[560px]">

          {/* Iluminação de fundo */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[75%] w-[95%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-brand/20 blur-[100px]" />

          {/* Monitor / Painel administrativo */}
          <div className="group relative z-10 w-[96%] animate-float transition-transform duration-700 hover:scale-[1.025]">
            <div className="overflow-hidden rounded-xl border border-white/20 bg-slate-800 p-2 shadow-[0_35px_90px_rgba(0,0,0,0.55)] sm:rounded-2xl sm:p-3">

              {/* Barra superior do monitor */}
              <div className="mb-2 flex items-center gap-2 px-2 py-1 sm:mb-3">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/90" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />

                <span className="ml-2 text-[10px] font-medium tracking-wide text-slate-400 sm:text-xs">
                  SmartTurismo — Painel administrativo
                </span>
              </div>

              {/* Tela do painel */}
              <div className="overflow-hidden rounded-lg bg-white sm:rounded-xl">
                <img
                  src="/mockup-dashboard.jpg"
                  alt="Painel administrativo do SmartTurismo"
                  className="h-auto w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Base do monitor */}
            <div className="mx-auto h-3 w-[28%] rounded-b-lg bg-gradient-to-b from-slate-600 to-slate-800 shadow-lg sm:h-4" />
            <div className="mx-auto h-1.5 w-[42%] rounded-full bg-slate-700/90 shadow-lg" />
          </div>

          {/* Celular em primeiro plano */}
          <div className="group absolute -bottom-1 right-0 z-20 w-[37%] max-w-[225px] animate-float-delayed transition-transform duration-700 hover:scale-110 hover:-rotate-2 sm:-bottom-3 sm:right-1">
            <div className="rounded-[1.8rem] border-[5px] border-slate-900 bg-slate-950 p-1.5 shadow-[0_25px_65px_rgba(0,0,0,0.65)] sm:rounded-[2.3rem] sm:border-[7px] sm:p-2">

              {/* Detalhe superior do celular */}
              <div className="absolute left-1/2 top-[7px] z-20 h-3 w-12 -translate-x-1/2 rounded-full bg-black sm:top-[9px] sm:h-4 sm:w-16" />

              {/* Tela do aplicativo */}
              <div className="overflow-hidden rounded-[1.3rem] bg-white sm:rounded-[1.7rem]">
                <img
                  src="/mockup-explore.jpg"
                  alt="Aplicativo SmartTurismo exibindo atrações turísticas"
                  className="aspect-[9/19.5] h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Brilho ao redor do celular */}
            <div className="pointer-events-none absolute -inset-5 -z-10 rounded-[3rem] bg-emerald-brand/20 opacity-50 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
          </div>

          {/* Identificação do produto */}
          <div className="absolute -bottom-14 left-0 z-20 flex items-center gap-2 rounded-xl border border-white/10 bg-navy-700/95 px-4 py-3 shadow-xl backdrop-blur-md sm:bottom-2 sm:-left-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-brand/15">
              <CheckCircle2 size={17} className="text-emerald-brand" />
            </div>

            <div>
              <p className="text-xs font-bold text-white">
                SmartTurismo
              </p>
              <p className="text-[10px] text-slate-300">
                O seu guia inteligente
              </p>
            </div>

            <ArrowUpRight
              size={15}
              className="ml-2 text-emerald-brand"
            />
          </div>
        </div>
      </div>

      <SectionDivider color="var(--color-emerald-brand)" accent />
    </section>
  );
}
