import React, { useEffect, useRef, useState } from 'react';
import { siteConfig } from '../config/siteConfig';

function TickerSegment() {
  const formattedTime = siteConfig.dates.timingDisplay.replace(/\s*–\s*/g, '–');
  const institutionText = `${siteConfig.organizer.institution} (Deemed to be University)`;

  return (
    <span className="inline-flex items-center gap-2.5 sm:gap-3 pr-2.5 sm:pr-3">
      <span className="font-display-upright font-bold tracking-wider text-cyan-300">
        {siteConfig.eventTitle}
      </span>
      <span className="text-fuchsia-400" aria-hidden="true">
        ✦
      </span>
      <span className="text-slate-100">{institutionText}</span>
      <span className="text-fuchsia-400" aria-hidden="true">
        ✦
      </span>
      <span className="text-slate-100">{siteConfig.organizer.department}</span>
      <span className="text-fuchsia-400" aria-hidden="true">
        ✦
      </span>
      <span className="font-mono-tech font-semibold text-violet-300">
        {siteConfig.dates.displayRange}
      </span>
      <span className="text-fuchsia-400" aria-hidden="true">
        ✦
      </span>
      <span className="font-mono-tech font-semibold text-fuchsia-300">{formattedTime}</span>
      <span className="text-fuchsia-400" aria-hidden="true">
        ✦
      </span>
    </span>
  );
}

/**
 * Slim full-width announcement ticker directly below the Seven Dimensions strip.
 * Docks directly beneath the sticky navbar on scroll; seamless -50% transform loop at ~60px/s.
 */
export default function AnnouncementTicker() {
  const groupRef = useRef(null);
  const [durationSec, setDurationSec] = useState(36);

  useEffect(() => {
    const el = groupRef.current;
    if (!el) return;

    const updateSpeed = () => {
      const width = el.scrollWidth;
      if (width > 0) {
        // Keep steady ~60px/s pace across all viewport widths (50-70px/s range)
        setDurationSec(Math.max(12, Number((width / 60).toFixed(2))));
      }
    };

    updateSpeed();
    const ro = new ResizeObserver(updateSpeed);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      role="region"
      aria-label="Symposium Announcement"
      className="omni-ticker-bar sticky top-[var(--nav-h)] z-40 w-full h-[var(--ticker-h)] bg-[#070812] border-y border-violet-500/40 shadow-[0_0_14px_rgba(139,92,246,0.12)] flex items-center overflow-x-clip"
    >
      <div className="omni-shell-container overflow-hidden">
        <div
          className="omni-ticker-track items-center text-[13px] sm:text-sm leading-none whitespace-nowrap"
          style={{ '--ticker-duration': `${durationSec}s` }}
        >
          {/* Group 1 (repeats inside group so width exceeds 2560px on ultrawide screens) */}
          <div ref={groupRef} className="omni-ticker-group inline-flex items-center shrink-0">
            <TickerSegment />
            <span className="omni-ticker-repeat-extra inline-flex items-center">
              <TickerSegment />
              <TickerSegment />
            </span>
          </div>

          {/* Group 2 (identical duplicate for seamless -50% loop, hidden from screen readers) */}
          <div
            className="omni-ticker-group omni-ticker-group-duplicate inline-flex items-center shrink-0"
            aria-hidden="true"
          >
            <TickerSegment />
            <span className="omni-ticker-repeat-extra inline-flex items-center">
              <TickerSegment />
              <TickerSegment />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
