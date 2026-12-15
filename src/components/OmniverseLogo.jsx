import React, { useEffect, useId, useState } from 'react';
import { assetsConfig } from '../config/assetsConfig';

const LOGO_SPARKLES_FULL = [
  { left: '22%', bottom: '18%', size: '2.5px', color: '#5fe7ff', dx: '-3px', dur: '3.2s', delay: '0s' },
  { left: '34%', bottom: '12%', size: '2px', color: '#f472b6', dx: '2px', dur: '3.8s', delay: '0.6s' },
  { left: '46%', bottom: '8%', size: '3px', color: '#5fe7ff', dx: '-2px', dur: '3.4s', delay: '1.3s' },
  { left: '54%', bottom: '14%', size: '2px', color: '#f472b6', dx: '3px', dur: '4.1s', delay: '2.1s' },
  { left: '66%', bottom: '20%', size: '2.5px', color: '#5fe7ff', dx: '2px', dur: '3.6s', delay: '0.9s' },
  { left: '76%', bottom: '16%', size: '2px', color: '#ec4899', dx: '-2px', dur: '3.9s', delay: '1.8s' },
  { left: '28%', bottom: '28%', size: '2px', color: '#e0f2fe', dx: '3px', dur: '4.2s', delay: '2.6s' },
  { left: '60%', bottom: '26%', size: '2.5px', color: '#5fe7ff', dx: '-3px', dur: '3.5s', delay: '1.1s' },
];

const LOGO_SPARKLES_COMPACT = [
  { left: '26%', bottom: '16%', size: '2px', color: '#5fe7ff', dx: '-1px', dur: '3.4s', delay: '0.2s' },
  { left: '50%', bottom: '10%', size: '2px', color: '#f472b6', dx: '1px', dur: '3.9s', delay: '1.4s' },
  { left: '72%', bottom: '18%', size: '2px', color: '#5fe7ff', dx: '-1px', dur: '3.6s', delay: '0.8s' },
];

