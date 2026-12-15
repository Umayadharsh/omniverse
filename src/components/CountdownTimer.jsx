import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Calendar, Clock, AlertTriangle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { assetsConfig } from '../config/assetsConfig';
import { useStory } from '../context/StoryContext';
import OmniverseLogo from './OmniverseLogo';

const HERO_PARTICLES = [
  { left: '8%', top: '18%', size: '3px', color: '#22d3ee', dx: '12px', dur: '8.5s', delay: '-1.2s', op: 0.55 },
  { left: '16%', top: '72%', size: '4px', color: '#a855f7', dx: '-10px', dur: '10s', delay: '-3.5s', op: 0.45 },
  { left: '25%', top: '28%', size: '2px', color: '#e0f2fe', dx: '8px', dur: '7.5s', delay: '-0.8s', op: 0.6 },
  { left: '34%', top: '78%', size: '3px', color: '#ec4899', dx: '-12px', dur: '9.5s', delay: '-4.2s', op: 0.48 },
  { left: '46%', top: '14%', size: '3px', color: '#22d3ee', dx: '9px', dur: '8s', delay: '-2.6s', op: 0.5 },
  { left: '56%', top: '82%', size: '2px', color: '#c084fc', dx: '-9px', dur: '9s', delay: '-5.1s', op: 0.55 },
  { left: '67%', top: '20%', size: '4px', color: '#8b5cf6', dx: '11px', dur: '10.5s', delay: '-1.9s', op: 0.46 },
  { left: '76%', top: '70%', size: '3px', color: '#22d3ee', dx: '-8px', dur: '8.8s', delay: '-6.0s', op: 0.52 },
  { left: '85%', top: '30%', size: '2px', color: '#f472b6', dx: '10px', dur: '7.8s', delay: '-2.1s', op: 0.55 },
  { left: '92%', top: '66%', size: '3px', color: '#38bdf8', dx: '-11px', dur: '9.2s', delay: '-4.7s', op: 0.45 },
];

