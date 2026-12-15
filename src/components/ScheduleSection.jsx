import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, MapPin, Coffee, Award, Sparkles, Info } from 'lucide-react';
import {
  COMMON_PROGRAMME,
  CLOSING_PROGRAMME,
  LUNCH_BREAK,
  SCHEDULE_DISCLAIMER,
  eventsData,
} from '../data/events';
import { getDimensionById } from '../config/dimensionsConfig';
import { siteConfig } from '../config/siteConfig';

const DAY1_SLUGS_ORDER = [
  'sprint6',
  'paperx',
  'brainbyte',
  'pixelforge',
  'capture-the-flag',
  'escape-room',
  'road-to-booyah',
  'trace-route',
  'scrollstopper',
  'alterego',
];

const DAY2_SLUGS_ORDER = [
  'sprint6',
  'crossfire',
  'shark-tank',
  'brandstorm',
  'road-to-booyah',
  'cinecraft',
  'adventure',
];

const TIMELINE_HOURS = ['9 AM', '10 AM', '11 AM', '12 PM', '1 PM', '2 PM', '3 PM'];

function buildDayCards(day) {
  const order = day === 1 ? DAY1_SLUGS_ORDER : DAY2_SLUGS_ORDER;
  return order
    .map((slug) => {
      const ev = eventsData.find((item) => item.slug === slug);
      if (!ev) return null;
      const session = ev.sessions.find((s) => s.day === day);
      const sched = ev.schedule.find((s) => s.day === day);
      if (!session || !sched) return null;
      const dim = getDimensionById(ev.dimensionId);
      return { ev, session, sched, dim };
    })
    .filter(Boolean);
}

function toTimelineSegments(startHour, endHour) {
  // Common lunch period is strictly 13:00 (1:00 PM) to 14:00 (2:00 PM)
  if (endHour <= 13 || startHour >= 14) {
    return [{ start: startHour, end: endHour }];
  }
  const segments = [];
  if (startHour < 13) segments.push({ start: startHour, end: 13 });
  if (endHour > 14) segments.push({ start: 14, end: endHour });
  return segments;
}

