import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  MapPin,
  ShieldCheck,
  Ticket,
  Clock,
  Users,
  Award,
  Coffee,
  BookOpen,
} from 'lucide-react';
import { getEventBySlug, EVENT_RULES_ADDENDUM, LUNCH_BREAK } from '../data/events';
import { getDimensionById } from '../config/dimensionsConfig';
import { getRegistrationUrl } from '../config/registration';
import CharacterSilhouette from '../components/CharacterSilhouette';
import NotFoundPage from './NotFoundPage';

export default function EventDetailPage() {
  const { eventSlug } = useParams();
  const event = getEventBySlug(eventSlug);

  if (!event) return <NotFoundPage />;

  const dimension = getDimensionById(event.dimensionId);
  const registrationUrl =
    dimension?.registrationUrl || event.registrationUrl || getRegistrationUrl(event.dimensionId);

  return (
    <main className="min-h-screen bg-[#05050a] py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <Link
            to="/events"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-slate-200 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            All Events
          </Link>

          <Link
            to={`/dimensions/${dimension.slug}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono-tech uppercase border"
            style={{
              color: dimension.colors.primary,
              borderColor: dimension.colors.border,
              backgroundColor: `${dimension.colors.primary}18`,
            }}
          >
            {event.dimensionDisplayName} · {dimension.guardian}
          </Link>
        </div>

        {/* Hero Card */}
        <div
          className="rounded-3xl fractured-glass-card border p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
          style={{ borderColor: dimension.colors.border }}
        >
          <div className="md:col-span-8 space-y-4">
            <div className="flex flex-wrap gap-2 text-xs font-mono-tech">
              <span className="px-2.5 py-0.5 rounded bg-white/10 text-white">
                {event.dimensionDisplayName}
              </span>
              <span className="px-2.5 py-0.5 rounded bg-white/10 text-slate-200">
                Team: {event.teamSize}
              </span>
              <span className="px-2.5 py-0.5 rounded bg-white/10 text-slate-200">
                {event.stage}
              </span>
              <span className="px-2.5 py-0.5 rounded bg-cyan-500/20 text-cyan-200 border border-cyan-400/30">
                {event.mode}
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl text-white leading-none">
              {event.brandName}
            </h1>
            <p className="font-display text-xl" style={{ color: dimension.colors.primary }}>
              {event.name}
            </p>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{event.overview}</p>

            {/* Quick Facts Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-xs">
              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
                <p className="inline-flex items-center gap-1.5 font-mono-tech uppercase text-[10px] text-slate-400">
                  <Users className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                  Team Size
                </p>
                <p className="text-white font-semibold mt-1">{event.teamSize}</p>
              </div>
              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
                <p className="inline-flex items-center gap-1.5 font-mono-tech uppercase text-[10px] text-slate-400">
                  <Clock className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                  Duration
                </p>
                <p className="text-white font-semibold mt-1">{event.duration}</p>
              </div>
              {event.venue && (
                <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
                  <p className="inline-flex items-center gap-1.5 font-mono-tech uppercase text-[10px] text-slate-400">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                    Venue
                  </p>
                  <p className="text-amber-200 font-semibold mt-1">{event.venue}</p>
                </div>
              )}
            </div>

            <div className="pt-2">
              <a
                href={registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-500 hover:to-orange-400 text-white font-display text-xl tracking-wider shadow-[0_0_24px_rgba(239,68,68,0.45)] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Ticket className="w-5 h-5" />
                Register
              </a>
            </div>
          </div>

          <div className="md:col-span-4 flex justify-center">
            <div className="w-44 h-56">
              <CharacterSilhouette
                characterKey={dimension.characterKey}
                colorPrimary={dimension.colors.primary}
                colorSecondary={dimension.colors.secondary}
                mode="active"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>

        {/* Rules, Judging & Day-Wise Schedule Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          {/* Rules & Judging */}
          <div className="rounded-2xl fractured-glass-card border border-white/10 p-6 space-y-5">
            <div>
              <h2 className="font-display text-2xl text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-cyan-400" />
                Event-Specific Rules
              </h2>
              <p className="text-xs text-cyan-200/85 mt-1.5">{EVENT_RULES_ADDENDUM}</p>
            </div>

            <ul className="space-y-2.5 text-sm text-slate-200 leading-relaxed">
              {event.rules.map((r, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span
                    className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                    style={{ backgroundColor: dimension.colors.primary }}
                  />
                  <span>{r}</span>
                </li>
              ))}
            </ul>

            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-1.5 text-sm">
              <p className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-amber-300">
                <Award className="w-4 h-4" />
                Judging Criteria &amp; Tie-Breaker
              </p>
              <p className="text-slate-200">{event.judging}</p>
              {event.tieBreaker && (
                <p className="text-xs text-slate-400">
                  <strong className="text-slate-300">Tie-breaker:</strong> {event.tieBreaker}
                </p>
              )}
            </div>

            <Link
              to="/rules#general-rules"
              className="inline-flex items-center gap-2 text-xs font-mono-tech text-cyan-300 hover:text-cyan-200 transition"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Read General Rules (1–17)
            </Link>
          </div>

          {/* Full Day-Wise Sessions & Schedule */}
          <div className="rounded-2xl fractured-glass-card border border-white/10 p-6 space-y-5">
            <h2 className="font-display text-2xl text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-emerald-400" />
              Day-Wise Sessions &amp; Schedule
            </h2>

            <div className="flex flex-wrap gap-2">
              {event.sessions.map((s) => (
                <span
                  key={s.day}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-xs font-mono-tech text-emerald-200"
                >
                  <Clock className="w-3.5 h-3.5" />
                  Day {s.day}: {s.start} – {s.end}
                </span>
              ))}
              {event.venue && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-xs font-mono-tech text-amber-200">
                  <MapPin className="w-3.5 h-3.5" />
                  {event.venue}
                </span>
              )}
            </div>

            <div className="space-y-5">
              {event.schedule.map((block) => (
                <div
                  key={block.day}
                  className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-white/10">
                    <h3 className="font-display text-xl text-white">{block.sessionTitle}</h3>
                    <span className="text-xs font-mono-tech text-cyan-300">{block.timeRange}</span>
                  </div>

                  {block.note && <p className="text-xs text-slate-300">{block.note}</p>}

                  <ul className="space-y-2">
                    {block.items.map((item, idx) =>
                      item.isLunch ? (
                        <li
                          key={idx}
                          className="rounded-lg bg-gradient-to-r from-amber-500/20 via-rose-500/15 to-amber-500/20 border border-amber-400/40 px-3 py-2 flex items-center gap-2 text-xs font-mono-tech font-bold text-amber-200"
                        >
                          <Coffee className="w-4 h-4 text-amber-300 shrink-0" />
                          <span>{LUNCH_BREAK.label}</span>
                        </li>
                      ) : (
                        <li
                          key={idx}
                          className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-3 text-xs sm:text-sm text-slate-300"
                        >
                          <span className="font-mono-tech text-xs text-cyan-300 shrink-0 min-w-[140px]">
                            {item.time}
                          </span>
                          <span>{item.activity}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
