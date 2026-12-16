import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  DEFAULT_WEDDING_CONFIG,
  INITIAL_DEMO_RSVPS,
  THEMES,
} from './data/themes';
import { RsvpSubmission, ViewportMode, WeddingConfig } from './types/wedding';
import { ambientAudio } from './utils/ambientAudio';
import { EnvelopeWelcome } from './components/EnvelopeWelcome';
import { InvitationContent } from './components/InvitationContent';
import { StyleCustomizer } from './components/StyleCustomizer';

const CONFIG_STORAGE_KEY = 'atelier_wedding_config_v1';
const RSVP_STORAGE_KEY = 'atelier_wedding_rsvps_v1';

export default function App() {
  const [config, setConfig] = useState<WeddingConfig>(() => {
    try {
      const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
      if (raw) {
        return { ...DEFAULT_WEDDING_CONFIG, ...JSON.parse(raw) };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_WEDDING_CONFIG;
  });

  const [rsvps, setRsvps] = useState<RsvpSubmission[]>(() => {
    try {
      const raw = localStorage.getItem(RSVP_STORAGE_KEY);
      if (raw) {
        return JSON.parse(raw) as RsvpSubmission[];
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_DEMO_RSVPS;
  });

  const [isOpened, setIsOpened] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [viewportMode, setViewportMode] = useState<ViewportMode>('fullscreen');
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [controlsHidden, setControlsHidden] = useState(false);

  const theme = THEMES[config.themeId] || THEMES.classic;

  useEffect(() => {
    try {
      localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
    } catch {
      // ignore
    }
  }, [config]);

  useEffect(() => {
    try {
      localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(rsvps));
    } catch {
      // ignore
    }
  }, [rsvps]);

  useEffect(() => {
    document.title = `${config.brideName} & ${config.groomName} · Invitación de Boda Digital`;
  }, [config.brideName, config.groomName]);

  useEffect(() => {
    return () => {
      ambientAudio.stop();
    };
  }, []);

  const handleToggleAudio = () => {
    const nextState = ambientAudio.toggle();
    setIsPlayingAudio(nextState);
  };

  const handleUpdateConfig = (patch: Partial<WeddingConfig>) => {
    setConfig((prev) => ({ ...prev, ...patch }));
  };

  const handleAddRsvp = (entry: Omit<RsvpSubmission, 'id' | 'createdAt'>) => {
    const next: RsvpSubmission = {
      ...entry,
      id: `rsvp-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setRsvps((prev) => [next, ...prev]);
  };

  const handleDeleteRsvp = (id: string) => {
    setRsvps((prev) => prev.filter((item) => item.id !== id));
  };

  const isFrameMode = viewportMode === 'mobile';

  const invitationSurface = (
    <AnimatePresence mode="wait">
      {!isOpened ? (
        <motion.div
          key="envelope"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className={isFrameMode ? 'h-full' : 'min-h-[100dvh]'}
        >
          <EnvelopeWelcome
            config={config}
            theme={theme}
            isPlayingAudio={isPlayingAudio}
            onToggleAudio={handleToggleAudio}
            onOpen={() => setIsOpened(true)}
            isFrameMode={isFrameMode}
          />
        </motion.div>
      ) : (
        <motion.div
          key="invitation"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <InvitationContent
            config={config}
            theme={theme}
            isPlayingAudio={isPlayingAudio}
            onToggleAudio={handleToggleAudio}
            rsvps={rsvps}
            onAddRsvp={handleAddRsvp}
            onDeleteRsvp={handleDeleteRsvp}
            isFrameMode={isFrameMode}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <div
      className="min-h-[100dvh] w-full transition-colors duration-300"
      style={{
        backgroundColor: isFrameMode ? (theme.isDark ? '#0B0B0B' : '#EAE4DA') : theme.canvas,
      }}
    >
      {isFrameMode ? (
        <div className="min-h-[100dvh] w-full flex flex-col items-center justify-center py-6 px-4">
          {/* Realistic 9:16 Smartphone Studio Preview Frame */}
          <div
            className="relative w-full max-w-[396px] h-[min(850px,calc(100dvh-3rem))] rounded-[42px] p-2.5 shadow-2xl flex flex-col"
            style={{
              backgroundColor: theme.isDark ? '#242424' : '#1E1D1C',
              border: '1px solid rgba(255,255,255,0.12)',
            }}
          >
            {/* Subtle speaker notch */}
            <div className="mx-auto mt-1 mb-2 w-24 h-1.5 rounded-full bg-white/15 shrink-0" aria-hidden="true" />
            <div
              className="flex-1 w-full rounded-[32px] overflow-y-auto overflow-x-hidden preview-scroll"
              style={{ backgroundColor: theme.canvas }}
            >
              {invitationSurface}
            </div>
          </div>
          <p className="mt-3 text-xs tracking-wide opacity-65" style={{ color: theme.text }}>
            Vista previa móvil (9:16) · {config.brideName} &amp; {config.groomName}
          </p>
        </div>
      ) : (
        invitationSurface
      )}

      <StyleCustomizer
        config={config}
        theme={theme}
        viewportMode={viewportMode}
        isOpen={customizerOpen}
        isHidden={controlsHidden}
        onToggleOpen={() => setCustomizerOpen((prev) => !prev)}
        onToggleHidden={() => setControlsHidden((prev) => !prev)}
        onChangeConfig={handleUpdateConfig}
        onChangeViewportMode={setViewportMode}
        onReplayEnvelope={() => setIsOpened(false)}
      />
    </div>
  );
}
