import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useStory } from '../context/StoryContext';
import { dimensionsConfig } from '../config/dimensionsConfig';

// Central toggle & tuning configuration for site-wide ambient effects
export const AMBIENT_CONFIG = {
  enabled: true,
  desktopParticleCount: 24,
  mobileParticleCount: 10,
  lightningMinMs: 8000,
  lightningMaxMs: 20000,
  lightningDurationMs: 240,
  glitchMinMs: 6000,
  glitchMaxMs: 15000,
  glitchDurationMs: 220,
  enableParticles: true,
  enableLightning: true,
  enableFog: true,
  enableHeadingGlitch: true,
  enableScrollReveal: true,
  enableCardShimmer: true,
  enableDividerPulse: true,
};

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export default function AmbientEffects() {
  const { act, prefersReducedMotion } = useStory();
  const { pathname } = useLocation();
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [tabHidden, setTabHidden] = useState(
    typeof document !== 'undefined' ? document.visibilityState === 'hidden' : false
  );
  const [lightningActive, setLightningActive] = useState(false);

  const lightningTimerRef = useRef(null);
  const lightningOffTimerRef = useRef(null);
  const glitchTimerRef = useRef(null);
  const glitchOffTimerRef = useRef(null);
  const activeHeadingRef = useRef(null);

  const isStorySequence = act === 'act2' || act === 'act3' || act === 'act4' || act === 'act5';
  const isAmbientActive =
    AMBIENT_CONFIG.enabled && !prefersReducedMotion && !isStorySequence && !tabHidden;

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    const onVis = () => setTabHidden(document.visibilityState === 'hidden');
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  // Toggle scoped body classes for hover shimmer & travelling section divider light pulses
  useEffect(() => {
    const cls = document.body.classList;
    if (AMBIENT_CONFIG.enabled && !prefersReducedMotion && !isStorySequence && !tabHidden) {
      if (AMBIENT_CONFIG.enableCardShimmer) cls.add('omni-ambient-shimmer-on');
      if (AMBIENT_CONFIG.enableDividerPulse) cls.add('omni-ambient-divider-on');
    } else {
      cls.remove('omni-ambient-shimmer-on', 'omni-ambient-divider-on');
    }
    return () => {
      cls.remove('omni-ambient-shimmer-on', 'omni-ambient-divider-on');
    };
  }, [prefersReducedMotion, isStorySequence, tabHidden]);

  // Deterministic particle layout seeded once with the 7 dimension colours
  const particles = useMemo(() => {
    const count = isMobile
      ? AMBIENT_CONFIG.mobileParticleCount
      : AMBIENT_CONFIG.desktopParticleCount;
    const colors = dimensionsConfig.map((d) => d.colors.primary);

    return Array.from({ length: count }, (_, idx) => {
      const seed = (idx * 37 + 13) % 100;
      const seedB = (idx * 53 + 29) % 100;
      return {
        id: idx,
        left: `${(idx / count) * 94 + (seed % 6)}%`,
        size: `${2 + (idx % 3)}px`,
        color: colors[idx % colors.length],
        duration: `${16 + (seed % 14)}s`,
        delay: `${-((seedB / 100) * 18).toFixed(2)}s`,
        driftX: `${(seed % 2 === 0 ? 1 : -1) * (10 + (seedB % 18))}px`,
        opacity: 0.18 + (idx % 3) * 0.08,
      };
    });
  }, [isMobile]);

  // Occasional faint background lightning flicker (8-20s random interval, <300ms)
  useEffect(() => {
    clearTimeout(lightningTimerRef.current);
    clearTimeout(lightningOffTimerRef.current);
    setLightningActive(false);

    if (!isAmbientActive || !AMBIENT_CONFIG.enableLightning) return;

    const scheduleNext = () => {
      const wait = randomBetween(AMBIENT_CONFIG.lightningMinMs, AMBIENT_CONFIG.lightningMaxMs);
      lightningTimerRef.current = setTimeout(() => {
        setLightningActive(true);
        lightningOffTimerRef.current = setTimeout(() => {
          setLightningActive(false);
          scheduleNext();
        }, AMBIENT_CONFIG.lightningDurationMs);
      }, wait);
    };

    scheduleNext();
    return () => {
      clearTimeout(lightningTimerRef.current);
      clearTimeout(lightningOffTimerRef.current);
    };
  }, [isAmbientActive]);

  // Random glitch pulse on one visible section heading at a time (6-15s random interval, <250ms)
  useEffect(() => {
    clearTimeout(glitchTimerRef.current);
    clearTimeout(glitchOffTimerRef.current);
    if (activeHeadingRef.current) {
      activeHeadingRef.current.classList.remove('omni-ambient-heading-glitch');
      activeHeadingRef.current = null;
    }

    if (!isAmbientActive || !AMBIENT_CONFIG.enableHeadingGlitch) return;

    const scheduleGlitch = () => {
      const wait = randomBetween(AMBIENT_CONFIG.glitchMinMs, AMBIENT_CONFIG.glitchMaxMs);
      glitchTimerRef.current = setTimeout(() => {
        const headings = Array.from(document.querySelectorAll('main section h2')).filter((el) => {
          const rect = el.getBoundingClientRect();
          return rect.bottom > 0 && rect.top < window.innerHeight;
        });

        if (headings.length > 0) {
          const pick = headings[Math.floor(Math.random() * headings.length)];
          activeHeadingRef.current = pick;
          pick.classList.add('omni-ambient-heading-glitch');
          glitchOffTimerRef.current = setTimeout(() => {
            pick.classList.remove('omni-ambient-heading-glitch');
            if (activeHeadingRef.current === pick) activeHeadingRef.current = null;
          }, AMBIENT_CONFIG.glitchDurationMs);
        }

        scheduleGlitch();
      }, wait);
    };

    scheduleGlitch();
    return () => {
      clearTimeout(glitchTimerRef.current);
      clearTimeout(glitchOffTimerRef.current);
      if (activeHeadingRef.current) {
        activeHeadingRef.current.classList.remove('omni-ambient-heading-glitch');
        activeHeadingRef.current = null;
      }
    };
  }, [isAmbientActive, pathname]);

  // Once-only scroll-reveal for below-the-fold sections & cards with gentle stagger
  useEffect(() => {
    if (!AMBIENT_CONFIG.enabled || !AMBIENT_CONFIG.enableScrollReveal || prefersReducedMotion) {
      return;
    }

    const targets = Array.from(
      document.querySelectorAll(
        'main > section, #dimensions-explorer .grid > div, #events-catalogue article'
      )
    ).filter(
      (el) =>
        el.getAttribute('aria-label') !== 'Symposium Countdown' &&
        !el.querySelector(':scope > .animate-fog-drift')
    );

    if (targets.length === 0) return;

    const vh = window.innerHeight || 800;
    const toObserve = [];

    targets.forEach((el, index) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.96) {
        el.classList.remove('omni-ambient-reveal');
        el.classList.add('omni-ambient-revealed');
      } else if (!el.classList.contains('omni-ambient-revealed')) {
        el.classList.add('omni-ambient-reveal');
        el.style.transitionDelay = `${(index % 4) * 55}ms`;
        toObserve.push(el);
      }
    });

    if (toObserve.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('omni-ambient-reveal');
            entry.target.classList.add('omni-ambient-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    toObserve.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      targets.forEach((el) => {
        el.style.transitionDelay = '';
      });
    };
  }, [pathname, prefersReducedMotion]);

  if (!AMBIENT_CONFIG.enabled || prefersReducedMotion || isStorySequence) {
    return null;
  }

  return (
    <div
      className="omni-ambient-layer fixed inset-0 z-[5] pointer-events-none overflow-hidden"
      data-paused={tabHidden ? 'true' : 'false'}
      aria-hidden="true"
    >
      {/* Slow drifting background fog gradients */}
      {AMBIENT_CONFIG.enableFog && (
        <div
          className="omni-ambient-fog absolute -inset-24 opacity-45"
          style={{
            background:
              'radial-gradient(ellipse at 20% 25%, rgba(56,189,248,0.07), transparent 52%), radial-gradient(ellipse at 82% 65%, rgba(139,92,246,0.08), transparent 55%), radial-gradient(ellipse at 45% 85%, rgba(236,72,153,0.05), transparent 50%)',
          }}
        />
      )}

      {/* Faint background lightning flicker */}
      {AMBIENT_CONFIG.enableLightning && (
        <div
          className={`absolute inset-0 bg-cyan-200 transition-opacity duration-75 ${
            lightningActive ? 'opacity-[0.045]' : 'opacity-0'
          }`}
        />
      )}

      {/* Drifting energy/dust particles using 7 dimension colours */}
      {AMBIENT_CONFIG.enableParticles &&
        particles.map((p) => (
          <span
            key={p.id}
            className="omni-ambient-particle absolute bottom-[-16px] rounded-full"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              boxShadow: `0 0 8px ${p.color}`,
              '--p-dur': p.duration,
              '--p-delay': p.delay,
              '--p-drift-x': p.driftX,
              '--p-opacity': p.opacity,
            }}
          />
        ))}
    </div>
  );
}
