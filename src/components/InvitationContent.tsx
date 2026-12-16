import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Volume2,
  VolumeX,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Trash2,
  Shirt,
  Car,
  Heart,
} from 'lucide-react';
import { RsvpSubmission, ThemePalette, WeddingConfig } from '../types/wedding';
import { formatSpanishWeddingDate } from '../data/themes';
import { Reveal } from './Reveal';
import {
  BotanicalLineFrame,
  CloudWatercolorBanner,
  GardenFountainPainting,
  GinghamFloralFrame,
  HeroCoastalBackdrop,
  MiniFloralVignette,
  StoneEstatePainting,
} from './EditorialIllustrations';

interface InvitationContentProps {
  config: WeddingConfig;
  theme: ThemePalette;
  isPlayingAudio: boolean;
  onToggleAudio: () => void;
  rsvps: RsvpSubmission[];
  onAddRsvp: (entry: Omit<RsvpSubmission, 'id' | 'createdAt'>) => void;
  onDeleteRsvp: (id: string) => void;
  isFrameMode: boolean;
}

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function computeCountdown(dateStr: string, timeStr: string): CountdownParts {
  const targetIso = `${dateStr || '2027-06-19'}T${timeStr || '17:30'}:00`;
  const target = new Date(targetIso).getTime();
  const now = Date.now();
  const diff = target - now;

  if (Number.isNaN(target) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: diff <= 0 };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, isPast: false };
}

function parseWeddingParts(dateStr: string) {
  const [y, m, d] = (dateStr || '2027-06-19').split('-').map(Number);
  const date = new Date(y || 2027, (m || 6) - 1, d || 19);
  const month = new Intl.DateTimeFormat('es-ES', { month: 'long' }).format(date).toUpperCase();
  const weekday = new Intl.DateTimeFormat('es-ES', { weekday: 'long' }).format(date);
  const weekdayUpper = weekday.toUpperCase();
  const weekdayCap = weekday.charAt(0).toUpperCase() + weekday.slice(1);
  return { day: d || 19, month, weekdayUpper, weekdayCap };
}

