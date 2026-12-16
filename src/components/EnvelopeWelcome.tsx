import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Volume2, VolumeX } from 'lucide-react';
import { ThemePalette, WeddingConfig } from '../types/wedding';
import {
  CoastalVillageIllustration,
  FlapInnerLiner,
  FlapOuterPaper,
  FlapUpperHeader,
  FrayedSilkRibbon,
} from './MediterraneanArtwork';
import { HeroCoastalBackdrop } from './EditorialIllustrations';

interface EnvelopeWelcomeProps {
  config: WeddingConfig;
  theme: ThemePalette;
  isPlayingAudio: boolean;
  onToggleAudio: () => void;
  onOpen: () => void;
  isFrameMode?: boolean;
}

type OpenStage = 'closed' | 'untying' | 'opening' | 'revealing';

function parseWeddingParts(dateStr: string) {
  const [y, m, d] = (dateStr || '2027-06-19').split('-').map(Number);
  const date = new Date(y || 2027, (m || 6) - 1, d || 19);
  const month = new Intl.DateTimeFormat('es-ES', { month: 'long' }).format(date).toUpperCase();
  const weekday = new Intl.DateTimeFormat('es-ES', { weekday: 'long' }).format(date).toUpperCase();
  return { day: d || 19, month, weekday };
}