function getTimeRemaining(targetIso) {
  const targetMs = new Date(targetIso).getTime();
  const diff = Math.max(0, targetMs - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { diff, days, hours, minutes, seconds };
}

function CountdownDigit({ char, isUrgent, suppressAnim }) {
  const prevRef = useRef(char);
  const [prevChar, setPrevChar] = useState(char);
  const [rolling, setRolling] = useState(false);

  useEffect(() => {
    if (char !== prevRef.current) {
      if (suppressAnim) {
        prevRef.current = char;
        setPrevChar(char);
        setRolling(false);
        return;
      }
      setPrevChar(prevRef.current);
      prevRef.current = char;
      setRolling(true);
      const t = setTimeout(() => setRolling(false), 280);
      return () => clearTimeout(t);
    }
  }, [char, suppressAnim]);

  return (
    <span
      className={`hero-clock-tile relative inline-flex items-center justify-center overflow-hidden ${
        isUrgent ? 'hero-clock-tile--urgent' : ''
      }`}
    >
      {/* Ghost unlit digital segment backdrop */}
      <span className="hero-clock-ghost" aria-hidden="true">
        8
      </span>

      {rolling ? (
        <>
          <span
            key={`out-${prevChar}-${char}`}
            className={`hero-clock-digit hero-clock-digit-out ${
              isUrgent ? 'hero-clock-digit--urgent' : ''
            }`}
          >
            {prevChar}
          </span>
          <span
            key={`in-${char}`}
            className={`hero-clock-digit hero-clock-digit-in ${
              isUrgent ? 'hero-clock-digit--urgent' : ''
            }`}
          >
            {char}
          </span>
        </>
      ) : (
        <span
          className={`hero-clock-digit ${isUrgent ? 'hero-clock-digit--urgent' : ''}`}
        >
          {char}
        </span>
      )}
    </span>
  );
}

export default function CountdownTimer() {
  const { pathname } = useLocation();
  const isHomePage = pathname === '/';
  const { prefersReducedMotion } = useStory();
  const { heroBanner } = siteConfig;

  const [time, setTime] = useState(() => getTimeRemaining(siteConfig.dates.countdownTargetISO));
  const [tabHidden, setTabHidden] = useState(
    typeof document !== 'undefined' ? document.visibilityState === 'hidden' : false
  );
  const [suppressCatchup, setSuppressCatchup] = useState(false);
  const [srSummary, setSrSummary] = useState('');
  const lastMinuteKeyRef = useRef('');

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(getTimeRemaining(siteConfig.dates.countdownTargetISO));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let rafId;
    const onVisibility = () => {
      const hidden = document.visibilityState === 'hidden';
      setTabHidden(hidden);
      if (hidden) {
        setSuppressCatchup(true);
      } else {
        setSuppressCatchup(true);
        setTime(getTimeRemaining(siteConfig.dates.countdownTargetISO));
        rafId = requestAnimationFrame(() => setSuppressCatchup(false));
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // Update screen-reader summary once per minute
  useEffect(() => {
    const key = `${time.days}-${time.hours}-${time.minutes}-${time.diff === 0}`;
    if (key !== lastMinuteKeyRef.current) {
      lastMinuteKeyRef.current = key;
      if (time.diff === 0) {
        setSrSummary(`${siteConfig.eventTitle} is now live.`);
      } else {
        setSrSummary(
          `${time.days} days, ${time.hours} hours, ${time.minutes} minutes remaining until ${siteConfig.eventTitle}.`
        );
      }
    }
  }, [time.days, time.hours, time.minutes, time.diff]);

  const isStarted = time.diff === 0;
  const isUrgent = !isStarted && time.days <= siteConfig.dates.urgentThresholdDays;
  const suppressDigitAnim = prefersReducedMotion || tabHidden || suppressCatchup;

  const units = [
    { label: 'DAYS', value: String(time.days).padStart(2, '0') },
    { label: 'HOURS', value: String(time.hours).padStart(2, '0') },
    { label: 'MINUTES', value: String(time.minutes).padStart(2, '0') },
    { label: 'SECONDS', value: String(time.seconds).padStart(2, '0') },
  ];

  const countdownPanel = isStarted ? (
    <div
      className={`text-center px-5 rounded-xl border border-emerald-400/40 bg-emerald-950/60 font-display text-base sm:text-lg text-emerald-300 tracking-wider inline-flex items-center justify-center ${
        isHomePage ? 'w-full h-full min-h-[112px] py-4' : 'w-full min-[900px]:w-auto py-2'
      }`}
    >
      DIMENSIONAL NEXUS LIVE · {siteConfig.dates.displayRange}
    </div>
  ) : (
    <div
      className={`hero-clock-panel relative rounded-xl overflow-hidden ${
        isHomePage
          ? 'hero-clock-panel--hero w-full h-full px-2.5 py-3.5 sm:px-3.5 sm:py-4 flex items-center justify-center'
          : 'w-full min-[900px]:w-auto p-1.5 sm:p-2 bg-[#060914]/75 backdrop-blur-md'
      } ${isUrgent ? 'omni-cd-urgent' : ''}`}
      aria-live="off"
    >
      {/* Breathing energy-glow border overlay */}
      <span
        className={`omni-cd-border-breathe pointer-events-none absolute inset-0 rounded-xl border ${
          isUrgent
            ? 'border-red-400/80 shadow-[0_0_22px_rgba(239,68,68,0.45)]'
            : 'border-cyan-400/50 shadow-[0_0_18px_rgba(34,211,238,0.24)]'
        }`}
        aria-hidden="true"
      />

      {/* Faint horizontal scanline sweep */}
      <span
        className="omni-cd-scanline pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-transparent via-cyan-200/15 to-transparent"
        aria-hidden="true"
      />

      <div
        className={`relative z-10 w-full grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-center ${
          isHomePage ? 'gap-1 sm:gap-2' : 'gap-1 sm:gap-1.5 min-[900px]:flex min-[900px]:w-auto'
        }`}
      >
        {units.map((u, idx) => (
          <React.Fragment key={u.label}>
            <div className="flex flex-col items-center justify-center text-center">
              <div className="inline-flex items-center justify-center gap-0.5 sm:gap-1">
                {u.value.split('').map((ch, charIdx) => (
                  <CountdownDigit
                    key={charIdx}
                    char={ch}
                    isUrgent={isUrgent}
                    suppressAnim={suppressDigitAnim}
                  />
                ))}
              </div>
              <div
                className={`font-mono-tech uppercase text-slate-400 leading-none ${
                  isHomePage
                    ? 'text-[9px] min-[480px]:text-[11px] sm:text-xs tracking-[0.14em] mt-2'
                    : 'text-[8px] min-[480px]:text-[9px] tracking-[0.14em] mt-1'
                }`}
              >
                {u.label}
              </div>
            </div>

            {/* Blinking Colon Separator (1s cycle) */}
            {idx < units.length - 1 && (
              <div
                className={`hero-clock-colon flex flex-col items-center justify-center px-0.5 ${
                  isHomePage ? 'gap-2 pb-4' : 'gap-1.5 pb-2.5'
                } ${isUrgent ? 'text-red-400' : 'text-cyan-400'}`}
                aria-hidden="true"
              >
                <span
                  className={`rounded-full bg-current shadow-[0_0_6px_currentColor] ${
                    isHomePage ? 'w-1.5 h-1.5' : 'w-1 h-1'
                  }`}
                />
                <span
                  className={`rounded-full bg-current shadow-[0_0_6px_currentColor] ${
                    isHomePage ? 'w-1.5 h-1.5' : 'w-1 h-1'
                  }`}
                />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );

  return (
    <section
      aria-label="Symposium Countdown"
      data-paused={tabHidden ? 'true' : 'false'}
      className={`omni-cd-section relative transition-colors ${
        isHomePage
          ? isUrgent
            ? 'bg-red-950/35'
            : 'bg-transparent'
          : isUrgent
          ? 'border-b bg-gradient-to-r from-red-950/60 via-[#0b0609] to-red-950/60 border-red-500/40'
          : 'border-b bg-gradient-to-r from-[#070913] via-[#090d1a] to-[#070913] border-cyan-500/20'
      }`}
    >
      {/* Screen-reader summary updated once per minute */}
      <span className="sr-only" aria-live="polite">
        {srSummary}
      </span>

      {isHomePage ? (
        <div className="omni-shell-container pt-11 sm:pt-12 lg:pt-14 pb-12 sm:pb-14 lg:pb-16 flex flex-col items-center text-center">
          {/* 1. White Sathyabama Logo + Department Pill + WELCOME TO Eyebrow */}
          <div className="hero-banner">
            <div className="hero-college-stack">
              <picture className="hero-college-wrap">
                <source
                  media="(max-width: 479px)"
                  srcSet={assetsConfig.collegeLogoWhite.srcMobile}
                />
                <img
                  src={assetsConfig.collegeLogoWhite.src}
                  alt={assetsConfig.collegeLogoWhite.alt}
                  width={assetsConfig.collegeLogoWhite.width}
                  height={assetsConfig.collegeLogoWhite.height}
                  className="hero-college-logo"
                  decoding="async"
                />
              </picture>

              <span className="hero-pill hero-pill--sub">
                <span className="hero-pill__dept">{heroBanner.departmentPill}</span>
              </span>
            </div>

            <p className="hero-welcome">{heroBanner.welcomeText}</p>
          </div>

          {/* 2. Large Centred OMNIVERSE '27 Logo Block with Faint Floating Particles */}
          <div className="relative flex flex-col items-center justify-center max-w-full mt-7 sm:mt-8 lg:mt-9">
            <div className="hero-particles" aria-hidden="true">
              {HERO_PARTICLES.map((p, idx) => (
                <span
                  key={idx}
                  className="hero-particle-dot"
                  style={{
                    left: p.left,
                    top: p.top,
                    width: p.size,
                    height: p.size,
                    backgroundColor: p.color,
                    boxShadow: `0 0 8px ${p.color}`,
                    '--hp-dx': p.dx,
                    '--hp-dur': p.dur,
                    '--hp-delay': p.delay,
                    '--hp-op': p.op,
                  }}
                />
              ))}
            </div>

            <div className="relative z-10 flex items-center justify-center max-w-full">
              <OmniverseLogo size="hero" />
            </div>

            {/* 3. Tagline directly beneath the emblem */}
            <p className="hero-tagline relative z-10 mt-6 max-w-3xl px-2">
              {siteConfig.taglineSecondary}
            </p>
          </div>

          {/* Subtle Glowing Divider between Tagline and Info Bar */}
          <div className="hero-divider my-4 sm:my-5" aria-hidden="true">
            <span className="hero-divider-line" />
            <span className="hero-divider-star">✦</span>
            <span className="hero-divider-line hero-divider-line--right" />
          </div>

          {/* 4. Unified 2-Column Glass Info Panel: Left [Date + Time stacked] | Right [Digital Clock] */}
          <div className="hero-info-glass w-full max-w-[680px] min-[900px]:max-w-[900px] p-4 sm:p-5 lg:p-6">
            <span className="hero-info-glass-sweep" aria-hidden="true" />

            <div className="relative z-10 grid grid-cols-1 min-[900px]:grid-cols-2 items-stretch gap-4 sm:gap-5 min-[900px]:gap-6">
              {/* LEFT COLUMN: Date Pill on top, Time Pill directly below (equal width, height & radius) */}
              <div className="flex flex-col justify-between gap-3.5 sm:gap-4 w-full">
                <div
                  className={`w-full flex-1 min-h-[52px] sm:min-h-[58px] inline-flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-xl border font-mono-tech font-bold text-xs sm:text-sm uppercase tracking-[0.12em] text-center min-[480px]:whitespace-nowrap backdrop-blur-sm ${
                    isUrgent
                      ? 'bg-red-950/75 border-red-500/50 text-red-300'
                      : 'bg-cyan-950/70 border-cyan-400/35 text-cyan-200'
                  }`}
                >
                  {isUrgent ? (
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                  ) : (
                    <Calendar className="w-4 h-4 text-cyan-300 shrink-0" />
                  )}
                  <span>28-29 JANUARY 2027</span>
                </div>

                <div className="w-full flex-1 min-h-[52px] sm:min-h-[58px] inline-flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-xl border border-white/15 bg-[#090d1a]/85 backdrop-blur-sm text-slate-200 font-mono-tech font-semibold text-xs sm:text-sm uppercase tracking-[0.12em] text-center whitespace-nowrap">
                  <Clock className="w-4 h-4 text-cyan-300 shrink-0" />
                  <span>{siteConfig.dates.timingDisplay}</span>
                </div>
              </div>

              {/* RIGHT COLUMN: Digital Clock stretched cleanly to match combined pill height & width */}
              <div className="w-full h-full flex">{countdownPanel}</div>
            </div>

            {isUrgent && (
              <p className="relative z-10 mt-3 text-center text-xs font-display tracking-wider text-red-400">
                FINAL CONVERGENCE WINDOW — UNDER {siteConfig.dates.urgentThresholdDays} DAYS LEFT
              </p>
            )}
          </div>
        </div>
      ) : (
        <div className="omni-shell-container py-4 flex flex-col min-[900px]:flex-row items-center justify-between gap-4">
          {/* LEFT Group: Date Chip & Time */}
          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm w-full min-[900px]:w-auto justify-center min-[900px]:justify-start">
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border font-mono-tech font-bold backdrop-blur-sm ${
                isUrgent
                  ? 'bg-red-950/75 border-red-500/50 text-red-300'
                  : 'bg-cyan-950/70 border-cyan-400/35 text-cyan-300'
              }`}
            >
              {isUrgent ? <AlertTriangle className="w-4 h-4 shrink-0" /> : <Calendar className="w-4 h-4 shrink-0" />}
              <span>{siteConfig.dates.displayRange}</span>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-white/15 bg-[#090d1a]/80 backdrop-blur-sm text-slate-200 font-mono-tech">
              <Clock className="w-4 h-4 text-cyan-300 shrink-0" />
              <span>{siteConfig.dates.timingDisplay}</span>
            </div>

            {isUrgent && (
              <span className="text-xs font-display tracking-wider text-red-400">
                FINAL CONVERGENCE WINDOW — UNDER {siteConfig.dates.urgentThresholdDays} DAYS LEFT
              </span>
            )}
          </div>

          {/* RIGHT Group: Digital Clock Display */}
          {countdownPanel}
        </div>
      )}
    </section>
  );
}
