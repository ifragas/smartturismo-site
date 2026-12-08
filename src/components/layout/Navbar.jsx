
import { useState } from 'react';
import { Building2, Menu, X } from 'lucide-react';
import Button from '../ui/Button';

const LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'A plataforma', href: '#plataforma' },
  { label: 'Lojas', href: '#lojas' },
  { label: 'Funcionalidades', href: '#funcionalidades' },
  { label: 'Para municípios', href: '#municipios' },
  { label: 'Planos', href: '#planos' },
  { label: 'Contato', href: '#contato' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('#inicio');

  const handleNavigation = (href) => {
    setActiveLink(href);
    setOpen(false);
  };

  const linkClasses = (href) => `
    relative inline-flex items-center
    text-sm font-semibold text-navy
    transition-colors duration-300
    after:absolute after:-bottom-2 after:left-0
    after:h-[3px] after:w-full after:origin-left
    after:rounded-full after:bg-emerald-brand
    after:transition-transform after:duration-300
    ${activeLink === href
      ? 'after:scale-x-100'
      : 'after:scale-x-0 hover:after:scale-x-100'}
  `;

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-slate-100 bg-white/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 md:px-8">

        {/* Logo + identidade */}
<a
  href="#inicio"
  onClick={() => handleNavigation('#inicio')}
  aria-label="SmartTurismo - Página inicial"
  className="flex shrink-0 items-center gap-2.5"
>
  <img
    src="/smart-turismo.png"
    alt="Símbolo SmartTurismo"
    className="h-11 w-11 shrink-0 object-contain"
  />

  <div className="leading-tight">
    <span className="text-xl font-extrabold text-navy">
      Smart<span className="text-emerald-brand">Turismo</span>
    </span>
    <p className="text-[10px] font-medium text-slate-500">
      O seu guia inteligente
    </p>
  </div>
</a>

        {/* Links desktop */}
        <nav className="hidden items-center gap-7 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => handleNavigation(link.href)}
              aria-current={
                activeLink === link.href ? 'location' : undefined
              }
              className={linkClasses(link.href)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Botão desktop */}
        <div className="hidden lg:block">
          <Button
            variant="primary"
            icon={Building2}
            href="#municipios"
          >
            Leve para sua cidade
          </Button>
        </div>

        {/* Botão do menu mobile */}
        <button
          type="button"
          className="rounded-lg p-2 text-navy transition-colors hover:bg-slate-100 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Menu mobile */}
      {open && (
        <div className="space-y-4 border-t border-slate-100 bg-white px-5 py-5 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-4">
            {LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => handleNavigation(link.href)}
                aria-current={
                  activeLink === link.href ? 'location' : undefined
                }
                className={`
                  ${linkClasses(link.href)}
                  w-fit py-1
                `}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="border-t border-slate-100 pt-4">
            <Button
              variant="primary"
              icon={Building2}
              href="#municipios"
              className="w-full justify-center"
              onClick={() => setOpen(false)}
            >
              Leve para sua cidade
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
