import React, { useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ShieldAlert,
  Calendar,
  Clock,
  MapPin,
  Users,
  Monitor,
  Mic,
  Award,
  Ticket,
  Table2,
  BookOpen,
} from 'lucide-react';
import RulesQrCard from '../components/RulesQrCard';
import ScheduleSection from '../components/ScheduleSection';
import {
  eventsData,
  GENERAL_RULES,
  RULES_SUBTITLE,
  EVENT_RULES_ADDENDUM,
  getEventsByDimension,
} from '../data/events';
import { dimensionsConfig } from '../config/dimensionsConfig';

const DIM_DISPLAY_LABELS = {
  cogniverse: 'Mind & Cogniverse',
};

function getDimLabel(dim) {
  return DIM_DISPLAY_LABELS[dim.id] || dim.name;
}

export default function RulesPage() {
  // First accordion open by default (PaperX), all others closed by default
  const [openSlugs, setOpenSlugs] = useState(() => new Set([eventsData[0]?.slug]));
  const accordionBtnRefs = useRef([]);

  const dimensionSections = useMemo(
    () =>
      dimensionsConfig.map((dim) => ({
        dim,
        label: getDimLabel(dim),
        events: getEventsByDimension(dim.id),
      })),
    []
  );

  // Ordered flat slug list for keyboard ArrowUp/ArrowDown across all 15 event accordions
  const orderedEventSlugs = useMemo(
    () => dimensionSections.flatMap((sec) => sec.events.map((e) => e.slug)),
    [dimensionSections]
  );

  const toggleAccordion = (slug) => {
    setOpenSlugs((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
  };

  const handleAccordionKeyDown = (e, slug) => {
    const idx = orderedEventSlugs.indexOf(slug);
    if (idx === -1) return;
    let nextIdx = null;
    if (e.key === 'ArrowDown') nextIdx = (idx + 1) % orderedEventSlugs.length;
    else if (e.key === 'ArrowUp')
      nextIdx = (idx - 1 + orderedEventSlugs.length) % orderedEventSlugs.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = orderedEventSlugs.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      accordionBtnRefs.current[nextIdx]?.focus();
    }
  };

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main className="bg-[#05050a] min-h-screen">
      {/* Top Rules Header, Intro & Existing QR Card (Preserved) */}
      <section className="relative pt-14 pb-10 sm:pt-18 sm:pb-12 bg-[#05050a] border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-mono-tech uppercase tracking-[0.24em] text-rose-400">
                Symposium Directives
              </span>
              <h1 className="font-display text-3xl sm:text-5xl text-white mt-2">
                Rules &amp; Regulations
              </h1>
              <p className="text-sm sm:text-base text-slate-300 mt-3 max-w-3xl leading-relaxed">
                {RULES_SUBTITLE}
              </p>
            </div>

            <a
              href="#rules-schedule"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('rules-schedule');
              }}
              className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-emerald-400/40 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-200 font-display tracking-wider text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              Jump to Full Schedule
            </a>
          </div>

          {/* Existing QR Card preserved unmodified */}
          <RulesQrCard />

          {/* Desktop Sticky In-Page Navigation + Quick Links */}
          <nav
            aria-label="Rules page sections"
            className="hidden lg:flex sticky top-[calc(var(--nav-h)+10px)] z-20 items-center justify-between gap-4 rounded-2xl border border-white/15 bg-[#080a16]/92 backdrop-blur-md px-5 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.6)]"
          >
            <span className="text-[11px] font-mono-tech uppercase tracking-[0.2em] text-slate-400">
              Quick Navigation
            </span>
            <div className="flex items-center gap-2">
              <a
                href="#events-at-a-glance"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('events-at-a-glance');
                }}
                className="px-3.5 py-1.5 rounded-lg text-xs font-mono-tech uppercase tracking-wider text-slate-200 hover:text-white hover:bg-white/10 border border-white/10 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                Events at a Glance
              </a>
              <a
                href="#general-rules"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('general-rules');
                }}
                className="px-3.5 py-1.5 rounded-lg text-xs font-mono-tech uppercase tracking-wider text-rose-200 hover:text-white hover:bg-rose-500/20 border border-rose-400/30 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                General Rules
              </a>
              <a
                href="#event-specific-rules"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('event-specific-rules');
                }}
                className="px-3.5 py-1.5 rounded-lg text-xs font-mono-tech uppercase tracking-wider text-cyan-200 hover:text-white hover:bg-cyan-500/20 border border-cyan-400/30 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                Event-Specific Rules
              </a>
              <a
                href="#rules-schedule"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('rules-schedule');
                }}
                className="px-3.5 py-1.5 rounded-lg text-xs font-mono-tech uppercase tracking-wider text-emerald-200 hover:text-white hover:bg-emerald-500/20 border border-emerald-400/30 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                Schedule
              </a>
            </div>
          </nav>
        </div>
      </section>

      {/* B. EVENTS AT A GLANCE */}
      <section
        id="events-at-a-glance"
        className="py-12 sm:py-16 bg-[#06070d] border-b border-white/10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-cyan-500/15 border border-cyan-400/30 text-cyan-300">
              <Table2 className="w-4 h-4" aria-hidden="true" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl text-white">Events at a Glance</h2>
          </div>
          <p className="text-sm text-slate-400 mb-6">
            Team sizes follow the event catalogue. Durations are suggested and can be adjusted once
            registrations are known.
          </p>

          {/* Desktop Table (md+) */}
          <div className="hidden md:block rounded-2xl fractured-glass-card border border-white/10 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/15 bg-white/[0.03] text-[11px] font-mono-tech uppercase tracking-wider text-cyan-300">
                  <th className="py-3.5 px-4 w-10">#</th>
                  <th className="py-3.5 px-4">Event</th>
                  <th className="py-3.5 px-4">Dimension</th>
                  <th className="py-3.5 px-4">Team Size</th>
                  <th className="py-3.5 px-4">Duration</th>
                  <th className="py-3.5 px-4">Mode</th>
                  <th className="py-3.5 px-4">Stage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm">
                {eventsData.map((ev, index) => {
                  const dim = dimensionsConfig.find((d) => d.id === ev.dimensionId);
                  return (
                    <tr
                      key={ev.slug}
                      className="hover:bg-white/[0.03] transition-colors align-top"
                    >
                      <td className="py-3.5 px-4 font-mono-tech text-xs text-slate-400">
                        {index + 1}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="font-display text-xl text-white block leading-tight">
                          {ev.brandName}
                        </span>
                        <span className="text-xs text-slate-300">{ev.name}</span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono-tech border whitespace-nowrap"
                          style={{
                            color: dim?.colors?.primary,
                            borderColor: dim?.colors?.border,
                            backgroundColor: `${dim?.colors?.primary || '#22d3ee'}15`,
                          }}
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full shrink-0"
                            style={{ backgroundColor: dim?.colors?.primary }}
                          />
                          {ev.dimensionDisplayName}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-200">{ev.teamSize}</td>
                      <td className="py-3.5 px-4 text-slate-300 text-xs leading-relaxed max-w-[260px]">
                        {ev.duration}
                      </td>
                      <td className="py-3.5 px-4 text-cyan-200 text-xs font-mono-tech">
                        {ev.mode}
                      </td>
                      <td className="py-3.5 px-4 text-slate-200 text-xs font-mono-tech">
                        {ev.stage}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Event Cards (< md) */}
          <div className="md:hidden space-y-3">
            {eventsData.map((ev, index) => {
              const dim = dimensionsConfig.find((d) => d.id === ev.dimensionId);
              return (
                <div
                  key={ev.slug}
                  className="rounded-xl fractured-glass-card border border-white/10 p-4 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-mono-tech text-slate-400">
                        #{index + 1}
                      </span>
                      <h3 className="font-display text-2xl text-white leading-none mt-0.5">
                        {ev.brandName}
                      </h3>
                      <p className="text-xs text-slate-300 mt-1">{ev.name}</p>
                    </div>
                    <span
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono-tech border shrink-0"
                      style={{
                        color: dim?.colors?.primary,
                        borderColor: dim?.colors?.border,
                        backgroundColor: `${dim?.colors?.primary || '#22d3ee'}15`,
                      }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: dim?.colors?.primary }}
                      />
                      {ev.dimensionDisplayName}
                    </span>
                  </div>

                  <dl className="grid grid-cols-2 gap-x-3 gap-y-1.5 pt-2 border-t border-white/10 text-xs">
                    <div>
                      <dt className="text-slate-400 font-mono-tech uppercase text-[10px]">
                        Team Size
                      </dt>
                      <dd className="text-slate-200">{ev.teamSize}</dd>
                    </div>
                    <div>
                      <dt className="text-slate-400 font-mono-tech uppercase text-[10px]">
                        Stage / Mode
                      </dt>
                      <dd className="text-cyan-200">
                        {ev.stage} · {ev.mode}
                      </dd>
                    </div>
                    <div className="col-span-2">
                      <dt className="text-slate-400 font-mono-tech uppercase text-[10px]">
                        Duration
                      </dt>
                      <dd className="text-slate-300">{ev.duration}</dd>
                    </div>
                  </dl>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* C. GENERAL RULES (1–17) */}
      <section id="general-rules" className="py-12 sm:py-16 bg-[#05050a] border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="rounded-2xl fractured-glass-card border border-rose-500/25 p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
              <div className="p-2.5 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-300 shrink-0">
                <ShieldAlert className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-3xl text-white">General Rules</h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Mandatory rules 1–17 applicable across OMNIVERSE ’27.
                </p>
              </div>
            </div>

            <ol className="space-y-3 text-sm sm:text-base text-slate-200 leading-relaxed">
              {GENERAL_RULES.map((rule, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 py-2 border-b border-white/[0.06] last:border-b-0"
                >
                  <span className="font-mono-tech text-xs sm:text-sm font-bold text-rose-300 min-w-[28px] mt-0.5 shrink-0">
                    {idx + 1}.
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* D. EVENT-SPECIFIC RULES BY DIMENSION (ACCESSIBLE ACCORDIONS) */}
      <section
        id="event-specific-rules"
        className="py-12 sm:py-16 bg-[#06070d] border-b border-white/10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-cyan-500/15 border border-cyan-400/30 text-cyan-300">
                <BookOpen className="w-4 h-4" aria-hidden="true" />
              </div>
              <h2 className="font-display text-3xl sm:text-4xl text-white">
                Event-Specific Rules
              </h2>
            </div>
            <p className="text-sm sm:text-base text-cyan-200/90 mt-2">{EVENT_RULES_ADDENDUM}</p>
          </div>

          <div className="space-y-10">
            {dimensionSections.map(({ dim, label, events }) => (
              <div key={dim.id} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-white/10">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{
                        backgroundColor: dim.colors.primary,
                        boxShadow: `0 0 12px ${dim.colors.primary}`,
                      }}
                    />
                    <h3
                      className="font-display text-2xl sm:text-3xl tracking-wide"
                      style={{ color: dim.colors.primary }}
                    >
                      {label}
                    </h3>
                  </div>
                  <span className="text-xs font-mono-tech text-slate-400">
                    Guardian: {dim.guardian} · {events.length} Events
                  </span>
                </div>

                <div className="space-y-3">
                  {events.map((ev) => {
                    const isOpen = openSlugs.has(ev.slug);
                    const flatIdx = orderedEventSlugs.indexOf(ev.slug);
                    const panelId = `rule-panel-${ev.slug}`;
                    const btnId = `rule-btn-${ev.slug}`;

                    return (
                      <div
                        key={ev.slug}
                        className="rounded-2xl fractured-glass-card border overflow-hidden transition-colors"
                        style={{
                          borderColor: isOpen ? dim.colors.border : 'rgba(255,255,255,0.1)',
                        }}
                      >
                        <button
                          ref={(el) => {
                            accordionBtnRefs.current[flatIdx] = el;
                          }}
                          id={btnId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => toggleAccordion(ev.slug)}
                          onKeyDown={(e) => handleAccordionKeyDown(e, ev.slug)}
                          className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-white/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400 cursor-pointer transition-colors"
                        >
                          <div className="min-w-0">
                            <span className="font-display text-2xl text-white block leading-tight">
                              {ev.brandName}
                            </span>
                            <span
                              className="text-xs font-semibold block mt-0.5"
                              style={{ color: dim.colors.accent }}
                            >
                              {ev.name}
                            </span>
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            <span className="hidden sm:inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-mono-tech bg-white/5 border border-white/10 text-slate-300">
                              {ev.teamSize}
                            </span>
                            <ChevronDown
                              className={`w-5 h-5 text-cyan-300 transition-transform duration-200 ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </div>
                        </button>

                        {isOpen && (
                          <div
                            id={panelId}
                            role="region"
                            aria-labelledby={btnId}
                            className="px-5 sm:px-6 pb-6 pt-3 border-t border-white/10 space-y-5"
                          >
                            {/* Metadata Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
                                <p className="inline-flex items-center gap-1.5 font-mono-tech uppercase text-[10px] text-slate-400">
                                  <Users className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                                  Team Size
                                </p>
                                <p className="text-slate-100 font-semibold mt-1">{ev.teamSize}</p>
                              </div>

                              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
                                <p className="inline-flex items-center gap-1.5 font-mono-tech uppercase text-[10px] text-slate-400">
                                  <Clock className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                                  Duration
                                </p>
                                <p className="text-slate-100 font-semibold mt-1">{ev.duration}</p>
                              </div>

                              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
                                <p className="inline-flex items-center gap-1.5 font-mono-tech uppercase text-[10px] text-slate-400">
                                  <Monitor className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                                  Mode
                                </p>
                                <p className="text-cyan-200 font-semibold mt-1">{ev.mode}</p>
                              </div>

                              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
                                <p className="inline-flex items-center gap-1.5 font-mono-tech uppercase text-[10px] text-slate-400">
                                  <Mic className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                                  Stage
                                </p>
                                <p className="text-slate-100 font-semibold mt-1">{ev.stage}</p>
                              </div>
                            </div>

                            {/* Day & Time Chips + Venue */}
                            <div className="flex flex-wrap items-center gap-2">
                              {ev.sessions.map((s) => (
                                <span
                                  key={`${ev.slug}-s${s.day}`}
                                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-xs font-mono-tech text-cyan-200"
                                >
                                  <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                  Day {s.day}: {s.start} – {s.end}
                                </span>
                              ))}

                              {ev.venue && (
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-xs font-mono-tech text-amber-200">
                                  <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                  Venue: {ev.venue}
                                </span>
                              )}
                            </div>

                            {/* Event-Specific Rules Bullets */}
                            <div>
                              <h4 className="text-xs font-mono-tech uppercase tracking-wider text-slate-400 mb-2">
                                Event Rules
                              </h4>
                              <ul className="space-y-2 text-sm text-slate-200 leading-relaxed">
                                {ev.rules.map((rule, i) => (
                                  <li key={i} className="flex items-start gap-2.5">
                                    <span
                                      className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                                      style={{ backgroundColor: dim.colors.primary }}
                                    />
                                    <span>{rule}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Judging Criteria & Tie-breaker */}
                            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-1.5 text-sm">
                              <p className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-amber-300">
                                <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
                                Judging &amp; Tie-Breaker
                              </p>
                              <p className="text-slate-200">{ev.judging}</p>
                              {ev.tieBreaker && (
                                <p className="text-xs text-slate-400">
                                  <strong className="text-slate-300">Tie-breaker:</strong>{' '}
                                  {ev.tieBreaker}
                                </p>
                              )}
                            </div>

                            {/* Register CTA */}
                            <div>
                              <a
                                href={ev.registrationUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-display tracking-wider text-white bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-500 hover:to-orange-400 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                              >
                                <Ticket className="w-4 h-4" aria-hidden="true" />
                                Register
                              </a>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STEP 4: COMPLETE SCHEDULE SECTION */}
      <ScheduleSection id="rules-schedule" />
    </main>
  );
}
