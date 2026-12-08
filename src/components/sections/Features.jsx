
import {
  Camera,
  Bed,
  Utensils,
  CalendarDays,
  ArrowUpRight,
  Compass,
} from 'lucide-react';

import SectionTitle from '../ui/SectionTitle';
import SectionDivider from '../ui/SectionDivider';

const FEATURES = [
  {
    number: '01',
    icon: Camera,
    title: 'Pontos turísticos',
    description:
      'Descubra paisagens, atrativos naturais, espaços culturais e experiências que tornam cada destino único.',
    tag: 'Explore destinos',
  },
  {
    number: '02',
    icon: Bed,
    title: 'Hospedagens',
    description:
      'Encontre opções de hospedagem e tenha acesso às informações necessárias para planejar sua estadia.',
    tag: 'Planeje sua estadia',
  },
  {
    number: '03',
    icon: Utensils,
    title: 'Gastronomia',
    description:
      'Conheça restaurantes, estabelecimentos e sabores locais que fazem parte da identidade de cada município.',
    tag: 'Valorize o comércio local',
  },
  {
    number: '04',
    icon: CalendarDays,
    title: 'Eventos',
    description:
      'Acompanhe a programação local, descubra eventos e fique por dentro do que acontece em cada destino.',
    tag: 'Acompanhe a programação',
  },
];

export default function Features() {
  return (
    <section
      id="plataforma"
      className="relative isolate overflow-hidden bg-surface-soft py-24 md:py-32"
    >
      {/* Imagem de fundo */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <img
          src="/bg-features.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-full scale-105 object-cover object-center opacity-90 blur-[10px]"
          loading="eager"
        />

        {/* Uma única camada branca translúcida */}
        <div className="absolute inset-0 bg-white/65" />
      </div>

      {/* Elementos decorativos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-20 z-0 h-96 w-96 rounded-full bg-emerald-brand/10 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-0 z-0 h-80 w-80 rounded-full bg-navy/5 blur-3xl"
      />

      {/* Conteúdo */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-brand/20 bg-white/90 px-4 py-2 shadow-sm">
            <Compass size={15} className="text-emerald-dark" />
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-navy">
              Tudo em um só lugar
            </span>
          </div>

          <SectionTitle>
            Uma cidade inteira para <highlight>descobrir.</highlight>
          </SectionTitle>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-text-muted md:text-lg">
            Uma experiência digital completa para explorar destinos,
            encontrar serviços e descobrir tudo o que cada município tem
            a oferecer.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6">
          {FEATURES.map((feature) => (
            <article
              key={feature.number}
              className="group relative flex min-h-[290px] flex-col overflow-hidden rounded-2xl border border-white/80 bg-white/95 p-7 shadow-[0_8px_30px_rgba(7,27,66,0.08)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-emerald-brand/30 hover:shadow-[0_20px_45px_rgba(7,27,66,0.12)]"
            >
              <span
                aria-hidden="true"
                className="absolute right-6 top-5 text-4xl font-black tracking-tight text-navy/[0.045] transition-colors duration-300 group-hover:text-emerald-brand/15"
              >
                {feature.number}
              </span>

              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-navy/[0.06] text-navy transition-all duration-300 group-hover:bg-emerald-brand group-hover:text-white group-hover:shadow-lg group-hover:shadow-emerald-brand/20">
                <feature.icon size={26} strokeWidth={1.8} />
              </div>

              <h3 className="text-xl font-bold tracking-tight text-navy">
                {feature.title}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-text-muted">
                {feature.description}
              </p>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                <span className="text-xs font-semibold text-emerald-dark">
                  {feature.tag}
                </span>

                <ArrowUpRight
                  size={18}
                  className="text-slate-400 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-emerald-dark"
                />
              </div>

              <div className="absolute bottom-0 left-0 h-1 w-0 bg-emerald-brand transition-all duration-500 group-hover:w-full" />
            </article>
          ))}
        </div>

        {/* Mensagem de fechamento */}
        <div className="mt-12 flex flex-col items-center justify-center gap-3 text-center sm:flex-row">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-brand/10">
            <Compass size={16} className="text-emerald-dark" />
          </span>

          <p className="text-sm font-medium text-slate-600">
            Uma plataforma que transforma informações locais em experiências
            para visitantes.
          </p>
        </div>
      </div>

      <SectionDivider color="var(--color-navy)" />
    </section>
  );
}
