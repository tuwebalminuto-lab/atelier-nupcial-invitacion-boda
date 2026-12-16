import React from 'react';
import { SlidersHorizontal, X, Smartphone, Maximize2, RotateCcw, EyeOff, Eye } from 'lucide-react';
import { THEMES } from '../data/themes';
import { ThemeId, ThemePalette, ViewportMode, WeddingConfig } from '../types/wedding';

interface StyleCustomizerProps {
  config: WeddingConfig;
  theme: ThemePalette;
  viewportMode: ViewportMode;
  isOpen: boolean;
  isHidden: boolean;
  onToggleOpen: () => void;
  onToggleHidden: () => void;
  onChangeConfig: (next: Partial<WeddingConfig>) => void;
  onChangeViewportMode: (mode: ViewportMode) => void;
  onReplayEnvelope: () => void;
}

export const StyleCustomizer: React.FC<StyleCustomizerProps> = ({
  config,
  theme,
  viewportMode,
  isOpen,
  isHidden,
  onToggleOpen,
  onToggleHidden,
  onChangeConfig,
  onChangeViewportMode,
  onReplayEnvelope,
}) => {
  if (isHidden) {
    return (
      <button
        type="button"
        onClick={onToggleHidden}
        aria-label="Mostrar controles de personalización"
        title="Mostrar controles de personalización"
        className="fixed bottom-4 right-4 z-50 w-11 h-11 rounded-full flex items-center justify-center opacity-40 hover:opacity-100 transition-opacity duration-200 cursor-pointer shadow-sm"
        style={{
          backgroundColor: theme.surfaceElevated,
          color: theme.text,
          border: `1px solid ${theme.border}`,
        }}
      >
        <Eye className="w-4 h-4" />
      </button>
    );
  }

  return (
    <>
      {/* Discrete floating trigger button */}
      {!isOpen && (
        <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleOpen}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 text-xs font-medium tracking-wide shadow-lg transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] cursor-pointer whitespace-nowrap"
            style={{
              backgroundColor: theme.text,
              color: theme.canvas,
              border: `1px solid ${theme.border}`,
            }}
          >
            <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
            <span>Personalizar / Estilos</span>
          </button>
        </div>
      )}

      {/* Backdrop when drawer is open */}
      {isOpen && (
        <div
          onClick={onToggleOpen}
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] transition-opacity"
          aria-hidden="true"
        />
      )}

      {/* Slide-over drawer (desktop) / Bottom sheet (mobile) */}
      <aside
        aria-label="Configurador de estilo en vivo"
        className={`fixed z-50 transition-transform duration-300 overflow-y-auto ${
          isOpen
            ? 'translate-y-0 sm:translate-x-0'
            : 'translate-y-full sm:translate-y-0 sm:translate-x-full pointer-events-none'
        } bottom-0 left-0 right-0 max-h-[85dvh] rounded-t-2xl sm:rounded-none sm:top-0 sm:left-auto sm:w-[390px] sm:max-h-none`}
        style={{
          backgroundColor: theme.surfaceElevated,
          color: theme.text,
          borderLeft: `1px solid ${theme.border}`,
          borderTop: `1px solid ${theme.border}`,
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Mobile grab handle */}
        <div className="sm:hidden flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 rounded-full opacity-25" style={{ backgroundColor: theme.text }} />
        </div>

        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 pb-4" style={{ borderBottom: `1px solid ${theme.border}` }}>
            <div>
              <p className="text-xs uppercase tracking-[0.16em]" style={{ color: theme.textMuted }}>
                Estudio en vivo
              </p>
              <h2 className="font-editorial text-2xl font-medium mt-0.5">
                Personalizar invitación
              </h2>
            </div>
            <button
              type="button"
              onClick={onToggleOpen}
              aria-label="Cerrar panel de estilos"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center hover:opacity-70 transition-opacity cursor-pointer"
              style={{ color: theme.text }}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Viewport preview switch (hidden on narrow mobile where viewport is already mobile) */}
          <div className="hidden md:block space-y-2.5">
            <label className="block text-xs font-medium uppercase tracking-[0.12em]" style={{ color: theme.textMuted }}>
              Formato de vista previa
            </label>
            <div
              className="grid grid-cols-2 p-1 gap-1"
              style={{ backgroundColor: theme.surface, border: `1px solid ${theme.border}` }}
            >
              <button
                type="button"
                onClick={() => onChangeViewportMode('fullscreen')}
                className="flex items-center justify-center gap-2 min-h-[40px] px-3 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                style={{
                  backgroundColor: viewportMode === 'fullscreen' ? theme.text : 'transparent',
                  color: viewportMode === 'fullscreen' ? theme.canvas : theme.textMuted,
                }}
              >
                <Maximize2 className="w-3.5 h-3.5 shrink-0" />
                <span>Pantalla completa</span>
              </button>
              <button
                type="button"
                onClick={() => onChangeViewportMode('mobile')}
                className="flex items-center justify-center gap-2 min-h-[40px] px-3 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                style={{
                  backgroundColor: viewportMode === 'mobile' ? theme.text : 'transparent',
                  color: viewportMode === 'mobile' ? theme.canvas : theme.textMuted,
                }}
              >
                <Smartphone className="w-3.5 h-3.5 shrink-0" />
                <span>Móvil (9:16)</span>
              </button>
            </div>
          </div>

          {/* Palette selector */}
          <div className="space-y-3">
            <label className="block text-xs font-medium uppercase tracking-[0.12em]" style={{ color: theme.textMuted }}>
              Paleta y estética
            </label>
            <div className="grid grid-cols-1 gap-2.5">
              {(Object.keys(THEMES) as ThemeId[]).map((id) => {
                const item = THEMES[id];
                const active = config.themeId === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onChangeConfig({ themeId: id })}
                    className="w-full text-left p-3.5 flex items-center justify-between gap-3 transition-all cursor-pointer"
                    style={{
                      backgroundColor: active ? theme.surface : 'transparent',
                      border: active ? `1.5px solid ${theme.accent}` : `1px solid ${theme.border}`,
                    }}
                  >
                    <div className="min-w-0">
                      <p className="font-editorial text-base font-medium leading-tight truncate">
                        {item.name}
                      </p>
                      <p className="text-xs mt-0.5 truncate" style={{ color: theme.textMuted }}>
                        {item.subtitle}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
                      {item.swatches.map((hex, i) => (
                        <span
                          key={i}
                          className="w-4 h-4 rounded-full"
                          style={{
                            backgroundColor: hex,
                            border: '1px solid rgba(128,128,128,0.28)',
                          }}
                        />
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Couple & Event fields */}
          <div className="space-y-4 pt-2" style={{ borderTop: `1px solid ${theme.border}` }}>
            <label className="block text-xs font-medium uppercase tracking-[0.12em]" style={{ color: theme.textMuted }}>
              Datos de la pareja
            </label>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs mb-1" style={{ color: theme.textMuted }}>
                  Novia / Pareja 1
                </label>
                <input
                  type="text"
                  value={config.brideName}
                  onChange={(e) => onChangeConfig({ brideName: e.target.value })}
                  className="w-full min-h-[42px] px-3 py-2 text-sm bg-transparent focus:outline-none"
                  style={{ border: `1px solid ${theme.border}`, color: theme.text }}
                />
              </div>
              <div>
                <label className="block text-xs mb-1" style={{ color: theme.textMuted }}>
                  Novio / Pareja 2
                </label>
                <input
                  type="text"
                  value={config.groomName}
                  onChange={(e) => onChangeConfig({ groomName: e.target.value })}
                  className="w-full min-h-[42px] px-3 py-2 text-sm bg-transparent focus:outline-none"
                  style={{ border: `1px solid ${theme.border}`, color: theme.text }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs mb-1" style={{ color: theme.textMuted }}>
                  Fecha del enlace
                </label>
                <input
                  type="date"
                  value={config.weddingDate}
                  onChange={(e) => onChangeConfig({ weddingDate: e.target.value })}
                  className="w-full min-h-[42px] px-3 py-2 text-sm bg-transparent focus:outline-none"
                  style={{ border: `1px solid ${theme.border}`, color: theme.text }}
                />
              </div>
              <div>
                <label className="block text-xs mb-1" style={{ color: theme.textMuted }}>
                  Hora ceremonia
                </label>
                <input
                  type="time"
                  value={config.ceremonyTime}
                  onChange={(e) => onChangeConfig({ ceremonyTime: e.target.value })}
                  className="w-full min-h-[42px] px-3 py-2 text-sm bg-transparent focus:outline-none"
                  style={{ border: `1px solid ${theme.border}`, color: theme.text }}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs mb-1" style={{ color: theme.textMuted }}>
                Finca o espacio
              </label>
              <input
                type="text"
                value={config.estateName}
                onChange={(e) => onChangeConfig({ estateName: e.target.value })}
                className="w-full min-h-[42px] px-3 py-2 text-sm bg-transparent focus:outline-none"
                style={{ border: `1px solid ${theme.border}`, color: theme.text }}
              />
            </div>

            <div>
              <label className="block text-xs mb-1" style={{ color: theme.textMuted }}>
                Ciudad / Destino
              </label>
              <input
                type="text"
                value={config.cityName}
                onChange={(e) => onChangeConfig({ cityName: e.target.value })}
                className="w-full min-h-[42px] px-3 py-2 text-sm bg-transparent focus:outline-none"
                style={{ border: `1px solid ${theme.border}`, color: theme.text }}
              />
            </div>
          </div>

          {/* Presentation utility actions */}
          <div className="pt-4 space-y-2.5" style={{ borderTop: `1px solid ${theme.border}` }}>
            <button
              type="button"
              onClick={() => {
                onReplayEnvelope();
                onToggleOpen();
              }}
              className="w-full flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-xs font-medium cursor-pointer transition-opacity hover:opacity-80"
              style={{
                border: `1px solid ${theme.border}`,
                color: theme.text,
              }}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Repetir apertura del sobre</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onToggleHidden();
                onToggleOpen();
              }}
              className="w-full flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-xs font-medium cursor-pointer transition-opacity hover:opacity-80"
              style={{
                color: theme.textMuted,
              }}
            >
              <EyeOff className="w-3.5 h-3.5" />
              <span>Ocultar controles (vista limpia)</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