export default function OmniverseLogo({
  size = 'md',
  fractured = false,
  restored = true,
  navResponsive = false,
}) {
  const uid = useId().replace(/:/g, '');
  const { brandLogo } = assetsConfig;
  const [tabHidden, setTabHidden] = useState(
    typeof document !== 'undefined' ? document.visibilityState === 'hidden' : false
  );

  useEffect(() => {
    const onVisibility = () => setTabHidden(document.visibilityState === 'hidden');
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const isHero = size === 'hero';
  const isMid = size === 'mid';
  const isCompact = size === 'sm' || size === 'md' || navResponsive;
  const sparkles = isCompact ? LOGO_SPARKLES_COMPACT : LOGO_SPARKLES_FULL;

  if (brandLogo.customLogoUrl) {
    return (
      <img
        src={brandLogo.customLogoUrl}
        alt="OMNIVERSE ’27"
        className={isHero ? 'h-16 sm:h-20 w-auto' : size === 'lg' ? 'h-12 w-auto' : 'h-9 w-auto'}
      />
    );
  }

  const sizeClasses = isHero
    ? {
        root: 'hero-logo-root',
        text: 'hero-logo-text',
        vBox: 'hero-logo-vbox',
        year: '',
      }
    : isMid
    ? {
        root: '',
        text: 'mid-logo-text',
        vBox: 'mid-logo-vbox',
        year: '',
      }
    : navResponsive
    ? {
        root: '',
        text: 'nav-brand-omni-text',
        vBox: 'nav-brand-omni-vbox',
        year: 'nav-brand-year',
      }
    : size === 'lg'
    ? {
        root: '',
        text: 'text-3xl sm:text-4xl',
        vBox: 'w-9 h-9 sm:w-11 sm:h-11',
        year: '',
      }
    : size === 'sm'
    ? {
        root: '',
        text: 'text-base sm:text-lg',
        vBox: 'w-6 h-6',
        year: '',
      }
    : {
        root: '',
        text: 'text-lg sm:text-2xl',
        vBox: 'w-7 h-7 sm:w-8 sm:h-8',
        year: '',
      };

  return (
    <div
      data-paused={tabHidden ? 'true' : 'false'}
      className={`logo-root relative inline-flex items-center justify-center select-none group ${sizeClasses.root}`}
    >
      {isHero && <span className="hero-logo-backdrop" aria-hidden="true" />}

      <div className="relative z-10 flex flex-col leading-none">
        <div
          className={`font-display tracking-wider inline-flex items-baseline whitespace-nowrap ${sizeClasses.text}`}
        >
          <span className="relative z-10 text-white logo-wordmark-text">{brandLogo.wordmarkLeft}</span>

          {/* 3D Crystal / Glass Animated V bounded strictly inside its own box */}
          <span
            className={`logo-v-box relative inline-flex items-center justify-center self-center mx-[0.06em] shrink-0 ${sizeClasses.vBox}`}
          >
            {/* Soft edge-free radial energy aura (no flat disc) */}
            <span className="logo-v-aura" aria-hidden="true" />

            {/* Upward drifting sparkle particles contained inside V box */}
            <span className="logo-v-sparkles" aria-hidden="true">
              {sparkles.map((sp, idx) => (
                <span
                  key={idx}
                  className="logo-sparkle"
                  style={{
                    left: sp.left,
                    bottom: sp.bottom,
                    width: sp.size,
                    height: sp.size,
                    backgroundColor: sp.color,
                    boxShadow: `0 0 6px ${sp.color}`,
                    '--sp-dx': sp.dx,
                    '--sp-dur': sp.dur,
                    '--sp-delay': sp.delay,
                  }}
                />
              ))}
            </span>

            {/* Idle vertical float wrapper */}
            <span className="logo-v-float relative z-10 w-full h-full inline-flex items-center justify-center">
              <svg
                viewBox="0 0 48 48"
                className={`logo-v-svg w-full h-full ${restored ? 'logo-v-restored' : ''}`}
                aria-label={brandLogo.wordmarkCenter}
              >
                <defs>
                  {/* Crystal vertical gradient: Cyan -> Violet -> Magenta */}
                  <linearGradient id={`v-body-${uid}`} x1="50%" y1="0%" x2="50%" y2="100%">
                    <stop offset="0%" stopColor="#5fe7ff" />
                    <stop offset="48%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#ec4899" />
                  </linearGradient>

                  {/* Left-facet glass specular gradient */}
                  <linearGradient id={`v-left-facet-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.62" />
                    <stop offset="55%" stopColor="#a5f3fc" stopOpacity="0.24" />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.04" />
                  </linearGradient>

                  {/* Right-facet subtle inner depth shadow */}
                  <linearGradient id={`v-right-depth-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#050510" stopOpacity="0.06" />
                    <stop offset="100%" stopColor="#090418" stopOpacity="0.38" />
                  </linearGradient>

                  {/* Upward travelling energy core pulse gradient */}
                  <linearGradient id={`v-core-${uid}`} x1="0%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="#ec4899" stopOpacity="0" />
                    <stop offset="40%" stopColor="#a5f3fc" stopOpacity="0.55" />
                    <stop offset="55%" stopColor="#ffffff" stopOpacity="0.88" />
                    <stop offset="75%" stopColor="#5fe7ff" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#5fe7ff" stopOpacity="0" />
                  </linearGradient>

                  {/* Diagonal shine sweep gradient */}
                  <linearGradient id={`v-shine-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                    <stop offset="50%" stopColor="#ffffff" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                  </linearGradient>

                  {/* Orbit Ring A (Cyan -> Violet) & Ring B (Pink -> Violet) */}
                  <linearGradient id={`orbit-a-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#5fe7ff" stopOpacity="0.95" />
                    <stop offset="55%" stopColor="#8b5cf6" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#5fe7ff" stopOpacity="0.1" />
                  </linearGradient>
                  <linearGradient id={`orbit-b-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#ff4fd8" stopOpacity="0.9" />
                    <stop offset="55%" stopColor="#a855f7" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#5fe7ff" stopOpacity="0.12" />
                  </linearGradient>

                  <clipPath id={`v-clip-${uid}`}>
                    <path d="M8 8 L18.5 8 L24 31.5 L29.5 8 L40 8 L27.5 41 L20.5 41 Z" />
                  </clipPath>
                </defs>

                {/* Orbit Ring A (~8.5s clockwise) */}
                <g transform="rotate(-24 24 24)">
                  <g className="logo-orbit-cw">
                    <ellipse
                      cx="24"
                      cy="24"
                      rx="20"
                      ry="8.5"
                      fill="none"
                      stroke={`url(#orbit-a-${uid})`}
                      strokeWidth="1.05"
                      strokeDasharray={fractured ? '4 3' : 'none'}
                    />
                    {/* Fading orbital trail & bright cyan dot */}
                    <path
                      d="M39 17.6 A20 8.5 0 0 1 44 24"
                      fill="none"
                      stroke="#5fe7ff"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      opacity="0.7"
                    />
                    <circle cx="44" cy="24" r="1.8" fill="#e0f7ff" />
                    <circle cx="44" cy="24" r="3.4" fill="#5fe7ff" opacity="0.38" />
                  </g>
                </g>

                {/* Orbit Ring B (~14s counter-clockwise) */}
                <g transform="rotate(26 24 24)">
                  <g className="logo-orbit-ccw">
                    <ellipse
                      cx="24"
                      cy="24"
                      rx="19.5"
                      ry="8"
                      fill="none"
                      stroke={`url(#orbit-b-${uid})`}
                      strokeWidth="0.95"
                      strokeDasharray={fractured ? '4 3' : 'none'}
                    />
                    {/* Fading orbital trail & bright pink dot */}
                    <path
                      d="M4.5 24 A19.5 8 0 0 0 9.8 30.2"
                      fill="none"
                      stroke="#ff4fd8"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      opacity="0.65"
                    />
                    <circle cx="4.5" cy="24" r="1.6" fill="#fdf2f8" />
                    <circle cx="4.5" cy="24" r="3.1" fill="#ec4899" opacity="0.38" />
                  </g>
                </g>

                {/* Base 3D Crystal V Silhouette */}
                <path
                  d="M8 8 L18.5 8 L24 31.5 L29.5 8 L40 8 L27.5 41 L20.5 41 Z"
                  fill={`url(#v-body-${uid})`}
                />

                {/* Clipped 3D Facets, Energy Core Pulse & Diagonal Shine */}
                <g clipPath={`url(#v-clip-${uid})`}>
                  {/* Left bevel crystal facet */}
                  <polygon points="8,8 18.5,8 24,31.5 24,41 20.5,41" fill={`url(#v-left-facet-${uid})`} />
                  {/* Right bevel depth shadow */}
                  <polygon points="29.5,8 40,8 27.5,41 24,41 24,31.5" fill={`url(#v-right-depth-${uid})`} />

                  {/* Upward-travelling energy core pulse (~4.5s) */}
                  <rect
                    x="6"
                    y="6"
                    width="36"
                    height="24"
                    fill={`url(#v-core-${uid})`}
                    className="logo-v-core"
                  />

                  {/* Diagonal glass shine sweep (~7s) */}
                  <rect
                    x="2"
                    y="4"
                    width="18"
                    height="42"
                    fill={`url(#v-shine-${uid})`}
                    className="logo-v-shine"
                  />
                </g>

                {/* Crisp bright inner highlight along the left edge & thin white crystal rim */}
                <path
                  d="M9.4 9.2 L21.2 39.5"
                  fill="none"
                  stroke="#ffffff"
                  strokeOpacity="0.82"
                  strokeWidth="1.15"
                  strokeLinecap="round"
                />
                <path
                  d="M8 8 L18.5 8 L24 31.5 L29.5 8 L40 8 L27.5 41 L20.5 41 Z"
                  fill="none"
                  stroke="#f0f9ff"
                  strokeOpacity="0.72"
                  strokeWidth="0.9"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </span>

          <span className="relative z-10 text-white logo-wordmark-text">{brandLogo.wordmarkRight}</span>

          {/* Highlighted '27 Blended Wordmark Superscript (No Pill) */}
          <span className={`logo-year-wrap font-display ${sizeClasses.year}`}>
            <span className="logo-year-text">{brandLogo.year}</span>
          </span>
        </div>

        {size === 'lg' && (
          <span className="text-[10px] tracking-[0.28em] text-slate-400 uppercase font-semibold mt-0.5">
            {brandLogo.subtitle}
          </span>
        )}
      </div>
    </div>
  );
}
