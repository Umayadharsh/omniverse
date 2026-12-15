import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Building2, ExternalLink } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { assetsConfig } from '../config/assetsConfig';

export default function AboutSathyabamaSection() {
  const [imageMissing, setImageMissing] = useState(false);
  const [parallaxY, setParallaxY] = useState(0);
  const mediaRef = useRef(null);
  const { campusImage } = assetsConfig;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    let rafId = null;
    const updateParallax = () => {
      rafId = null;
      if (!mediaRef.current) return;
      const rect = mediaRef.current.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
      const clamped = Math.max(-1, Math.min(1, progress));
      setParallaxY(Number((clamped * -14).toFixed(2)));
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section id="sathyabama" className="relative py-16 sm:py-20 bg-[#05050a] border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Institutional Info */}
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-mono-tech uppercase tracking-[0.24em] text-amber-400">
              Host Institution &amp; Nexus Campus
            </span>
            <h2 className="font-display text-3xl sm:text-5xl text-white leading-none">
              {siteConfig.organizer.institution}
            </h2>
            <p className="text-xs font-mono-tech uppercase tracking-wider text-cyan-300">
              {siteConfig.organizer.department}
            </p>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {siteConfig.aboutInstitution.intro}
            </p>
            <p className="text-sm text-slate-400 leading-relaxed">
              {siteConfig.aboutInstitution.campusOverview}
            </p>

            {/* Venue & Map Card */}
            <div className="rounded-xl fractured-glass-card border border-white/10 p-4 space-y-2.5">
              <div className="flex items-start gap-2.5">
                <Building2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div className="text-xs sm:text-sm">
                  <p className="font-semibold text-white">{siteConfig.venue.name}</p>
                  <p className="text-slate-400">{siteConfig.venue.campusDetails}</p>
                  <p className="text-slate-400 mt-1">{siteConfig.venue.specificHall}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={siteConfig.venue.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/40 text-amber-200 text-xs font-display tracking-wider transition"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  Open Campus Map
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href={siteConfig.venue.officialSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 text-xs font-semibold transition"
                >
                  Official Website
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Single Large Campus Image (16:9, Ken Burns + light scroll parallax) */}
          <div className="lg:col-span-7 w-full">
            <figure
              ref={mediaRef}
              className="relative w-full aspect-video overflow-hidden rounded-2xl border border-violet-500/45 bg-[#080a14] shadow-[0_20px_50px_rgba(0,0,0,0.7)]"
            >
              {!imageMissing && campusImage?.src ? (
                <div
                  className="w-full h-full will-change-transform"
                  style={{ transform: `translate3d(0, ${parallaxY}px, 0) scale(1.06)` }}
                >
                  <img
                    src={campusImage.src}
                    alt={campusImage.alt}
                    width={campusImage.width}
                    height={campusImage.height}
                    loading="lazy"
                    decoding="async"
                    onError={() => setImageMissing(true)}
                    className="omni-campus-kenburns w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#0b0d1b] via-[#090a14] to-[#130b24]">
                  <Building2 className="w-10 h-10 text-violet-300/75 mb-2" />
                  <p className="font-display text-xl text-slate-200 tracking-wide">
                    Campus image coming soon
                  </p>
                </div>
              )}

              {/* Bottom Dark Gradient Overlay & Caption Bar */}
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#05050a]/95 via-[#05050a]/55 to-transparent px-4 sm:px-5 py-3.5">
                <p className="text-xs sm:text-sm font-semibold text-white">
                  {campusImage?.caption || 'Sathyabama Institute of Science and Technology, Chennai'}
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
