import { useState } from 'react';
import { ArrowLeft, Compass, DoorOpen, LogOut, Menu, X } from 'lucide-react';
import { SectionId, STUDIO_INFO } from '@/src/data/content';

interface NavigationHUDProps {
  activeSection: SectionId;
  isTransitioning: boolean;
  onEnterHouse: () => void;
  onExitToExterior: () => void;
  onBackToOverview: () => void;
  onNavigateSection: (section: SectionId) => void;
}

const SECTION_LABELS: Record<SectionId, string> = {
  exterior: 'Exterior',
  overview: 'Sala principal',
  proyectos: 'Proyectos',
  servicios: 'Servicios',
  nosotros: 'Nosotros',
  contacto: 'Contacto',
};

const QUICK_SECTIONS: { id: SectionId; label: string; hint: string }[] = [
  { id: 'overview', label: 'Sala principal', hint: 'Vista general' },
  { id: 'proyectos', label: 'Proyectos', hint: 'Escritorio de planos' },
  { id: 'servicios', label: 'Servicios', hint: 'Maqueta de estudio' },
  { id: 'nosotros', label: 'Nosotros', hint: 'Biblioteca' },
  { id: 'contacto', label: 'Contacto', hint: 'Teléfono' },
];

export function NavigationHUD({
  activeSection,
  isTransitioning,
  onEnterHouse,
  onExitToExterior,
  onBackToOverview,
  onNavigateSection,
}: NavigationHUDProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const isExterior = activeSection === 'exterior';
  const isHotspotView = !isExterior && activeSection !== 'overview';

  const handleQuickNav = (section: SectionId) => {
    setMenuOpen(false);
    if (section === 'exterior') {
      onExitToExterior();
      return;
    }
    if (isExterior && section === 'overview') {
      onEnterHouse();
      return;
    }
    onNavigateSection(section);
  };

  return (
    <>
      {/* TOP BAR HUD */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-start justify-between gap-4 px-4 py-4 sm:px-8 sm:py-6">
        {/* Brand Wordmark & Current Room Context */}
        <div className="pointer-events-auto flex flex-col">
          <button
            type="button"
            onClick={() => handleQuickNav(isExterior ? 'exterior' : 'overview')}
            disabled={isTransitioning}
            className="text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B85A3A] cursor-pointer"
          >
            <span
              className={`font-serif-display text-xl font-medium tracking-wide transition-colors sm:text-2xl ${
                isExterior ? 'text-[#1B1917]' : 'text-[#F4F1EC] drop-shadow-sm'
              }`}
            >
              {STUDIO_INFO.name}
            </span>
          </button>
          <span
            className={`mt-0.5 text-xs tracking-wide transition-colors ${
              isExterior ? 'text-[#1B1917]/75' : 'text-[#F4F1EC]/75'
            }`}
          >
            {isExterior ? STUDIO_INFO.location : SECTION_LABELS[activeSection]}
          </span>
        </div>

        {/* Right Controls: Volver + Salir al exterior + Discreet Menu Icon */}
        <div className="pointer-events-auto flex items-center gap-2 sm:gap-2.5">
          {isHotspotView && (
            <button
              type="button"
              onClick={onBackToOverview}
              disabled={isTransitioning}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-[#1B1917]/15 bg-[#F4F1EC]/95 px-3.5 py-2 text-xs font-medium text-[#1B1917] shadow-sm transition-colors hover:border-[#B85A3A] hover:text-[#B85A3A] disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Volver</span>
            </button>
          )}

          {!isExterior && (
            <button
              type="button"
              onClick={onExitToExterior}
              disabled={isTransitioning}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-[#F4F1EC]/20 bg-[#1B1917]/88 px-3.5 py-2 text-xs font-medium text-[#F4F1EC] shadow-sm transition-colors hover:border-[#B85A3A] hover:bg-[#1B1917] disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Salir al exterior</span>
              <span className="sm:hidden">Exterior</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Cerrar menú de recorrido' : 'Abrir menú de recorrido'}
            aria-expanded={menuOpen}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center gap-2 rounded-sm border border-[#1B1917]/15 bg-[#F4F1EC]/95 px-3 py-2 text-xs font-medium text-[#1B1917] shadow-sm transition-colors hover:border-[#B85A3A] hover:text-[#B85A3A] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">Índice</span>
          </button>
        </div>
      </header>

      {/* DISCREET QUICK-ACCESS INDEX DRAWER */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 flex justify-end bg-[#1B1917]/40 transition-opacity"
          onClick={() => setMenuOpen(false)}
        >
          <nav
            aria-label="Índice de espacios"
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-xs flex-col justify-between border-l border-[#1B1917]/12 bg-[#F4F1EC] p-6 text-[#1B1917] shadow-2xl sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#1B1917]/10 pb-4">
                <span className="font-serif-display text-xl font-medium">
                  Recorrido del estudio
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Cerrar menú"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-[#1B1917]/70 hover:bg-[#1B1917]/5 hover:text-[#1B1917] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[#7C756C]">
                Selecciona cualquier espacio para trasladar la cámara directamente a su
                sección correspondiente.
              </p>

              <ul className="mt-6 divide-y divide-[#1B1917]/8">
                <li>
                  <button
                    type="button"
                    disabled={isTransitioning}
                    onClick={() => handleQuickNav('exterior')}
                    className={`flex w-full items-center justify-between py-3.5 text-left transition-colors cursor-pointer ${
                      activeSection === 'exterior'
                        ? 'text-[#B85A3A]'
                        : 'text-[#1B1917] hover:text-[#B85A3A]'
                    }`}
                  >
                    <div>
                      <span className="font-serif-display block text-lg font-medium">
                        Exterior · Fachada
                      </span>
                      <span className="text-xs text-[#7C756C]">Acceso principal</span>
                    </div>
                    <DoorOpen className="h-4 w-4 opacity-60" aria-hidden="true" />
                  </button>
                </li>

                {QUICK_SECTIONS.map((item) => {
                  const active = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        disabled={isTransitioning}
                        onClick={() => handleQuickNav(item.id)}
                        className={`flex w-full items-center justify-between py-3.5 text-left transition-colors cursor-pointer ${
                          active ? 'text-[#B85A3A]' : 'text-[#1B1917] hover:text-[#B85A3A]'
                        }`}
                      >
                        <div>
                          <span className="font-serif-display block text-lg font-medium">
                            {item.label}
                          </span>
                          <span className="text-xs text-[#7C756C]">{item.hint}</span>
                        </div>
                        <Compass
                          className={`h-4 w-4 ${active ? 'text-[#B85A3A]' : 'opacity-40'}`}
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="border-t border-[#1B1917]/10 pt-4 text-xs text-[#7C756C]">
              <p>{STUDIO_INFO.tagline}</p>
              <p className="mt-1">{STUDIO_INFO.email}</p>
            </div>
          </nav>
        </div>
      )}

      {/* EXTERIOR HERO CALL TO ACTION (BOTTOM CENTER) */}
      {isExterior && !isTransitioning && (
        <div className="pointer-events-none fixed inset-x-0 bottom-6 z-20 flex flex-col items-center px-4 sm:bottom-8">
          <div className="pointer-events-auto flex flex-col items-center gap-3 rounded-sm border border-[#1B1917]/12 bg-[#F4F1EC]/92 px-6 py-4 text-center shadow-lg">
            <p className="text-xs tracking-[0.14em] uppercase text-[#5C564F]">
              Haz clic en la puerta para entrar
            </p>
            <button
              type="button"
              onClick={onEnterHouse}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-sm bg-[#1B1917] px-5 py-2 text-xs font-medium tracking-wide text-[#F4F1EC] transition-colors hover:bg-[#B85A3A] whitespace-nowrap cursor-pointer"
            >
              <DoorOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Entrar al estudio</span>
            </button>
          </div>
        </div>
      )}

      {/* INTERIOR OVERVIEW BOTTOM QUICK DOCK (UNOBSTRUCTED CENTER) */}
      {activeSection === 'overview' && !isTransitioning && (
        <div className="pointer-events-none fixed inset-x-0 bottom-4 z-20 flex justify-center px-3 sm:bottom-6">
          <div className="pointer-events-auto flex max-w-full items-center gap-1 overflow-x-auto rounded-sm border border-[#1B1917]/12 bg-[#F4F1EC]/94 p-1.5 shadow-lg">
            {QUICK_SECTIONS.filter((s) => s.id !== 'overview').map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigateSection(item.id)}
                className="min-h-[38px] rounded-sm px-3.5 py-1.5 text-xs font-medium text-[#1B1917] transition-colors hover:bg-[#1B1917] hover:text-[#F4F1EC] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
