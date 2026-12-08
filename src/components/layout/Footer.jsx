
import {
  Mail,
  Phone,
  MessageCircle,
  ArrowUpRight,
} from 'lucide-react';

// Ícones das redes sociais em SVG
function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]" aria-hidden="true">
      <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.4-.1-2.6-.1-2.6 0-4.3 1.6-4.3 4.4v2.2H7v3.2h2.9V21h3.6Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]" aria-hidden="true">
      <path d="M23 7.1a3 3 0 0 0-2.1-2.2C19 4.4 12 4.4 12 4.4s-7 0-8.9.5A3 3 0 0 0 1 7.1 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.9 3 3 0 0 0 2.1 2.2c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.2 31 31 0 0 0 .5-4.9 31 31 0 0 0-.5-4.9ZM9.8 15.5v-7l6 3.5-6 3.5Z" />
    </svg>
  );
}

const LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'A plataforma', href: '#plataforma' },
  { label: 'Lojas', href: '#lojas' },
  { label: 'Funcionalidades', href: '#funcionalidades' },
  { label: 'Para municípios', href: '#municipios' },
  { label: 'Planos', href: '#planos' },
  { label: 'Contato', href: '#contato' },
];

const SOCIAL = [
  { name: 'Facebook', icon: FacebookIcon, href: '#' },
  { name: 'Instagram', icon: InstagramIcon, href: '#' },
  { name: 'YouTube', icon: YoutubeIcon, href: '#' },
  {
    name: 'WhatsApp',
    icon: MessageCircle,
    href: 'https://wa.me/5551980487802',
  },
];

export default function Footer() {
  return (
    <footer id="contato" className="relative overflow-hidden bg-navy text-white">
      {/* Elementos decorativos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-emerald-brand/10 blur-[100px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-navy-600/30 blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-8 pt-20 md:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* Identidade SmartTurismo */}
          <div>
            <a
              href="#inicio"
              aria-label="SmartTurismo - O seu guia inteligente"
              className="mb-5 inline-flex items-center gap-2.5"
            >
              <img
                src="/smart-turismo.png"
                alt="Símbolo SmartTurismo"
                className="h-12 w-12 shrink-0 object-contain"
              />

              <div className="flex flex-col leading-tight">
                <span className="text-xl font-extrabold tracking-tight text-white">
                  Smart<span className="text-emerald-brand">Turismo</span>
                </span>

                <span className="mt-1 text-[10px] font-medium tracking-wide text-slate-400">
                  O seu guia inteligente
                </span>
              </div>
            </a>

            <p className="max-w-xs text-sm leading-relaxed text-slate-400">
              Tecnologia para conectar visitantes, destinos e empreendedores,
              valorizando o potencial turístico de cada município.
            </p>
          </div>

          {/* Navegação */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-wider text-white">
              Navegação
            </h3>

            <ul className="space-y-3">
              {LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-slate-400 transition-colors duration-300 hover:text-emerald-brand"
                  >
                    <span>{link.label}</span>

                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato comercial */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-wider text-white">
              Contato comercial
            </h3>

            <div className="space-y-5">
              <a
                href="mailto:ianfraga92@gmail.com"
                className="group flex items-center gap-3 text-sm text-slate-400 transition-colors duration-300 hover:text-emerald-brand"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-emerald-brand transition-colors group-hover:bg-emerald-brand/15">
                  <Mail size={18} />
                </span>

                <span className="break-all">ianfraga92@gmail.com</span>
              </a>

              <a
                href="tel:+5551980487802"
                className="group flex items-center gap-3 text-sm text-slate-400 transition-colors duration-300 hover:text-emerald-brand"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-emerald-brand transition-colors group-hover:bg-emerald-brand/15">
                  <Phone size={18} />
                </span>

                <span>(51) 98048-7802</span>
              </a>

              <a
                href="https://wa.me/5551980487802"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 text-sm text-slate-400 transition-colors duration-300 hover:text-emerald-brand"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-emerald-brand transition-colors group-hover:bg-emerald-brand/15">
                  <MessageCircle size={18} />
                </span>

                <span>Fale pelo WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Redes sociais */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-wider text-white">
              Acompanhe
            </h3>

            <p className="mb-5 text-sm leading-relaxed text-slate-400">
              Acompanhe as novidades e conheça mais sobre o SmartTurismo.
            </p>

            <div className="flex items-center gap-3">
              {SOCIAL.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={social.name}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-brand/40 hover:bg-emerald-brand hover:text-white"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-xs leading-relaxed text-slate-500">
                Uma solução tecnológica para fortalecer o turismo e valorizar
                os destinos locais.
              </p>
            </div>
          </div>
        </div>

        {/* Rodapé inferior */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} SmartTurismo. Todos os direitos reservados.
          </p>

          <p className="text-xs text-slate-500">
            Desenvolvido com{' '}
            <span className="text-emerald-brand">♥</span>
            {' '}para conectar destinos.
          </p>
        </div>
      </div>
    </footer>
  );
}
