
import {
  Building2,
  MapPin,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

import Button from '../ui/Button';
import SectionDivider from '../ui/SectionDivider';

export default function CtaMunicipios() {
  return (
    <section
      id="municipios"
      className="relative isolate overflow-hidden bg-navy py-28 md:py-36"
    >
      {/* Imagem de fundo */}
      <div className="absolute inset-0 z-0">
        <img
          src="/bg-cta.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-full scale-105 object-cover object-center"
          loading="lazy"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/65" />

        <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-navy/20" />

        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 75% 50%, rgba(16,185,129,0.18), transparent 45%)',
          }}
        />
      </div>

      {/* Elementos decorativos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 hidden h-[500px] w-[500px] -translate-y-1/2 rounded-full border border-white/10 lg:block"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 top-1/2 hidden h-[380px] w-[380px] -translate-y-1/2 rounded-full border border-white/10 lg:block"
      />

      {/* Ícone de localização */}
      <div className="pointer-events-none absolute right-20 top-1/2 hidden -translate-y-1/2 lg:block">
        <div className="relative animate-float">
          <div className="absolute inset-0 scale-150 rounded-full bg-emerald-brand/10 blur-3xl" />

          <MapPin
            size={190}
            strokeWidth={0.8}
            className="relative text-white/20"
          />

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-emerald-brand shadow-[0_0_35px_rgba(16,185,129,0.65)]">
              <div className="absolute inset-0 animate-ping rounded-full bg-emerald-brand/40" />
              <MapPin size={23} className="relative text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-3xl">

          {/* Identificação */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-brand/30 bg-emerald-brand/10 px-4 py-2 backdrop-blur-sm">
            <Building2 size={15} className="text-emerald-brand" />

            <span className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-300">
              Seu município conectado ao turismo
            </span>
          </div>

          {/* Título */}
          <h2 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Leve o SmartTurismo para o seu{' '}
            <span className="underline-brand text-emerald-brand">
              município.
            </span>
          </h2>

          {/* Descrição */}
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg md:text-xl">
            Transforme a maneira como sua cidade apresenta seus atrativos,
            conecta visitantes aos empreendedores locais e promove suas
            experiências turísticas. Uma plataforma digital pensada para
            valorizar o potencial de cada município.
          </p>

          {/* Diferenciais */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-6">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-200">
              <CheckCircle2 size={17} className="shrink-0 text-emerald-brand" />
              Plataforma personalizável
            </div>

            <div className="flex items-center gap-2 text-sm font-medium text-slate-200">
              <CheckCircle2 size={17} className="shrink-0 text-emerald-brand" />
              Gestão de conteúdo simplificada
            </div>

            <div className="flex items-center gap-2 text-sm font-medium text-slate-200">
              <CheckCircle2 size={17} className="shrink-0 text-emerald-brand" />
              Valorização do turismo local
            </div>
          </div>

          {/* Botão */}
<div className="mt-10">
  <a
    href="https://wa.me/5551980487802?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20uma%20apresenta%C3%A7%C3%A3o%20do%20SmartTurismo%20para%20o%20meu%20munic%C3%ADpio."
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-2 rounded-full bg-emerald-brand px-8 py-4 text-base font-semibold text-white shadow-[0_12px_35px_rgba(16,185,129,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(16,185,129,0.35)] hover:bg-emerald-dark"
  >
    <Building2 size={18} strokeWidth={2.5} />
    Solicitar uma apresentação
  </a>
</div>

          <p className="mt-5 flex items-center gap-2 text-xs text-slate-400">
            Conheça uma nova maneira de desenvolver o turismo do seu município.
            <ArrowRight size={14} className="text-emerald-brand" />
          </p>
        </div>
      </div>

      <SectionDivider color="var(--color-navy)" />
    </section>
  );
}
