
import { Play, Building2, ShieldCheck } from 'lucide-react';
import Button from '../ui/Button';
import SectionDivider from '../ui/SectionDivider';

function PhoneMockup({ screenImage, alt, className = '' }) {
  return (
    <div className={`relative ${className}`}>
      {/* Estrutura externa do aparelho */}
      <div className="relative rounded-[2.5rem] border-[3px] border-slate-700 bg-slate-900 p-2 shadow-2xl sm:rounded-[3rem] sm:p-3">
        {/* Botões laterais */}
        <div className="absolute -left-[5px] top-20 h-8 w-[3px] rounded-l bg-slate-600 sm:top-24 sm:h-10" />
        <div className="absolute -left-[5px] top-32 h-10 w-[3px] rounded-l bg-slate-600 sm:top-36" />
        <div className="absolute -right-[5px] top-28 h-12 w-[3px] rounded-r bg-slate-600" />

        {/* Tela */}
        <div className="relative overflow-hidden rounded-[2rem] bg-black sm:rounded-[2.2rem]">
          {/* Câmera e alto-falante */}
          <div className="absolute left-1/2 top-0 z-20 flex h-5 w-20 -translate-x-1/2 items-center justify-center gap-2 rounded-b-xl bg-black sm:h-6 sm:w-24">
            <div className="h-1.5 w-1.5 rounded-full bg-slate-700" />
            <div className="h-1.5 w-8 rounded-full bg-slate-800" />
          </div>

          <img
            src={screenImage}
            alt={alt}
            className="aspect-[9/19.5] h-full w-full object-cover"
            loading="eager"
          />

          {/* Reflexo sutil */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent" />
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[90vh] items-center overflow-hidden bg-navy pb-20 pt-28 sm:pt-32 lg:pb-24"
    >
      {/* Imagem de fundo */}
      <div className="absolute inset-0">
        <img
          src="/hero-city.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-center"
        />

        {/* Camada de contraste */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-navy/75" />

        {/* Iluminação ambiental */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 78% 48%, rgba(16,185,129,0.16), transparent 42%)',
          }}
        />

        {/* Escurecimento inferior */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy/45 via-transparent to-navy/20" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-8 xl:gap-12">

          {/* Conteúdo textual */}
          <div className="max-w-2xl text-white">
            {/* Identificação da plataforma */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-brand/30 bg-emerald-brand/10 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-emerald-brand shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-emerald-300">
                Tecnologia para o turismo
              </span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl xl:text-[3.65rem]">
              O turismo da sua cidade merece estar conectado ao{' '}
              <span className="underline-brand text-emerald-brand">
                futuro.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Uma plataforma inteligente que conecta visitantes, destinos e
              empreendedores em um só lugar, valorizando o potencial turístico
              de cada município.
            </p>

            {/* Botões de ação */}
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <Button
                variant="primary"
                icon={Play}
                href="#plataforma"
              >
                Conheça a plataforma
              </Button>

              <Button
                variant="outline"
                icon={Building2}
                href="#municipios"
              >
                Solução para municípios
              </Button>
            </div>

            {/* Mensagem institucional */}
            <div className="mt-9 flex max-w-xl items-start gap-3 border-t border-white/15 pt-6">
              <ShieldCheck
                size={21}
                className="mt-0.5 shrink-0 text-emerald-brand"
              />

              <p className="text-sm leading-relaxed text-slate-300">
                Tecnologia para valorizar destinos, fortalecer o turismo local
                e aproximar pessoas de novas experiências.
              </p>
            </div>
          </div>

          {/* Mockups dos aplicativos */}
          <div className="relative mx-auto w-full max-w-[570px] lg:ml-auto lg:mr-0">
            {/* Iluminação atrás dos celulares */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[75%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-brand/10 blur-[90px]" />

            <div
              className="relative flex items-center justify-center gap-3 sm:gap-6 lg:gap-4 xl:gap-7"
              style={{ perspective: '1500px' }}
            >
              {/* Primeiro celular */}
              <div
                className="phone-wrapper group relative z-10 w-[43%] max-w-[225px]"
                style={{
                  transform: 'rotateY(16deg) rotateZ(-5deg)',
                  transformStyle: 'preserve-3d',
                  transition: 'transform 0.7s ease',
                }}
              >
                <div className="phone-glow" />

                <div className="transition-transform duration-700 ease-out group-hover:-translate-y-3 group-hover:scale-[1.04]">
                  <PhoneMockup
                    screenImage="/mockup-explore.jpg"
                    alt="Tela de exploração de destinos do aplicativo SmartTurismo"
                  />
                </div>
              </div>

              {/* Segundo celular */}
              <div
                className="phone-wrapper group relative z-20 w-[43%] max-w-[225px]"
                style={{
                  transform: 'rotateY(-10deg) rotateZ(4deg) translateY(28px)',
                  transformStyle: 'preserve-3d',
                  transition: 'transform 0.7s ease',
                }}
              >
                <div className="phone-glow" />

                <div className="transition-transform duration-700 ease-out group-hover:-translate-y-3 group-hover:scale-[1.04]">
                  <PhoneMockup
                    screenImage="/mockup-map.jpg"
                    alt="Tela do mapa turístico do aplicativo SmartTurismo"
                  />
                </div>
              </div>
            </div>

            {/* Elemento decorativo inferior */}
            <div className="pointer-events-none absolute -bottom-10 left-1/2 h-20 w-3/4 -translate-x-1/2 rounded-full bg-emerald-brand/10 blur-3xl" />
          </div>
        </div>
      </div>

      {/* Transição para a próxima seção */}
      <SectionDivider color="var(--color-emerald-brand)" accent />
    </section>
  );
}
