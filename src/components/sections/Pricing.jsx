import {
  CreditCard,
  CheckCircle2,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import SectionDivider from '../ui/SectionDivider';

const PLANS = [
  {
    name: 'Licença 6 Meses',
    subtitle: 'Ideal para projetos sazonais e eventos',
    setup: 'R$ 5.000',
    monthly: 'R$ 3.800',
    total: 'R$ 27.800',
    totalLabel: 'no período de 6 meses',
    featured: false,
    features: [
      'Implantação e configuração completa',
      'Carga inicial de 20 locais cadastrados',
      'Treinamento da equipe incluso',
      'Painel administrativo de gestão',
      'App personalizado para o município',
      'Suporte durante toda a vigência',
    ],
    whatsapp:
      'https://wa.me/5551980487802?text=Ol%C3%A1!%20Tenho%20interesse%20na%20Licen%C3%A7a%20de%206%20meses%20do%20SmartTurismo%20para%20meu%20munic%C3%ADpio.',
  },
  {
    name: 'Licença 1 Ano',
    subtitle: 'Para destinos com turismo contínuo',
    setup: 'R$ 5.000',
    monthly: 'R$ 3.500',
    total: 'R$ 47.000',
    totalLabel: 'no período de 12 meses',
    featured: true,
    features: [
      'Implantação e configuração completa',
      'Carga inicial de 30 locais cadastrados',
      'Treinamento da equipe incluso',
      'Painel administrativo de gestão',
      'App personalizado para o município',
      'Suporte durante toda a vigência',
      'Economia de R$ 300 por mês na mensalidade',
    ],
    whatsapp:
      'https://wa.me/5551980487802?text=Ol%C3%A1!%20Tenho%20interesse%20na%20Licen%C3%A7a%20de%201%20ano%20do%20SmartTurismo%20para%20meu%20munic%C3%ADpio.',
  },
];

export default function Pricing() {
  return (
    <section
      id="planos"
      className="relative isolate overflow-hidden bg-surface-soft py-24 md:py-32"
    >
      {/* Elementos decorativos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-10 z-0 h-96 w-96 rounded-full bg-emerald-brand/10 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-10 z-0 h-80 w-80 rounded-full bg-navy/5 blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        {/* Cabeçalho */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-brand/20 bg-white/90 px-4 py-2 shadow-sm">
            <CreditCard size={15} className="text-emerald-dark" />
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-navy">
              Planos e licenças
            </span>
          </div>

          <SectionTitle>
            Escolha o plano ideal para o{' '}
            <highlight>seu município.</highlight>
          </SectionTitle>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-text-muted md:text-lg">
            Modelos de licença pensados para prefeituras que querem
            profissionalizar o turismo local com tecnologia, suporte e
            gestão simplificada.
          </p>
        </div>

        {/* Cards de planos */}
        <div className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-8 lg:grid-cols-2">
          {PLANS.map((plan) => (
            <article
              key={plan.name}
              className={`group relative flex flex-col overflow-hidden rounded-3xl p-8 transition-all duration-300 md:p-10 ${
                plan.featured
                  ? 'border-2 border-emerald-brand/50 bg-white shadow-[0_20px_60px_rgba(16,185,129,0.18)] hover:-translate-y-2 hover:shadow-[0_28px_70px_rgba(16,185,129,0.25)] lg:scale-[1.03]'
                  : 'border border-slate-200 bg-white/95 shadow-[0_8px_30px_rgba(7,27,66,0.08)] hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(7,27,66,0.12)]'
              }`}
            >
              {/* Badge "Mais vantajoso" */}
              {plan.featured && (
                <div className="absolute right-6 top-6 inline-flex animate-badge-pulse items-center gap-1.5 rounded-full bg-emerald-brand px-4 py-2 shadow-lg">
                  <Sparkles size={13} className="text-white" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                    Mais vantajoso
                  </span>
                </div>
              )}

              {/* Nome do plano */}
              <h3 className="text-xl font-extrabold tracking-tight text-navy">
                {plan.name}
              </h3>
              <p className="mt-1 text-sm text-text-muted">{plan.subtitle}</p>

              {/* Preços */}
              <div className="mt-7">
                <div className="flex items-end gap-2">
                  <span className="text-4xl font-black tracking-tight text-navy md:text-5xl">
                    {plan.monthly}
                  </span>
                  <span className="pb-1.5 text-sm font-medium text-text-muted">
                    /mês
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                  <span className="text-text-muted">
                    +{' '}
                    <strong className="font-bold text-navy">
                      {plan.setup}
                    </strong>{' '}
                    de implantação
                  </span>
                  <span className="h-1 w-1 rounded-full bg-slate-300" />
                  <span className="text-text-muted">
                    Total: <strong className="font-bold text-navy">{plan.total}</strong>{' '}
                    <span className="text-xs">({plan.totalLabel})</span>
                  </span>
                </div>
              </div>

              {/* Features */}
              <ul className="mt-8 flex-1 space-y-3.5 border-t border-slate-100 pt-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <CheckCircle2
                      size={18}
                      className={`mt-0.5 shrink-0 ${
                        plan.featured ? 'text-emerald-brand' : 'text-emerald-dark'
                      }`}
                    />
                    <span className="text-sm leading-relaxed text-slate-600">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href={plan.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-semibold transition-all duration-300 ${
                  plan.featured
                    ? 'bg-gradient-to-br from-[#34D399] via-emerald-brand to-emerald-dark text-white shadow-[0_2px_0_#047857,0_8px_20px_rgba(16,185,129,0.3)] hover:-translate-y-0.5 hover:shadow-[0_3px_0_#047857,0_12px_28px_rgba(16,185,129,0.4)]'
                    : 'border-2 border-navy/15 text-navy hover:border-emerald-brand/50 hover:bg-emerald-brand/5 hover:text-emerald-dark'
                }`}
              >
                Solicitar {plan.name}
                <ArrowRight size={16} />
              </a>
            </article>
          ))}
        </div>

        {/* Nota de rodapé */}
        <p className="mx-auto mt-10 max-w-2xl text-center text-xs leading-relaxed text-slate-500">
          Valores destinados a municípios. A implantação inclui configuração
          do app, carga inicial de locais, treinamento da equipe e ativação
          do painel administrativo. Renovação e ampliação de carga mediante
          consulta.
        </p>
      </div>

      <SectionDivider color="var(--color-navy)" />
    </section>
  );
}