export const InvitationContent: React.FC<InvitationContentProps> = ({
  config,
  theme,
  isPlayingAudio,
  onToggleAudio,
  rsvps,
  onAddRsvp,
  onDeleteRsvp,
  isFrameMode,
}) => {
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    computeCountdown(config.weddingDate, config.ceremonyTime)
  );
  const [copiedAddress, setCopiedAddress] = useState(false);

  // RSVP Form State
  const [guestName, setGuestName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guestsCount, setGuestsCount] = useState<number>(0);
  const [dietaryNotes, setDietaryNotes] = useState('');
  const [djSong, setDjSong] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [showDemoResponses, setShowDemoResponses] = useState(true);

  useEffect(() => {
    setCountdown(computeCountdown(config.weddingDate, config.ceremonyTime));
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown(config.weddingDate, config.ceremonyTime));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [config.weddingDate, config.ceremonyTime]);

  const formattedDate = formatSpanishWeddingDate(config.weddingDate);
  const { day, month, weekdayUpper, weekdayCap } = parseWeddingParts(config.weddingDate);

  const dateStripDays = useMemo(() => {
    return [day - 2, day - 1, day, day + 1, day + 2].map((d) => (d < 1 ? d + 30 : d > 31 ? d - 30 : d));
  }, [day]);

  const celebrationBg = useMemo(() => {
    if (theme.id === 'noir') return '#191C16';
    if (theme.id === 'garden') return '#442A32';
    if (theme.id === 'mediterranean') return '#1F3A56';
    return '#3D462B'; // Authentic olive moss green from screen recording
  }, [theme.id]);

  const timeline = useMemo(() => {
    const startHour = config.ceremonyTime || '17:30';
    return [
      {
        time: startHour,
        title: 'Llegada y copa de bienvenida',
        variant: 0 as const,
      },
      {
        time: '18:00',
        title: 'Ceremonia en el jardín',
        variant: 1 as const,
      },
      {
        time: '19:30',
        title: 'Cóctel al atardecer',
        variant: 2 as const,
      },
      {
        time: '21:00',
        title: 'Banquete bajo los cipreses',
        variant: 0 as const,
      },
      {
        time: '23:30',
        title: 'Primer baile y fiesta',
        variant: 1 as const,
      },
    ];
  }, [config.ceremonyTime]);

  const fullAddress = `Carretera de Valldemossa km 22, ${config.estateName}, ${config.cityName}`;
  const mapsQuery = encodeURIComponent(`${config.estateName}, ${config.cityName}`);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(fullAddress);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = fullAddress;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedAddress(true);
    window.setTimeout(() => setCopiedAddress(false), 2200);
  };

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setFormError('Por favor, escribe tu nombre completo para registrar tu confirmación.');
      return;
    }
    setFormError(null);
    onAddRsvp({
      guestName: guestName.trim(),
      attending,
      guestsCount: attending === 'yes' ? guestsCount : 0,
      dietaryNotes: dietaryNotes.trim(),
      djSong: djSong.trim(),
      message: message.trim(),
    });
    setGuestName('');
    setDietaryNotes('');
    setDjSong('');
    setMessage('');
    setGuestsCount(0);
    setSubmittedSuccess(true);
    setShowDemoResponses(true);
  };

  const totalConfirmedGuests = useMemo(
    () =>
      rsvps.reduce((sum, item) => {
        if (item.attending === 'yes') {
          return sum + 1 + (item.guestsCount || 0);
        }
        return sum;
      }, 0),
    [rsvps]
  );

  const paperBg = theme.isDark ? theme.canvas : '#FAF8F5';
  const inkText = theme.isDark ? theme.text : '#2A2522';
  const mutedInk = theme.isDark ? theme.textMuted : '#6D655E';

  return (
    <div
      className="relative w-full"
      style={{
        backgroundColor: paperBg,
        color: inkText,
      }}
    >
      {/* Subtle floating audio mute/unmute button (matches video bottom/corner clean toggle without a heavy top bar) */}
      <div className="sticky top-3 z-30 h-0 flex justify-end px-3 pointer-events-none">
        <button
          type="button"
          onClick={onToggleAudio}
          aria-label={isPlayingAudio ? 'Silenciar música ambiental' : 'Activar música ambiental'}
          className="pointer-events-auto w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md shadow-sm transition-opacity hover:opacity-90 cursor-pointer"
          style={{
            backgroundColor: theme.isDark ? 'rgba(28, 28, 28, 0.82)' : 'rgba(255, 253, 249, 0.86)',
            color: inkText,
            border: `1px solid ${theme.border}`,
          }}
        >
          {isPlayingAudio ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>
      </div>

      <main>
        {/* 1. HERO PRINCIPAL (matches 00:14 / 00:30 / 00:44 coastal sky + deckle-edged card) */}
        <section
          id="hero"
          className={`relative w-full overflow-hidden flex flex-col items-center justify-center px-6 py-16 sm:py-24 ${
            isFrameMode ? 'min-h-[780px]' : 'min-h-[94dvh]'
          }`}
        >
          <div className="absolute inset-0 pointer-events-none">
            <HeroCoastalBackdrop />
          </div>

          {/* Deckle-edged white cotton invitation card */}
          <div
            className="relative z-10 w-full max-w-[330px] sm:max-w-[390px] px-7 py-11 sm:py-14 text-center mb-16"
            style={{
              backgroundColor: '#FCFBF9',
              color: '#2A2522',
              boxShadow: '0 18px 46px rgba(24, 30, 44, 0.16)',
              clipPath:
                'polygon(1% 0%, 14% 1%, 28% 0%, 42% 1%, 57% 0%, 72% 1%, 86% 0%, 99% 1%, 100% 18%, 99% 35%, 100% 54%, 99% 72%, 100% 89%, 99% 100%, 84% 99%, 68% 100%, 51% 99%, 34% 100%, 17% 99%, 1% 100%, 0% 84%, 1% 65%, 0% 45%, 1% 24%)',
            }}
          >
            <h1 className="font-editorial text-4xl sm:text-5xl font-normal tracking-tight leading-[1.04]">
              {config.brideName}
            </h1>
            <p className="font-calligraphy text-2xl sm:text-3xl my-0.5" style={{ color: '#7D99C9' }}>
              &amp;
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-normal tracking-tight leading-[1.04]">
              {config.groomName}
            </h2>

            <p className="mt-5 text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-[#6D655E]">
              Os invitan a celebrar su boda
            </p>

            {/* Date block with flanking floral flourishes */}
            <div className="mt-5 flex items-center justify-center gap-4">
              <span className="text-[11px] text-[#C89B8B]" aria-hidden="true">
                ❦
              </span>
              <div className="flex flex-col items-center">
                <span className="text-[10px] tracking-[0.22em] uppercase text-[#6D655E]">{month}</span>
                <span className="font-editorial text-4xl sm:text-5xl leading-none my-1 tabular-nums text-[#2A2522]">
                  {day}
                </span>
                <span className="text-[10px] tracking-[0.22em] uppercase text-[#6D655E]">{weekdayUpper}</span>
              </div>
              <span className="text-[11px] text-[#C89B8B]" aria-hidden="true">
                ❦
              </span>
            </div>

            <div className="mt-5 space-y-1">
              <p className="text-[10px] tracking-[0.18em] uppercase text-[#6D655E]">
                Que tendrá lugar en
              </p>
              <p className="font-editorial text-lg sm:text-xl text-[#2A2522]">
                {config.estateName}, {config.cityName}
              </p>
            </div>
          </div>

          {/* Scroll cue over the coastal villa */}
          <a
            href="#cuenta-atras"
            aria-label="Deslizar hacia abajo"
            className="relative z-10 mt-auto w-9 h-9 rounded-full flex items-center justify-center bg-white/80 text-[#2A2522] shadow-sm transition-transform hover:translate-y-0.5"
          >
            <ChevronDown className="w-4 h-4" />
          </a>
        </section>

        {/* 2. CUENTA ATRÁS EN MARCO VICHY FLORAL (matches 00:15-00:16 / 00:31-00:32) */}
        <section id="cuenta-atras" className="py-14 sm:py-20 px-5 text-center" style={{ backgroundColor: paperBg }}>
          <Reveal>
            <h2 className="font-editorial text-4xl sm:text-5xl font-normal" style={{ color: inkText }}>
              Cuenta Atrás
            </h2>
            <p className="mt-1.5 text-xs uppercase tracking-[0.22em]" style={{ color: mutedInk }}>
              {weekdayCap}, {formattedDate}
            </p>

            <div className="mt-8">
              <GinghamFloralFrame>
                {countdown.isPast ? (
                  <p className="font-editorial text-2xl italic py-10 text-[#2A2522]">
                    ¡Hoy celebramos para siempre!
                  </p>
                ) : (
                  <div className="space-y-5 text-[#2A2522]">
                    {[
                      { value: countdown.days, label: 'Días' },
                      { value: countdown.hours, label: 'Horas' },
                      { value: countdown.minutes, label: 'Minutos' },
                      { value: countdown.seconds, label: 'Segundos' },
                    ].map((unit) => (
                      <div key={unit.label} className="flex flex-col items-center">
                        <span className="font-editorial text-3xl sm:text-4xl font-normal tabular-nums leading-none">
                          {unit.label === 'Días'
                            ? unit.value
                            : String(unit.value).padStart(2, '0')}
                        </span>
                        <span className="font-editorial italic text-sm text-[#5C6677] mt-1">
                          {unit.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </GinghamFloralFrame>
            </div>
          </Reveal>
        </section>

        {/* 3. NUESTRA HISTORIA SOBRE NUBES + FUENTE DEL JARDÍN (matches 00:17-00:18 / 00:33-00:34) */}
        <section id="historia" style={{ backgroundColor: paperBg }}>
          <div className="relative pt-10 pb-6 overflow-hidden text-center">
            <div className="absolute inset-0 pointer-events-none">
              <CloudWatercolorBanner />
            </div>
            <div className="relative z-10 px-6 py-8">
              <Reveal>
                <h2 className="font-editorial text-4xl sm:text-5xl font-normal" style={{ color: inkText }}>
                  Nuestra Historia
                </h2>
              </Reveal>
            </div>
          </div>

          <div className={`mx-auto px-6 pb-10 text-center space-y-5 ${isFrameMode ? 'max-w-md' : 'max-w-xl'}`}>
            <Reveal>
              <p className="font-editorial text-base sm:text-lg leading-relaxed" style={{ color: mutedInk }}>
                Algunas de las mejores historias empiezan sin avisar, y la nuestra no fue distinta.
              </p>
              <p className="font-editorial text-base sm:text-lg leading-relaxed mt-4" style={{ color: mutedInk }}>
                Lo que comenzó como un encuentro casual se convirtió en conversaciones interminables, viajes
                improvisados e incontables recuerdos compartidos.
              </p>
              <p className="font-editorial text-base sm:text-lg leading-relaxed mt-4" style={{ color: mutedInk }}>
                En algún punto del camino encontramos nuestro lugar favorito: el uno al lado del otro.
              </p>
              <p className="font-editorial text-base sm:text-lg leading-relaxed mt-4" style={{ color: mutedInk }}>
                Y ahora estamos listos para nuestra mayor aventura: toda una vida juntos.
              </p>

              <p className="font-calligraphy text-3xl sm:text-4xl pt-6" style={{ color: inkText }}>
                {config.brideName} y {config.groomName}
              </p>
            </Reveal>
          </div>

          {/* Seamless Garden Fountain transition into deep olive green */}
          <div className="w-full h-56 sm:h-72 overflow-hidden">
            <GardenFountainPainting />
          </div>
        </section>

        {/* 4. LA CELEBRACIÓN EN VERDE OLIVA CON MARCO BOTÁNICO (matches 00:03-00:05 / 00:19-00:20 / 00:35-00:36) */}
        <section
          id="ubicaciones"
          className="pt-10 text-center"
          style={{
            backgroundColor: celebrationBg,
            color: '#F4EFE6',
          }}
        >
          <div className="px-6 pb-10">
            <Reveal>
              <h2 className="font-editorial text-4xl sm:text-5xl font-normal text-[#F7F3EC]">
                La Celebración
              </h2>
              <p className="mt-1.5 text-[11px] uppercase tracking-[0.24em] text-[#D9D2C4]">
                Ceremonia y banquete
              </p>

              <div className="mt-8">
                <BotanicalLineFrame>
                  <h3 className="font-editorial text-3xl sm:text-4xl font-normal text-[#FAF7F2]">
                    {config.estateName}
                  </h3>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-[#D9D2C4]">
                    Los Jardines
                  </p>

                  <p className="mt-5 font-editorial text-sm sm:text-base leading-relaxed text-[#E9E3D7] max-w-xs mx-auto">
                    Una ceremonia al atardecer en los jardines de la finca entre olivos centenarios, seguida de
                    banquete bajo las estrellas y baile.
                  </p>

                  <p className="mt-6 text-xs italic text-[#D9D2C4]">
                    {weekdayCap}, {formattedDate}
                  </p>
                  <p className="font-editorial text-2xl sm:text-3xl mt-1 tabular-nums text-[#FAF7F2]">
                    {config.ceremonyTime || '17:30'} H
                  </p>

                  <div className="mt-7 flex flex-col items-center gap-3">
                    <a
                      href={`https://maps.google.com/?q=${mapsQuery}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-7 py-2.5 text-xs uppercase tracking-[0.18em] font-medium transition-colors hover:bg-white/10 whitespace-nowrap"
                      style={{
                        border: '1px solid rgba(244, 239, 230, 0.72)',
                        color: '#FAF7F2',
                      }}
                    >
                      <span>Ver en el mapa</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-3 text-xs text-[#D9D2C4] hover:text-white transition-colors cursor-pointer"
                    >
                      {copiedAddress ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Dirección copiada</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copiar dirección</span>
                        </>
                      )}
                    </button>
                  </div>
                </BotanicalLineFrame>
              </div>
            </Reveal>
          </div>

          {/* Stone estate watercolor transitioning cleanly back to white cotton paper */}
          <div className="w-full h-48 sm:h-64 overflow-hidden">
            <StoneEstatePainting />
          </div>
        </section>

        {/* 5. EL GRAN DÍA: TIRA DE FECHAS CON SELLO DE CORAZÓN + TIMELINE FLORAL (matches 00:06 / 00:20 / 00:36) */}
        <section id="programa" className="py-12 sm:py-20 px-5 sm:px-8" style={{ backgroundColor: paperBg }}>
          <div className={`mx-auto ${isFrameMode ? 'max-w-md' : 'max-w-2xl'}`}>
            <Reveal>
              <div className="text-center">
                <h2 className="font-editorial text-4xl sm:text-5xl font-normal" style={{ color: inkText }}>
                  El Gran Día
                </h2>
                <p className="mt-1.5 text-[11px] uppercase tracking-[0.22em]" style={{ color: mutedInk }}>
                  Programa · {weekdayUpper}, {day} DE {month}
                </p>
                <p className="mt-3 font-editorial italic text-sm sm:text-base max-w-md mx-auto" style={{ color: mutedInk }}>
                  El itinerario de nuestra boda: desde las copas de bienvenida hasta el último baile.
                </p>

                {/* 5-day date strip with gold heart wax seal on the wedding day */}
                <div className="mt-8 flex items-center justify-center gap-5 sm:gap-8">
                  {dateStripDays.map((num, idx) => {
                    const isWeddingDay = idx === 2;
                    if (isWeddingDay) {
                      return (
                        <div
                          key={`day-${idx}`}
                          className="relative w-12 h-12 flex items-center justify-center shrink-0"
                          aria-label={`Día de la boda: ${num}`}
                        >
                          <svg viewBox="0 0 64 60" className="w-12 h-12 drop-shadow-sm" aria-hidden="true">
                            <defs>
                              <radialGradient id="goldHeartSeal" cx="38%" cy="32%" r="70%">
                                <stop offset="0%" stopColor="#DFC690" />
                                <stop offset="70%" stopColor="#B89658" />
                                <stop offset="100%" stopColor="#94743B" />
                              </radialGradient>
                            </defs>
                            <path
                              d="M32 54 C32 54 6 38 6 20 C6 11 13 5 21 5 C26 5 30 8 32 12 C34 8 38 5 43 5 C51 5 58 11 58 20 C58 38 32 54 32 54 Z"
                              fill="url(#goldHeartSeal)"
                            />
                          </svg>
                          <span className="absolute inset-0 flex items-center justify-center font-editorial text-lg font-medium text-white pb-0.5 tabular-nums">
                            {num}
                          </span>
                        </div>
                      );
                    }
                    return (
                      <span
                        key={`day-${idx}`}
                        className="font-editorial text-lg tabular-nums opacity-50"
                        style={{ color: mutedInk }}
                      >
                        {num}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Alternating Left-Right Botanical Timeline */}
              <div className="relative mt-12">
                {/* Center vertical hairline */}
                <div
                  className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px"
                  style={{ backgroundColor: theme.border }}
                  aria-hidden="true"
                />

                <div className="space-y-10">
                  {timeline.map((item, idx) => {
                    const textOnLeft = idx % 2 === 0;
                    return (
                      <div key={item.title} className="relative grid grid-cols-2 items-center gap-6 sm:gap-10">
                        {/* Center gold node */}
                        <span
                          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full z-10"
                          style={{ backgroundColor: '#B89658', border: `2px solid ${paperBg}` }}
                          aria-hidden="true"
                        />

                        {textOnLeft ? (
                          <>
                            <div className="text-right pr-3">
                              <h3 className="font-editorial text-lg sm:text-xl leading-snug" style={{ color: inkText }}>
                                {item.title}
                              </h3>
                              <p className="text-xs tabular-nums mt-0.5" style={{ color: mutedInk }}>
                                {item.time} h
                              </p>
                            </div>
                            <div className="pl-3 flex justify-start">
                              <MiniFloralVignette variant={item.variant} />
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="pr-3 flex justify-end">
                              <MiniFloralVignette variant={item.variant} />
                            </div>
                            <div className="text-left pl-3">
                              <h3 className="font-editorial text-lg sm:text-xl leading-snug" style={{ color: inkText }}>
                                {item.title}
                              </h3>
                              <p className="text-xs tabular-nums mt-0.5" style={{ color: mutedInk }}>
                                {item.time} h
                              </p>
                            </div>
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 6. DETALLES ÚTILES (ETIQUETA Y TRASLADOS, SIN NÚMERO DE CUENTA) */}
        <section
          id="detalles"
          className="py-14 sm:py-20 px-5 sm:px-8"
          style={{
            backgroundColor: theme.isDark ? theme.surface : '#F4EFE8',
            borderTop: `1px solid ${theme.border}`,
            borderBottom: `1px solid ${theme.border}`,
          }}
        >
          <div className={`mx-auto ${isFrameMode ? 'max-w-md' : 'max-w-4xl'}`}>
            <Reveal>
              <div className="text-center mb-10">
                <p className="text-xs uppercase tracking-[0.2em] font-medium" style={{ color: theme.accent }}>
                  Guía para invitados
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-normal mt-2" style={{ color: inkText }}>
                  Dress code y detalles útiles
                </h2>
              </div>

              <div
                className={`grid gap-8 ${isFrameMode ? 'grid-cols-1 divide-y' : 'grid-cols-1 md:grid-cols-2 md:divide-x divide-y md:divide-y-0'}`}
                style={{ borderTop: `1px solid ${theme.border}`, borderBottom: `1px solid ${theme.border}` }}
              >
                <div className="py-7 md:px-6 text-center flex flex-col items-center">
                  <Shirt className="w-5 h-5 stroke-[1.5] mb-3" style={{ color: theme.accent }} />
                  <h3 className="font-editorial text-2xl font-medium">Etiqueta</h3>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: mutedInk }}>
                    Cocktail mediterráneo / Traje oscuro y vestido midi o largo. Recomendamos tacón ancho para los
                    caminos de piedra del jardín.
                  </p>
                </div>

                <div
                  className="py-7 md:px-6 text-center flex flex-col items-center"
                  style={{ borderColor: theme.border }}
                >
                  <Car className="w-5 h-5 stroke-[1.5] mb-3" style={{ color: theme.accent }} />
                  <h3 className="font-editorial text-2xl font-medium">Alojamiento y autobús</h3>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: mutedInk }}>
                    Tarifa especial en Hotel Es Molí (código {config.brideName.toUpperCase()}Y{config.groomName.toUpperCase()}).
                    Autobuses desde Palma centro a las <span className="tabular-nums font-medium">16:30 h</span> y regreso
                    desde la <span className="tabular-nums font-medium">01:00 h</span>.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 7. RSVP INTERACTIVO & RESPUESTAS RECIBIDAS (DEMO) */}
        <section id="rsvp" className="py-16 sm:py-24 px-5 sm:px-8" style={{ backgroundColor: paperBg }}>
          <div className={`mx-auto ${isFrameMode ? 'max-w-md' : 'max-w-2xl'}`}>
            <Reveal>
              <div className="text-center mb-10">
                <Heart className="w-5 h-5 stroke-[1.5] mx-auto mb-3" style={{ color: theme.accent }} />
                <p className="text-xs uppercase tracking-[0.2em] font-medium" style={{ color: theme.accent }}>
                  Confirmación de asistencia
                </p>
                <h2 className="font-editorial text-3xl sm:text-5xl font-normal mt-2" style={{ color: inkText }}>
                  Nos encantará contar contigo
                </h2>
                <p className="mt-3 text-sm" style={{ color: mutedInk }}>
                  Por favor, confirma tu asistencia antes del 1 de mayo de 2027.
                </p>
              </div>

              <form
                onSubmit={handleRsvpSubmit}
                className="p-6 sm:p-10 space-y-6"
                style={{
                  backgroundColor: theme.isDark ? theme.surfaceElevated : '#FFFFFF',
                  border: `1px solid ${theme.border}`,
                }}
              >
                {submittedSuccess && (
                  <div
                    role="status"
                    className="p-4 flex items-start gap-3 text-sm"
                    style={{
                      backgroundColor: theme.isDark ? theme.surface : '#FAF7F2',
                      border: `1px solid ${theme.accent}`,
                      color: inkText,
                    }}
                  >
                    <Check className="w-4 h-4 shrink-0 mt-0.5" style={{ color: theme.accent }} />
                    <div>
                      <p className="font-medium">¡Confirmación guardada con éxito!</p>
                      <p className="text-xs mt-0.5" style={{ color: mutedInk }}>
                        Gracias por responder. Puedes revisar la entrada registrada en el listado inferior.
                      </p>
                    </div>
                  </div>
                )}

                {formError && (
                  <div
                    role="alert"
                    className="p-3.5 text-xs font-medium"
                    style={{
                      backgroundColor: theme.surface,
                      border: `1px solid ${theme.seal}`,
                      color: inkText,
                    }}
                  >
                    {formError}
                  </div>
                )}

                <div>
                  <label htmlFor="rsvp-name" className="block text-xs uppercase tracking-[0.14em] mb-2" style={{ color: mutedInk }}>
                    Nombre y apellidos *
                  </label>
                  <input
                    id="rsvp-name"
                    type="text"
                    required
                    placeholder="Ej. Clara Domínguez"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full min-h-[46px] px-4 py-2.5 text-sm bg-transparent focus:outline-none"
                    style={{ border: `1px solid ${theme.border}`, color: inkText }}
                  />
                </div>

                <div>
                  <span className="block text-xs uppercase tracking-[0.14em] mb-2" style={{ color: mutedInk }}>
                    ¿Podrás acompañarnos?
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setAttending('yes')}
                      className="min-h-[46px] px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer"
                      style={{
                        backgroundColor: attending === 'yes' ? celebrationBg : 'transparent',
                        color: attending === 'yes' ? '#FAF7F2' : inkText,
                        border: `1px solid ${attending === 'yes' ? celebrationBg : theme.border}`,
                      }}
                    >
                      Sí, asistiré con ilusión
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttending('no')}
                      className="min-h-[46px] px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer"
                      style={{
                        backgroundColor: attending === 'no' ? celebrationBg : 'transparent',
                        color: attending === 'no' ? '#FAF7F2' : inkText,
                        border: `1px solid ${attending === 'no' ? celebrationBg : theme.border}`,
                      }}
                    >
                      Lo siento, no podré ir
                    </button>
                  </div>
                </div>

                {attending === 'yes' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="rsvp-companions" className="block text-xs uppercase tracking-[0.14em] mb-2" style={{ color: mutedInk }}>
                        Acompañantes adicionales
                      </label>
                      <select
                        id="rsvp-companions"
                        value={guestsCount}
                        onChange={(e) => setGuestsCount(Number(e.target.value))}
                        className="w-full min-h-[46px] px-4 py-2.5 text-sm bg-transparent focus:outline-none"
                        style={{
                          border: `1px solid ${theme.border}`,
                          color: inkText,
                          backgroundColor: theme.isDark ? theme.surfaceElevated : '#FFFFFF',
                        }}
                      >
                        <option value={0}>Solo yo (0 acompañantes)</option>
                        <option value={1}>+1 acompañante</option>
                        <option value={2}>+2 acompañantes</option>
                        <option value={3}>+3 acompañantes</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="rsvp-diet" className="block text-xs uppercase tracking-[0.14em] mb-2" style={{ color: mutedInk }}>
                        Alergias o dieta especial
                      </label>
                      <input
                        id="rsvp-diet"
                        type="text"
                        placeholder="Vegano, celiaquía, ninguna..."
                        value={dietaryNotes}
                        onChange={(e) => setDietaryNotes(e.target.value)}
                        className="w-full min-h-[46px] px-4 py-2.5 text-sm bg-transparent focus:outline-none"
                        style={{ border: `1px solid ${theme.border}`, color: inkText }}
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label htmlFor="rsvp-song" className="block text-xs uppercase tracking-[0.14em] mb-2" style={{ color: mutedInk }}>
                    Canción imprescindible para el DJ
                  </label>
                  <input
                    id="rsvp-song"
                    type="text"
                    placeholder="Tema y artista que te hará bailar"
                    value={djSong}
                    onChange={(e) => setDjSong(e.target.value)}
                    className="w-full min-h-[46px] px-4 py-2.5 text-sm bg-transparent focus:outline-none"
                    style={{ border: `1px solid ${theme.border}`, color: inkText }}
                  />
                </div>

                <div>
                  <label htmlFor="rsvp-message" className="block text-xs uppercase tracking-[0.14em] mb-2" style={{ color: mutedInk }}>
                    Mensaje para {config.brideName} y {config.groomName}
                  </label>
                  <textarea
                    id="rsvp-message"
                    rows={3}
                    placeholder="Unas palabras para los novios..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-transparent focus:outline-none resize-y"
                    style={{ border: `1px solid ${theme.border}`, color: inkText }}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[50px] px-6 py-3 text-sm font-medium tracking-wide transition-opacity hover:opacity-90 cursor-pointer"
                  style={{
                    backgroundColor: celebrationBg,
                    color: '#FAF7F2',
                  }}
                >
                  Enviar confirmación
                </button>
              </form>

              {/* Demo Preview of Stored Responses in localStorage */}
              <div className="mt-10">
                <button
                  type="button"
                  onClick={() => setShowDemoResponses((prev) => !prev)}
                  className="w-full flex items-center justify-between gap-3 py-3 px-4 text-xs uppercase tracking-[0.14em] font-medium cursor-pointer"
                  style={{
                    backgroundColor: theme.isDark ? theme.surface : '#F4EFE8',
                    border: `1px solid ${theme.border}`,
                    color: mutedInk,
                  }}
                >
                  <span>
                    Respuestas recibidas (demo) · {rsvps.length} registros · {totalConfirmedGuests} asistentes
                  </span>
                  {showDemoResponses ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>

                {showDemoResponses && (
                  <div
                    className="divide-y"
                    style={{
                      borderLeft: `1px solid ${theme.border}`,
                      borderRight: `1px solid ${theme.border}`,
                      borderBottom: `1px solid ${theme.border}`,
                      backgroundColor: theme.isDark ? theme.surfaceElevated : '#FFFFFF',
                    }}
                  >
                    {rsvps.length === 0 ? (
                      <p className="p-6 text-center text-sm" style={{ color: mutedInk }}>
                        Aún no hay respuestas guardadas. Envía el formulario para comprobar el flujo.
                      </p>
                    ) : (
                      rsvps.map((entry) => (
                        <div
                          key={entry.id}
                          className="p-4 sm:p-5 flex items-start justify-between gap-4"
                          style={{ borderColor: theme.border }}
                        >
                          <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                              <span className="font-editorial text-lg font-medium">{entry.guestName}</span>
                              <span aria-hidden="true" style={{ color: theme.accent }}>
                                ·
                              </span>
                              <span className="text-xs font-medium" style={{ color: theme.accent }}>
                                {entry.attending === 'yes'
                                  ? `Asiste (${1 + entry.guestsCount} ${1 + entry.guestsCount === 1 ? 'persona' : 'personas'})`
                                  : 'No asiste'}
                              </span>
                            </div>

                            {(entry.dietaryNotes || entry.djSong) && (
                              <p className="text-xs" style={{ color: mutedInk }}>
                                {entry.dietaryNotes && <span>Dieta: {entry.dietaryNotes}</span>}
                                {entry.dietaryNotes && entry.djSong && <span aria-hidden="true"> · </span>}
                                {entry.djSong && <span>DJ: {entry.djSong}</span>}
                              </p>
                            )}

                            {entry.message && (
                              <p className="text-xs italic pt-0.5" style={{ color: mutedInk }}>
                                “{entry.message}”
                              </p>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => onDeleteRsvp(entry.id)}
                            aria-label={`Eliminar confirmación de ${entry.guestName}`}
                            className="min-w-[40px] min-h-[40px] flex items-center justify-center opacity-55 hover:opacity-100 transition-opacity cursor-pointer shrink-0"
                            style={{ color: mutedInk }}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* Editorial Footer */}
      <footer
        className="py-12 px-6 text-center"
        style={{
          borderTop: `1px solid ${theme.border}`,
          backgroundColor: theme.isDark ? theme.surface : '#F4EFE8',
        }}
      >
        <p className="font-calligraphy text-3xl" style={{ color: theme.accent }}>
          {config.brideName} &amp; {config.groomName}
        </p>
        <p className="mt-2 text-xs tracking-[0.18em] uppercase" style={{ color: mutedInk }}>
          {formattedDate} · {config.cityName}
        </p>
      </footer>
    </div>
  );
};
