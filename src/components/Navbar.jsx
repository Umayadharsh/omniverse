import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Sparkles } from 'lucide-react';
import OmniverseLogo from './OmniverseLogo';
import { useStory } from '../context/StoryContext';
import { assetsConfig } from '../config/assetsConfig';
import { siteConfig } from '../config/siteConfig';

const NAV_LINKS = [
  { to: '/', label: 'HOME' },
  { to: '/about', label: 'ABOUT' },
  { to: '/rules', label: 'RULES' },
  { to: '/prizes', label: 'PRIZES' },
  { to: '/events', label: 'EVENTS' },
  { to: '/contact', label: 'CONTACT US' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { act } = useStory();
  const isFractured = act === 'act3' || act === 'act4';
  const isRestored = act === 'act6';
  const { collegeLogo } = assetsConfig;
  const collegeWebsite = siteConfig.venue?.officialSiteUrl;

  const collegeLogoNode = (
    <span className="nav-brand-college-wrap">
      <img
        src={collegeLogo.src}
        alt={collegeLogo.alt}
        decoding="async"
        className="nav-brand-college-img"
      />
    </span>
  );

  return (
    <header className="sticky top-0 z-50 h-[var(--nav-h)] bg-[#05050a]/90 backdrop-blur-xl border-b border-violet-500/40">
      <div className="omni-shell-container h-full flex items-center justify-between gap-2 sm:gap-4">
        {/* Left Corner Group: Sathyabama Logo | OMNIVERSE '27 Logo */}
        <div className="nav-brand-group">
          {collegeWebsite ? (
            <a
              href={collegeWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-brand-link"
              aria-label={collegeLogo.alt}
            >
              {collegeLogoNode}
            </a>
          ) : (
            <div className="nav-brand-link">{collegeLogoNode}</div>
          )}

          <span className="nav-brand-divider" aria-hidden="true" />

          <Link
            to="/"
            className="nav-brand-omni-link"
            onClick={() => setMobileOpen(false)}
          >
            <OmniverseLogo size="md" fractured={isFractured} restored={isRestored} navResponsive />
          </Link>
        </div>

        {/* Center: Primary Navigation Links */}
        <nav className="hidden lg:flex items-center justify-center gap-3.5 xl:gap-6 shrink-0" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-2 text-[11px] xl:text-xs font-semibold uppercase tracking-[0.11em] xl:tracking-[0.14em] whitespace-nowrap rounded-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/80 ${
                  isActive
                    ? 'text-white drop-shadow-[0_0_8px_rgba(167,139,250,0.55)]'
                    : 'text-slate-300 hover:text-white hover:drop-shadow-[0_0_8px_rgba(192,132,252,0.6)]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-violet-400 to-fuchsia-500 shadow-[0_0_10px_rgba(217,70,239,0.7)]"
                      aria-hidden="true"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right: Register Now CTA + Mobile Hamburger */}
        <div className="flex items-center justify-end gap-1.5 sm:gap-2.5 shrink-0">
          <Link
            to="/dimensions?from=register"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-5 py-1.5 sm:py-2 rounded-full bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-display-upright text-[11px] sm:text-xs tracking-[0.08em] sm:tracking-[0.12em] shadow-[0_0_18px_rgba(168,85,247,0.45)] hover:shadow-[0_0_24px_rgba(217,70,239,0.65)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/80"
          >
            <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-fuchsia-200 shrink-0" />
            <span>REGISTER NOW</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="lg:hidden p-1.5 sm:p-2 rounded-lg border border-violet-400/30 bg-white/5 text-slate-200 hover:text-white cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/80"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden absolute top-full inset-x-0 z-50 border-t border-b border-violet-500/30 bg-[#060710]/98 backdrop-blur-xl shadow-2xl">
          <div className="omni-shell-container py-4 space-y-1.5">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2.5 rounded-lg text-sm font-semibold uppercase tracking-wider transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/80 ${
                    isActive
                      ? 'bg-gradient-to-r from-violet-500/20 to-fuchsia-500/20 text-white border-l-2 border-fuchsia-400'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
