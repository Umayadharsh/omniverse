import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Atom,
  Shield,
  Brain,
  Palette,
  Gamepad2,
  Flame,
  Briefcase,
  ArrowUpRight,
} from 'lucide-react';
import { dimensionsConfig } from '../config/dimensionsConfig';
import { useStory } from '../context/StoryContext';

const STRIP_META = {
  innovaverse: {
    displayName: 'Innovaverse',
    shortTagline: 'PaperX & Sprint6 4-hour hackathon',
    icon: Atom,
  },
  technoverse: {
    displayName: 'Technoverse',
    shortTagline: 'Escape Room & Capture the Flag',
    icon: Shield,
  },
  cogniverse: {
    displayName: 'Cogniverse',
    shortTagline: 'BrainByte quiz & CrossFire debate',
    icon: Brain,
  },
  creativerse: {
    displayName: 'Creativerse',
    shortTagline: 'PixelForge, Scrollstopper & CineCraft',
    icon: Palette,
  },
  gameverse: {
    displayName: 'Gameverse',
    shortTagline: 'Trace Route & Road to Booyah',
    icon: Gamepad2,
  },
  fusionverse: {
    displayName: 'Fusionverse',
    shortTagline: 'AlterEgo cosplay & AdVenture',
    icon: Flame,
  },
  brandverse: {
    displayName: 'Brandverse',
    shortTagline: 'Shark Tank & Brandstorm strategy',
    icon: Briefcase,
  },
};

/**
 * Horizontal Seven Dimensions Navigation Strip positioned directly below Navbar.
 * Scrolls normally with the page and aligns cleanly on the shared shell container.
 */
export default function DimensionStrip() {
  const { activatedDimensions, activateDimension } = useStory();

  return (
    <section
      aria-label="Explore the Seven Dimensions"
      className="static bg-[#060710]/94 backdrop-blur-md border-b border-violet-500/30 overflow-x-clip"
    >
      <div className="omni-shell-container py-2 sm:py-2.5">
        {/* Header Row */}
        <div className="flex items-center justify-between gap-3 mb-2">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 min-w-0">
            <h2 className="font-display-upright text-xs sm:text-sm tracking-[0.14em] bg-gradient-to-r from-cyan-300 via-violet-300 to-pink-400 bg-clip-text text-transparent">
              EXPLORE THE SEVEN DIMENSIONS
            </h2>
            <p className="hidden md:block text-[10px] font-mono-tech uppercase tracking-[0.18em] text-slate-400">
              SEVEN WORLDS. SEVEN EXPERIENCES. INFINITE POSSIBILITIES.
            </p>
          </div>

          <Link
            to="/dimensions"
            className="shrink-0 inline-flex items-center gap-1 text-[11px] font-mono-tech uppercase tracking-wider text-cyan-300 hover:text-pink-300 transition-colors"
          >
            <span>ALL PORTALS</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Seven Equal-Width Cards (Desktop) / Horizontal Scroll-Snap Row (Mobile & Tablet) */}
        <div className="flex lg:grid lg:grid-cols-7 gap-2 sm:gap-2.5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar pb-0.5">
          {dimensionsConfig.map((dim) => {
            const meta = STRIP_META[dim.id] || {
              displayName: dim.name,
              shortTagline: dim.tagline,
              icon: Atom,
            };
            const Icon = meta.icon;
            const isLit = activatedDimensions.includes(dim.id);

            return (
              <NavLink
                key={dim.id}
                to={`/dimensions/${dim.slug}`}
                onClick={() => activateDimension(dim.id)}
                className={({ isActive }) =>
                  `group relative snap-start shrink-0 w-[166px] sm:w-[186px] lg:w-auto rounded-xl bg-[#0a0c18]/90 border px-2.5 py-2 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] overflow-hidden ${
                    isActive ? 'bg-[#101428]' : 'hover:bg-[#0e1222]'
                  }`
                }
                style={({ isActive }) => ({
                  borderColor: isActive || isLit ? dim.colors.primary : 'rgba(255,255,255,0.1)',
                  boxShadow: isActive ? `0 0 16px ${dim.colors.glow}` : undefined,
                })}
              >
                {({ isActive }) => (
                  <>
                    <div>
                      {/* Top Row: Icon Tile + Status Dot */}
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span
                          className="w-6 h-6 rounded-md flex items-center justify-center border shrink-0 transition-transform duration-200 group-hover:scale-105"
                          style={{
                            color: dim.colors.primary,
                            borderColor: dim.colors.border,
                            backgroundColor: `${dim.colors.primary}1a`,
                          }}
                        >
                          <Icon className="w-3.5 h-3.5" />
                        </span>

                        <span
                          className="w-1.5 h-1.5 rounded-full shrink-0 transition-transform duration-200 group-hover:scale-125"
                          style={{
                            backgroundColor: dim.colors.primary,
                            boxShadow: `0 0 8px ${dim.colors.primary}`,
                          }}
                          aria-hidden="true"
                        />
                      </div>

                      {/* Full Dimension Name — NEVER truncated with ellipsis */}
                      <p
                        className="font-display-upright font-extrabold text-[clamp(0.76rem,0.92vw,0.92rem)] leading-[1.12] tracking-wide whitespace-normal break-words"
                        style={{ color: isActive ? '#ffffff' : dim.colors.accent }}
                      >
                        {meta.displayName}
                      </p>

                      {/* Short Tagline (2 lines max, ellipsis allowed ONLY here) */}
                      <p className="mt-1 text-[10px] leading-snug text-slate-400 line-clamp-2">
                        {meta.shortTagline}
                      </p>
                    </div>

                    {/* Bottom Dimension-Coloured Accent Line */}
                    <span
                      className={`mt-2 block h-[2px] w-full rounded-full transition-all duration-200 ${
                        isActive ? 'opacity-100' : 'opacity-65 group-hover:opacity-100'
                      }`}
                      style={{
                        backgroundColor: dim.colors.primary,
                        boxShadow: `0 0 10px ${dim.colors.primary}`,
                      }}
                      aria-hidden="true"
                    />
                  </>
                )}
              </NavLink>
            );
          })}
        </div>
      </div>
    </section>
  );
}