function TimelineOverview({ day, dayCards }) {
  const rows = useMemo(() => {
    const list = [];
    if (day === 1) {
      COMMON_PROGRAMME.day1.forEach((prog) => {
        list.push({
          id: prog.id,
          label: prog.title,
          sublabel: prog.timeRange,
          color: '#38bdf8',
          segments: [{ start: prog.startHour, end: prog.endHour }],
        });
      });
    }
    dayCards.forEach(({ ev, session, dim }) => {
      list.push({
        id: `${ev.slug}-${day}`,
        label:
          ev.brandName === ev.name
            ? session.label
            : `${ev.brandName} · ${session.label === ev.name ? ev.name : session.label}`,
        sublabel: `${session.start} – ${session.end}`,
        color: dim?.colors?.primary || '#22d3ee',
        segments: toTimelineSegments(session.startHour, session.endHour),
      });
    });
    if (day === 2) {
      CLOSING_PROGRAMME.day2.forEach((prog) => {
        if (prog.isLunchWindow) {
          list.push({
            id: prog.id,
            label: prog.title,
            sublabel: prog.timeRange,
            color: '#f59e0b',
            segments: [{ start: 13.5, end: 14 }],
          });
        } else {
          list.push({
            id: prog.id,
            label: prog.title,
            sublabel: prog.timeRange,
            color: '#a855f7',
            segments: [{ start: prog.startHour, end: prog.endHour }],
          });
        }
      });
    }
    return list;
  }, [day, dayCards]);

  // 9:00 to 15:00 = 6 hours total
  const pct = (hour) => `${((hour - 9) / 6) * 100}%`;
  const widthPct = (start, end) => `${((end - start) / 6) * 100}%`;

  return (
    <div className="rounded-2xl fractured-glass-card border border-white/10 p-4 sm:p-5 mb-8">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <p className="text-[11px] font-mono-tech uppercase tracking-[0.22em] text-cyan-300">
            Daily Timeline Overview (9:00 AM – 3:00 PM)
          </p>
          <p className="text-xs text-slate-400 mt-0.5">
            Scroll horizontally inside the timeline track on smaller viewports.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/35 text-[11px] font-mono-tech text-amber-200">
          <Coffee className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
          Common Lunch: 1:00 – 2:00 PM
        </span>
      </div>

      <div className="overflow-x-auto pb-2">
        <div className="min-w-[780px] relative">
          {/* Hour Axis Header */}
          <div className="grid grid-cols-[200px_1fr] gap-3 items-center mb-2">
            <span className="text-[10px] font-mono-tech uppercase tracking-wider text-slate-400">
              Event / Programme
            </span>
            <div className="relative h-6 border-b border-white/15">
              {TIMELINE_HOURS.map((lbl, idx) => (
                <span
                  key={lbl}
                  style={{ left: `${(idx / 6) * 100}%` }}
                  className={`absolute top-0 text-[10px] font-mono-tech text-slate-400 ${
                    idx === TIMELINE_HOURS.length - 1
                      ? '-translate-x-full'
                      : idx === 0
                      ? 'translate-x-0'
                      : '-translate-x-1/2'
                  }`}
                >
                  {lbl}
                </span>
              ))}
            </div>
          </div>

          {/* Tracks with Vertical Lunch Band */}
          <div className="relative space-y-2">
            {/* Common 1:00 PM - 2:00 PM Lunch Band overlay in right track column */}
            <div className="pointer-events-none absolute inset-y-0 left-[212px] right-0 z-10">
              <div
                style={{ left: pct(13), width: widthPct(13, 14) }}
                className="h-full bg-gradient-to-b from-amber-500/20 via-rose-500/15 to-amber-500/20 border-x border-amber-400/40 flex items-center justify-center"
              >
                <span className="writing-mode-vertical text-[10px] font-mono-tech uppercase tracking-widest text-amber-200/90 rotate-180 whitespace-nowrap [writing-mode:vertical-rl]">
                  1:00 – 2:00 PM Lunch
                </span>
              </div>
            </div>

            {rows.map((row) => (
              <div key={row.id} className="grid grid-cols-[200px_1fr] gap-3 items-center">
                <div className="min-w-0 pr-2">
                  <p className="text-xs font-semibold text-white truncate">{row.label}</p>
                  <p className="text-[10px] font-mono-tech text-slate-400 truncate">
                    {row.sublabel}
                  </p>
                </div>

                <div className="relative h-7 rounded-lg bg-white/[0.03] border border-white/10">
                  {row.segments.map((seg, i) => (
                    <div
                      key={i}
                      style={{
                        left: pct(seg.start),
                        width: widthPct(seg.start, seg.end),
                        backgroundColor: `${row.color}28`,
                        borderColor: `${row.color}90`,
                      }}
                      title={`${row.label}: ${row.sublabel}`}
                      className="absolute top-1 bottom-1 rounded border flex items-center px-1.5 overflow-hidden"
                    >
                      <span className="text-[10px] font-mono-tech text-white truncate">
                        {row.sublabel}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function CommonProgrammeCard({ title, timeRange, items, badgeLabel, isClosing = false }) {
  return (
    <div
      className={`rounded-2xl fractured-glass-card border p-5 sm:p-6 ${
        isClosing ? 'border-purple-400/30' : 'border-cyan-400/30'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <div
            className={`p-2 rounded-lg border ${
              isClosing
                ? 'bg-purple-500/15 border-purple-400/30 text-purple-300'
                : 'bg-cyan-500/15 border-cyan-400/30 text-cyan-300'
            }`}
          >
            {isClosing ? (
              <Award className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Sparkles className="w-4 h-4" aria-hidden="true" />
            )}
          </div>
          <div>
            <span className="text-[10px] font-mono-tech uppercase tracking-widest text-slate-400">
              {badgeLabel}
            </span>
            <h4 className="font-display text-2xl text-white leading-tight">{title}</h4>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/15 text-xs font-mono-tech text-cyan-200">
          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
          {timeRange}
        </span>
      </div>

      <ul className="space-y-2">
        {items.map((item, idx) => (
          <li
            key={idx}
            className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 text-sm text-slate-200"
          >
            <span className="font-mono-tech text-xs text-cyan-300 shrink-0 min-w-[145px]">
              {item.time}
            </span>
            <span>{item.activity}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ScheduleSection({ id = 'schedule' }) {
  const [activeDay, setActiveDay] = useState(1);
  const tab1Ref = useRef(null);
  const tab2Ref = useRef(null);

  const dayCards = useMemo(() => buildDayCards(activeDay), [activeDay]);

  const handleTabKeyDown = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const next = activeDay === 1 ? 2 : 1;
      setActiveDay(next);
      (next === 1 ? tab1Ref : tab2Ref).current?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActiveDay(1);
      tab1Ref.current?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      setActiveDay(2);
      tab2Ref.current?.focus();
    }
  };

  return (
    <section id={id} className="relative py-16 sm:py-20 bg-[#05050a] border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl mb-8">
          <span className="text-xs font-mono-tech uppercase tracking-[0.24em] text-emerald-400">
            Command-Centre Timeline
          </span>
          <h2 className="font-display text-3xl sm:text-5xl text-white mt-2">
            Symposium Schedule
          </h2>
          <p className="text-sm sm:text-base text-slate-300 mt-2">
            28–29 January 2027 · Daily Event Hours:{' '}
            <span className="text-emerald-300 font-mono-tech font-bold">
              {siteConfig.dates.timingDisplay}
            </span>{' '}
            · Common Lunch Break:{' '}
            <span className="text-amber-300 font-mono-tech font-semibold">
              {LUNCH_BREAK.start} – {LUNCH_BREAK.end}
            </span>
          </p>
        </div>

        {/* Accessible Day Tabs */}
        <div
          role="tablist"
          aria-label="Symposium schedule days"
          className="inline-flex flex-wrap gap-2 p-1.5 rounded-2xl bg-white/[0.04] border border-white/15 mb-8"
        >
          <button
            ref={tab1Ref}
            id="schedule-tab-day1"
            type="button"
            role="tab"
            aria-selected={activeDay === 1}
            aria-controls="schedule-panel-day1"
            tabIndex={activeDay === 1 ? 0 : -1}
            onClick={() => setActiveDay(1)}
            onKeyDown={handleTabKeyDown}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-mono-tech uppercase tracking-wider transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
              activeDay === 1
                ? 'bg-gradient-to-r from-cyan-500/30 to-violet-500/30 border border-cyan-400/60 text-white shadow-[0_0_20px_rgba(34,211,238,0.2)]'
                : 'text-slate-300 hover:text-white border border-transparent hover:bg-white/5'
            }`}
          >
            DAY 1 — Thursday, 28 January 2027
          </button>

          <button
            ref={tab2Ref}
            id="schedule-tab-day2"
            type="button"
            role="tab"
            aria-selected={activeDay === 2}
            aria-controls="schedule-panel-day2"
            tabIndex={activeDay === 2 ? 0 : -1}
            onClick={() => setActiveDay(2)}
            onKeyDown={handleTabKeyDown}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-mono-tech uppercase tracking-wider transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
              activeDay === 2
                ? 'bg-gradient-to-r from-cyan-500/30 to-violet-500/30 border border-cyan-400/60 text-white shadow-[0_0_20px_rgba(34,211,238,0.2)]'
                : 'text-slate-300 hover:text-white border border-transparent hover:bg-white/5'
            }`}
          >
            DAY 2 — Friday, 29 January 2027
          </button>
        </div>

        <div
          id={activeDay === 1 ? 'schedule-panel-day1' : 'schedule-panel-day2'}
          role="tabpanel"
          aria-labelledby={activeDay === 1 ? 'schedule-tab-day1' : 'schedule-tab-day2'}
        >
          {/* Daily Timeline Overview */}
          <TimelineOverview day={activeDay} dayCards={dayCards} />

          {/* Day 1 Common Programme */}
          {activeDay === 1 && (
            <div className="mb-8">
              <h3 className="text-xs font-mono-tech uppercase tracking-[0.22em] text-cyan-300 mb-4">
                Common Programme — Day 1
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {COMMON_PROGRAMME.day1.map((prog) => (
                  <CommonProgrammeCard
                    key={prog.id}
                    title={prog.title}
                    timeRange={prog.timeRange}
                    items={prog.items}
                    badgeLabel="Common Programme"
                  />
                ))}
              </div>
            </div>
          )}

          {/* Parallel Events Schedule Cards */}
          <div className="mb-8">
            <h3 className="text-xs font-mono-tech uppercase tracking-[0.22em] text-emerald-300 mb-4">
              Parallel Events — Day {activeDay} ({dayCards.length} Sessions)
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {dayCards.map(({ ev, session, sched, dim }) => (
                <article
                  key={`${ev.slug}-day${activeDay}`}
                  className="rounded-2xl fractured-glass-card border border-white/10 p-5 sm:p-6 flex flex-col justify-between"
                  style={{
                    borderColor: dim?.colors?.border || 'rgba(255,255,255,0.12)',
                  }}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span
                        className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono-tech uppercase border"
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

                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/5 border border-white/15 text-xs font-mono-tech text-cyan-200">
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        {session.start} – {session.end}
                      </span>
                    </div>

                    <div className="mb-3">
                      <h4 className="font-display text-2xl sm:text-3xl text-white leading-none">
                        <Link
                          to={`/events/${ev.slug}`}
                          className="hover:text-cyan-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
                        >
                          {ev.brandName}
                        </Link>
                      </h4>
                      <p
                        className="text-xs font-semibold mt-1"
                        style={{ color: dim?.colors?.accent || '#bae6fd' }}
                      >
                        {sched.sessionTitle === ev.name ? ev.name : `${ev.name} — ${sched.sessionTitle}`}
                      </p>
                      {ev.venue && (
                        <p className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-amber-200/90 mt-2">
                          <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
                          <span>{ev.venue}</span>
                        </p>
                      )}
                    </div>

                    {sched.note && (
                      <p className="text-xs text-slate-300 bg-white/[0.03] border border-white/10 rounded-lg px-3 py-2 mb-3">
                        {sched.note}
                      </p>
                    )}

                    <ul className="space-y-2 pt-3 border-t border-white/10">
                      {sched.items.map((item, idx) =>
                        item.isLunch ? (
                          <li
                            key={idx}
                            className="rounded-lg bg-gradient-to-r from-amber-500/20 via-rose-500/15 to-amber-500/20 border border-amber-400/40 px-3 py-2 flex items-center justify-between gap-2"
                          >
                            <span className="inline-flex items-center gap-2 text-xs font-mono-tech font-bold text-amber-200">
                              <Coffee className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
                              {LUNCH_BREAK.label}
                            </span>
                            <span className="text-[11px] font-mono-tech text-amber-100/80 hidden sm:inline">
                              Common Break
                            </span>
                          </li>
                        ) : (
                          <li
                            key={idx}
                            className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-3 text-sm text-slate-300"
                          >
                            <span className="font-mono-tech text-xs text-cyan-300 shrink-0 min-w-[145px]">
                              {item.time}
                            </span>
                            <span>{item.activity}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Day 2 Common Closing Programme */}
          {activeDay === 2 && (
            <div className="mb-8">
              <h3 className="text-xs font-mono-tech uppercase tracking-[0.22em] text-purple-300 mb-4">
                Common Closing Programme — Day 2
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {CLOSING_PROGRAMME.day2.map((prog) => (
                  <CommonProgrammeCard
                    key={prog.id}
                    title={prog.title}
                    timeRange={prog.timeRange}
                    items={prog.items}
                    badgeLabel="Closing Programme"
                    isClosing
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Common Lunch Rule Callout + Disclaimer */}
        <div className="space-y-4 mt-8">
          <div className="rounded-xl border border-amber-400/35 bg-amber-500/10 px-4 py-3 flex items-start gap-3">
            <Coffee className="w-4 h-4 text-amber-300 mt-0.5 shrink-0" aria-hidden="true" />
            <p className="text-xs sm:text-sm text-amber-100">
              <strong className="font-mono-tech uppercase tracking-wider">{LUNCH_BREAK.label}:</strong>{' '}
              {LUNCH_BREAK.note}
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 flex items-start gap-2.5 text-xs text-slate-300">
            <Info className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" aria-hidden="true" />
            <p>{SCHEDULE_DISCLAIMER}</p>
          </div>

          {/* Venue Banner */}
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-cyan-400 mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-white">{siteConfig.venue.name}</p>
                <p className="text-xs text-slate-400">{siteConfig.venue.campusDetails}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono-tech text-slate-300">
              <Calendar className="w-4 h-4 text-cyan-400" aria-hidden="true" />
              <span>{siteConfig.dates.displayRange}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
