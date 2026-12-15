import React, { useMemo, useState } from 'react';
import { ExternalLink, ShieldAlert, Sparkles } from 'lucide-react';
import { dimensionsConfig, getDimensionById } from '../config/dimensionsConfig';
import { eventsData, getEventsByDimension } from '../data/events';
import { getRegistrationUrl } from '../config/registration';
import { siteConfig } from '../config/siteConfig';
import { useStory } from '../context/StoryContext';
import OmniverseLogo from './OmniverseLogo';

export default function HolographicPassBuilder({
  initialDimensionId = 'innovaverse',
  initialEventSlug = '',
}) {
  const { prefersReducedMotion } = useStory();
  const [participantName, setParticipantName] = useState('');
  const [collegeName, setCollegeName] = useState('');
  const [dimensionId, setDimensionId] = useState(initialDimensionId || 'innovaverse');

  const dimensionEvents = useMemo(() => getEventsByDimension(dimensionId), [dimensionId]);
  const [eventSlug, setEventSlug] = useState(
    initialEventSlug || dimensionEvents[0]?.slug || eventsData[0].slug
  );

  // Sync event selection if user switches dimension
  const handleDimensionChange = (nextDimId) => {
    setDimensionId(nextDimId);
    const evs = getEventsByDimension(nextDimId);
    if (evs.length > 0) {
      setEventSlug(evs[0].slug);
    }
  };

  const selectedDim = getDimensionById(dimensionId) || dimensionsConfig[0];
  const selectedEvent =
    eventsData.find((e) => e.slug === eventSlug) || dimensionEvents[0] || eventsData[0];

  // 3D Card Tilt state
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handlePointerMove = (e) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - py) * 16,
      rotateY: (px - 0.5) * 18,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const previewPassId = `OMNI27-${selectedDim.name.slice(0, 4).toUpperCase()}-PREVIEW`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* Left Controls Form */}
      <div className="lg:col-span-6 space-y-4">
        <div>
          <label className="block text-xs font-mono-tech uppercase tracking-wider text-slate-300 mb-1.5">
            Participant Name
          </label>
          <input
            type="text"
            value={participantName}
            onChange={(e) => setParticipantName(e.target.value)}
            placeholder="Enter your full name"
            className="w-full px-4 py-2.5 rounded-lg bg-[#090c17] border border-white/15 focus:border-cyan-400 focus:outline-none text-sm text-white placeholder:text-slate-500"
          />
        </div>

        <div>
          <label className="block text-xs font-mono-tech uppercase tracking-wider text-slate-300 mb-1.5">
            College / Institution Name
          </label>
          <input
            type="text"
            value={collegeName}
            onChange={(e) => setCollegeName(e.target.value)}
            placeholder="Enter your college name"
            className="w-full px-4 py-2.5 rounded-lg bg-[#090c17] border border-white/15 focus:border-cyan-400 focus:outline-none text-sm text-white placeholder:text-slate-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-mono-tech uppercase tracking-wider text-slate-300 mb-1.5">
              Select Dimension
            </label>
            <select
              value={dimensionId}
              onChange={(e) => handleDimensionChange(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#090c17] border border-white/15 focus:border-cyan-400 focus:outline-none text-sm text-white"
            >
              {dimensionsConfig.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.number}. {d.name} ({d.guardian})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-mono-tech uppercase tracking-wider text-slate-300 mb-1.5">
              Select Event
            </label>
            <select
              value={selectedEvent.slug}
              onChange={(e) => setEventSlug(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#090c17] border border-white/15 focus:border-cyan-400 focus:outline-none text-sm text-white"
            >
              {dimensionEvents.map((ev) => (
                <option key={ev.slug} value={ev.slug}>
                  {ev.brandName} — {ev.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="rounded-xl border border-amber-500/30 bg-amber-950/25 p-3.5 flex items-start gap-2.5 text-xs text-amber-200/90">
          <ShieldAlert className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
          <p>{siteConfig.registration.note}</p>
        </div>

        {/* Official Google Form Redirect CTA */}
        <a
          href={selectedDim.registrationUrl || getRegistrationUrl(selectedDim.id)}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-orange-500 hover:from-red-500 hover:to-orange-400 text-white font-display text-xl tracking-wider shadow-[0_0_24px_rgba(239,68,68,0.45)] transition"
        >
          <Sparkles className="w-5 h-5" />
          Proceed to Official Google Form
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      {/* Right Live 3D Holographic Participant Access Pass */}
      <div className="lg:col-span-6 flex flex-col items-center">
        <div
          className="w-full max-w-md perspective-[1100px]"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          <div
            className="relative rounded-2xl overflow-hidden border p-6 transition-transform duration-200 ease-out"
            style={{
              transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              background: `linear-gradient(135deg, ${selectedDim.colors.darkBg} 0%, #070812 58%, #0d1020 100%)`,
              borderColor: selectedDim.colors.primary,
              boxShadow: `0 25px 60px -15px ${selectedDim.colors.glow}, inset 0 1px 0 rgba(255,255,255,0.25)`,
            }}
          >
            {/* Holographic Shimmer Layer */}
            <div className="absolute inset-0 holo-foil pointer-events-none opacity-65" />

            {/* Top Card Header */}
            <div className="relative z-10 flex items-center justify-between gap-2 pb-4 border-b border-white/15">
              <OmniverseLogo size="sm" restored />
              <span
                className="px-2.5 py-0.5 rounded-full text-[10px] font-mono-tech font-bold uppercase tracking-wider border"
                style={{
                  color: selectedDim.colors.accent,
                  borderColor: selectedDim.colors.border,
                  backgroundColor: `${selectedDim.colors.primary}25`,
                }}
              >
                LIVE PREVIEW PASS
              </span>
            </div>

            {/* Pass Banner */}
            <div className="relative z-10 mt-4">
              <p className="text-[10px] font-mono-tech uppercase tracking-[0.26em] text-slate-400">
                OMNIVERSE 2027 PARTICIPANT ACCESS PASS
              </p>
              <h3 className="font-display text-2xl sm:text-3xl text-white mt-1 truncate">
                {participantName.trim() || 'YOUR NAME HERE'}
              </h3>
              <p className="text-xs text-slate-300 truncate">
                {collegeName.trim() || 'Your College / Institution'}
              </p>
            </div>

            {/* Dimension & Event Readout */}
            <div className="relative z-10 grid grid-cols-2 gap-3 mt-5 p-3.5 rounded-xl bg-black/45 border border-white/10">
              <div>
                <p className="text-[10px] font-mono-tech uppercase text-slate-400">Dimension</p>
                <p
                  className="font-display text-lg leading-tight mt-0.5"
                  style={{ color: selectedDim.colors.primary }}
                >
                  {selectedDim.name}
                </p>
                <p className="text-[10px] text-slate-400 truncate">{selectedDim.guardian}</p>
              </div>

              <div>
                <p className="text-[10px] font-mono-tech uppercase text-slate-400">Selected Event</p>
                <p className="font-display text-lg text-white leading-tight mt-0.5 truncate">
                  {selectedEvent.brandName}
                </p>
                <p className="text-[10px] text-slate-400 truncate">{selectedEvent.name}</p>
              </div>
            </div>

            {/* Bottom ID Placeholder & Dates */}
            <div className="relative z-10 mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono-tech">
              <div>
                <span className="text-slate-400 block text-[9px]">PASS ID PLACEHOLDER</span>
                <span className="text-cyan-200 font-bold">{previewPassId}</span>
              </div>
              <div className="text-right">
                <span className="text-slate-400 block text-[9px]">DATES</span>
                <span className="text-slate-200">{siteConfig.dates.displayRange}</span>
              </div>
            </div>
          </div>
        </div>
        <p className="text-[11px] font-mono-tech text-slate-400 mt-3 text-center">
          Move pointer over the card to preview 3D holographic reflection
        </p>
      </div>
    </div>
  );
}
