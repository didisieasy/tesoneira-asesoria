"use client";

import { useState } from "react";

/** Enlaces de navegación principal */
const navLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#servizos", label: "Servizos" },
  { href: "#empregabilidade", label: "Empregabilidade" },
  { href: "#recursos", label: "Recursos" },
  { href: "#contacto", label: "Contacto" },
];

/**
 * Cabeceira fixa con logo, menú responsive e CTA destacado.
 */
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur-sm">
      <div className="section-container">
        <div className="flex h-16 items-center justify-between lg:h-20">
          {/* Logo textual */}
{/* Logo */}
<a href="#inicio" className="flex items-center">
  <img
    src="/images/logo.png"
    alt="Tesoneira Asesoría"
    className="h-12 w-auto lg:h-16"
  />
</a>

          {/* Menú escritorio */}
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegación principal">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-600 transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA + botón móbil */}
          <div className="flex items-center gap-3">
            <a href="#contacto" className="btn-accent hidden text-sm sm:inline-flex">
              Solicitar asesoramento
            </a>

            <button
              type="button"
              className="inline-flex items-center justify-center rounded-lg p-2 text-primary lg:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Pechar menú" : "Abrir menú"}
            >
              {menuOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Menú móbil desplegable */}
        {menuOpen && (
          <nav
            className="border-t border-gray-100 py-4 lg:hidden"
            aria-label="Navegación móbil"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-surface-muted hover:text-primary"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contacto"
                onClick={handleNavClick}
                className="btn-accent mt-2 text-center text-sm"
              >
                Solicitar asesoramento
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