export const EnvelopeWelcome: React.FC<EnvelopeWelcomeProps> = ({
  config,
  theme,
  isPlayingAudio,
  onToggleAudio,
  onOpen,
  isFrameMode = false,
}) => {
  const [stage, setStage] = useState<OpenStage>('closed');
  const [flapBehindCard, setFlapBehindCard] = useState(false);

  const { day, month, weekday } = parseWeddingParts(config.weddingDate);

  const handleOpen = () => {
    if (stage !== 'closed') return;
    // Matches 00:21 -> 00:30 / 00:38 -> 00:44 choreography
    setStage('untying');
    window.setTimeout(() => setStage('opening'), 320);
    window.setTimeout(() => setFlapBehindCard(true), 680);
    window.setTimeout(() => setStage('revealing'), 1050);
    window.setTimeout(() => onOpen(), 1850);
  };

  const isUntyingOrBeyond = stage !== 'closed';
  const isFlapOpen = stage === 'opening' || stage === 'revealing';
  const isRevealing = stage === 'revealing';

  return (
    <div
      className={`relative w-full overflow-hidden flex items-center justify-center select-none ${
        isFrameMode ? 'h-full' : 'min-h-[100dvh]'
      }`}
      style={{
        backgroundColor: theme.isDark ? '#141414' : '#E8E0D6',
      }}
    >
      <div
        className={`relative w-full overflow-hidden ${
          isFrameMode
            ? 'h-full'
            : 'h-[100dvh] sm:max-w-[460px] sm:h-[min(860px,calc(100dvh-2.5rem))] sm:rounded-[28px] sm:shadow-2xl'
        }`}
        style={{
          backgroundColor: '#F3EFEA',
          perspective: '1300px',
        }}
      >
        {/* LAYER 0A: Stationary Upper Cotton Paper Header (0..26%) + Shaded Envelope Cavity */}
        <div className="absolute top-0 left-0 right-0 h-[26%] z-[1]">
          <FlapUpperHeader />
        </div>

        <div
          className="absolute left-0 right-0 bottom-0 z-[1]"
          style={{
            top: '25%',
            background:
              'linear-gradient(180deg, #9B877C 0%, #B8A69C 34%, #D2C3BA 65%, #EAE0D9 100%)',
            boxShadow: 'inset 0 18px 28px -12px rgba(35, 22, 18, 0.35)',
          }}
        />

        {/* LAYER 0B: Seamless Hero Coastal Sky & Stone Villa fading in as card emerges (matches 00:42 -> 00:44) */}
        <motion.div
          initial={false}
          animate={{ opacity: isRevealing ? 1 : 0 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 z-[6] pointer-events-none"
        >
          <HeroCoastalBackdrop />
        </motion.div>

        {/* LAYER 1: Deckle-edged Cotton Invitation Card emerging from pocket */}
        <motion.div
          initial={false}
          animate={{
            y: isRevealing ? '-12%' : isFlapOpen ? '4%' : '30%',
            scale: isRevealing ? 1 : 0.95,
          }}
          transition={{
            duration: isRevealing ? 0.78 : 0.58,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute left-7 right-7 z-10 px-6 py-9 text-center"
          style={{
            top: '27%',
            backgroundColor: '#FCFBF9',
            color: '#2A2522',
            borderRadius: '4px',
            boxShadow: '0 14px 38px rgba(24, 28, 38, 0.16)',
            clipPath:
              'polygon(1% 0%, 14% 1%, 28% 0%, 42% 1%, 57% 0%, 72% 1%, 86% 0%, 99% 1%, 100% 18%, 99% 35%, 100% 54%, 99% 72%, 100% 89%, 99% 100%, 84% 99%, 68% 100%, 51% 99%, 34% 100%, 17% 99%, 1% 100%, 0% 84%, 1% 65%, 0% 45%, 1% 24%)',
          }}
        >
          <h2 className="font-editorial text-4xl sm:text-5xl font-normal tracking-tight leading-[1.04]">
            {config.brideName}
          </h2>
          <p className="font-calligraphy text-2xl my-0.5" style={{ color: '#7D99C9' }}>
            &amp;
          </p>
          <h2 className="font-editorial text-4xl sm:text-5xl font-normal tracking-tight leading-[1.04]">
            {config.groomName}
          </h2>

          <p className="mt-4 text-[10px] tracking-[0.2em] uppercase text-[#6D655E]">
            Os invitan a celebrar su boda
          </p>

          <div className="mt-4 flex flex-col items-center">
            <span className="text-[10px] tracking-[0.22em] uppercase text-[#6D655E]">{month}</span>
            <span className="font-editorial text-4xl leading-none my-1 tabular-nums text-[#2A2522]">
              {day}
            </span>
            <span className="text-[10px] tracking-[0.22em] uppercase text-[#6D655E]">{weekday}</span>
          </div>

          <p className="mt-4 text-[10px] tracking-[0.18em] uppercase text-[#6D655E]">
            En {config.estateName}, {config.cityName}
          </p>
        </motion.div>

        {/* LAYER 2: Front Painted Coastal Village Envelope Pocket (fades cleanly into hero villa at end) */}
        <motion.div
          initial={false}
          animate={{
            opacity: isRevealing ? 0 : 1,
            y: isRevealing ? '18%' : '0%',
          }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 z-20 pointer-events-none"
          style={{
            clipPath: 'polygon(0 25%, 50% 51%, 100% 25%, 100% 100%, 0 100%)',
            filter: 'drop-shadow(0 -6px 14px rgba(35, 25, 20, 0.22))',
          }}
        >
          <CoastalVillageIllustration />
        </motion.div>

        {/* LAYER 3: Physical 3D Hinged Top V-Flap */}
        <motion.div
          initial={false}
          animate={{
            rotateX: isFlapOpen ? 175 : 0,
            opacity: isRevealing ? 0 : 1,
          }}
          transition={{
            rotateX: { duration: 0.82, ease: [0.32, 0.04, 0.24, 1] },
            opacity: { duration: 0.55, ease: 'easeOut' },
          }}
          className="absolute left-0 right-0 pointer-events-none"
          style={{
            top: '25%',
            height: '28%',
            zIndex: flapBehindCard ? 5 : 25,
            transformStyle: 'preserve-3d',
            transformOrigin: 'top center',
            filter: isFlapOpen
              ? 'drop-shadow(0 -4px 10px rgba(25, 18, 14, 0.14))'
              : 'drop-shadow(0 10px 18px rgba(25, 18, 14, 0.22))',
          }}
        >
          <div
            className="absolute inset-0"
            style={{
              backfaceVisibility: 'hidden',
              clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
            }}
          >
            <FlapOuterPaper />
          </div>

          <div
            className="absolute inset-0"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateX(180deg)',
              clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
            }}
          >
            <FlapInnerLiner />
          </div>
        </motion.div>

        {/* LAYER 4: Vertical Frayed White Silk Ribbon & Bow */}
        <FrayedSilkRibbon untying={isUntyingOrBeyond} />

        {/* Interactive Tap Overlay */}
        <button
          type="button"
          onClick={handleOpen}
          aria-label="Toca el lazo para abrir la invitación"
          className="absolute inset-0 z-30 w-full h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white"
        />

        {/* Subtle bottom-right floating audio mute/unmute icon (matches video) */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleAudio();
          }}
          aria-label={isPlayingAudio ? 'Silenciar música' : 'Activar música'}
          className="absolute bottom-5 right-5 z-40 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md transition-opacity hover:opacity-95 cursor-pointer"
          style={{
            backgroundColor: 'rgba(255, 253, 249, 0.85)',
            color: '#23201E',
            border: '1px solid rgba(35, 32, 30, 0.12)',
          }}
        >
          {isPlayingAudio ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>

        {/* Discreet opening prompt */}
        {!isUntyingOrBeyond && (
          <div className="pointer-events-none absolute bottom-6 left-0 right-0 z-40 flex justify-center px-6">
            <span
              className="px-4 py-2 text-xs tracking-[0.18em] uppercase font-medium backdrop-blur-sm"
              style={{
                backgroundColor: 'rgba(22, 18, 16, 0.42)',
                color: '#FAF7F2',
                border: '1px solid rgba(255, 255, 255, 0.25)',
              }}
            >
              Toca para abrir
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
