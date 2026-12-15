import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Compass, ArrowUpRight, Sparkles, Info, Ticket } from 'lucide-react';
import { dimensionsConfig } from '../config/dimensionsConfig';
import { getEventsByDimension } from '../data/events';
import { getRegistrationUrl, REGISTRATION_NOTICE } from '../config/registration';
import { useStory } from '../context/StoryContext';
import CharacterSilhouette from './CharacterSilhouette';

export default function DimensionsExplorer() {
  const { activatedDimensions, activateDimension, prefersReducedMotion } = useStory();
  const { pathname } = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [hoveredId, setHoveredId] = useState(null);
  const cardsGridRef = useRef(null);

  useEffect(() => {
    if (pathname !== '/dimensions' || searchParams.get('from') !== 'register') return;

    let cancelled = false;
    const cancelAutoScroll = () => {
      cancelled = true;
    };

    window.addEventListener('wheel', cancelAutoScroll, { passive: true, once: true });
    window.addEventListener('touchstart', cancelAutoScroll, { passive: true, once: true });
    window.addEventListener('keydown', cancelAutoScroll, { passive: true, once: true });

    const timer = setTimeout(() => {
      if (!cancelled && cardsGridRef.current) {
        const rect = cardsGridRef.current.getBoundingClientRect();
        const targetY = Math.max(0, window.scrollY + rect.top - 100);
        window.scrollTo({
          top: targetY,
          behavior: prefersReducedMotion ? 'instant' : 'smooth',
        });
      }

      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete('from');
      setSearchParams(nextParams, { replace: true });
    }, 340);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('wheel', cancelAutoScroll);
      window.removeEventListener('touchstart', cancelAutoScroll);
      window.removeEventListener('keydown', cancelAutoScroll);
    };
  }, [pathname, searchParams, setSearchParams, prefersReducedMotion]);

  return (
    <section id="dimensions-explorer" className="relative py-16 sm:py-24 bg-[#050509] border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-mono-tech uppercase tracking-[0.24em] text-violet-400">
              Interactive Seven Dimensions Explorer
            </span>
            <h2 className="font-display text-3xl sm:text-5xl text-white mt-2">
              Choose Your Dimension
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-2xl">
              Tap or hover any dimension node to awaken its guardian’s energy signature, inspect its events, or enter the realm.
            </p>
          </div>
          <Link
            to="/dimensions"
            className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-violet-400/40 bg-violet-500/10 hover:bg-violet-500/20 text-violet-200 font-display tracking-wider text-sm transition"
          >
            <Compass className="w-4 h-4" />
            Full Dimensions Matrix
          </Link>
        </div>

        {/* Single page-level registration guidance notice */}
        <p className="mb-6 flex items-center gap-2 text-xs text-slate-400 font-mono-tech">
          <Info className="w-3.5 h-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
          <span>{REGISTRATION_NOTICE}</span>
        </p>

        <div ref={cardsGridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dimensionsConfig.map((dim, index) => {
            const dimEvents = getEventsByDimension(dim.id);
            const isHovered = hoveredId === dim.id;
            const isActivated = activatedDimensions.includes(dim.id);
            const activeLook = isHovered || isActivated;

            return (
              <motion.div
                key={dim.id}
                onMouseEnter={() => setHoveredId(dim.id)}
                onMouseLeave={() => setHoveredId(null)}
                onTouchStart={() => {
                  setHoveredId(dim.id);
                  activateDimension(dim.id);
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -6, scale: 1.015 }}
                transition={{ duration: 0.25 }}
                className={`group relative overflow-hidden rounded-2xl border p-5 flex flex-col justify-between transition-all duration-300 ${
                  index === 0 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
                style={{
                  background: `linear-gradient(155deg, ${dim.colors.darkBg} 0%, #070811 72%)`,
                  borderColor: activeLook ? dim.colors.primary : 'rgba(255,255,255,0.12)',
                  boxShadow: activeLook
                    ? `0 18px 42px -12px ${dim.colors.glow}`
                    : '0 12px 30px rgba(0,0,0,0.6)',
                }}
              >
                {/* Atmospheric Corner Glow */}
                <div
                  className="pointer-events-none absolute -right-10 -top-10 w-44 h-44 rounded-full blur-3xl transition-opacity duration-500"
                  style={{
                    backgroundColor: dim.colors.primary,
                    opacity: activeLook ? 0.35 : 0.14,
                  }}
                />

                {/* Top Header + Guardian Silhouette */}
                <div className="relative z-10 flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-mono-tech uppercase tracking-wider px-2.5 py-0.5 rounded-full border mb-3"
                      style={{
                        color: dim.colors.accent,
                        borderColor: dim.colors.border,
                        backgroundColor: `${dim.colors.primary}18`,
                      }}
                    >
                      <Sparkles className="w-3 h-3" />
                      Dimension 0{dim.number}
                    </div>

                    <h3
                      className="font-display text-3xl leading-none tracking-wide"
                      style={{ color: dim.colors.primary }}
                    >
                      {dim.name}
                    </h3>
                    <p className="text-xs font-semibold text-slate-200 mt-1">
                      Guardian: {dim.guardian}
                    </p>
                    <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                      {dim.tagline}
                    </p>
                  </div>

                  {/* Character Silhouette Preview */}
                  <div className="w-28 h-36 shrink-0 -mt-2">
                    <CharacterSilhouette
                      characterKey={dim.characterKey}
                      colorPrimary={dim.colors.primary}
                      colorSecondary={dim.colors.secondary}
                      mode={activeLook ? 'active' : 'awakened'}
                      className="w-full h-full"
                    />
                  </div>
                </div>

                {/* Quick Access Event Pills */}
                <div className="relative z-10 mt-4 pt-4 border-t border-white/10">
                  <p className="text-[10px] font-mono-tech uppercase tracking-widest text-slate-400 mb-2">
                    Events in this dimension ({dimEvents.length})
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {dimEvents.map((ev) => (
                      <Link
                        key={ev.slug}
                        to={`/events/${ev.slug}`}
                        className="px-2.5 py-1 rounded-md text-xs font-medium bg-black/50 hover:bg-black/80 border border-white/15 text-slate-200 hover:text-white transition"
                      >
                        {ev.brandName} <span className="text-slate-400">· {ev.name}</span>
                      </Link>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={dim.registrationUrl || getRegistrationUrl(dim.id)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => activateDimension(dim.id)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl font-display text-base tracking-wider text-white bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-500 hover:to-orange-400 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      <Ticket className="w-4 h-4 shrink-0" />
                      Register
                    </a>

                    <Link
                      to={`/dimensions/${dim.slug}`}
                      onClick={() => activateDimension(dim.id)}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl font-display text-base tracking-wider text-white border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                      style={{
                        backgroundColor: activeLook ? `${dim.colors.primary}30` : 'rgba(255,255,255,0.05)',
                        borderColor: dim.colors.primary,
                      }}
                    >
                      Explore Dimension
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
