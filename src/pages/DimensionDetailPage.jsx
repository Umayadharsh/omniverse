import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Sparkles, Ticket, Calendar, MapPin, Users } from 'lucide-react';
import { getDimensionById, dimensionsConfig } from '../config/dimensionsConfig';
import {
  getEventsByDimension,
  formatEventDaysLabel,
  formatEventTimeSummary,
} from '../data/events';
import { getRegistrationUrl } from '../config/registration';
import { useStory } from '../context/StoryContext';
import CharacterSilhouette from '../components/CharacterSilhouette';
import DeadpoolRegisterButton from '../components/DeadpoolRegisterButton';
import NotFoundPage from './NotFoundPage';

export default function DimensionDetailPage() {
  const { slug } = useParams();
  const dimension = getDimensionById(slug);
  const { activateDimension } = useStory();
  const registrationUrl = dimension ? dimension.registrationUrl || getRegistrationUrl(dimension.id) : null;

  useEffect(() => {
    if (dimension) {
      activateDimension(dimension.id);
    }
  }, [dimension, activateDimension]);

  if (!dimension) return <NotFoundPage />;

  const events = getEventsByDimension(dimension.id);
  const dimensionLabel = dimension.id === 'cogniverse' ? 'Mind & Cogniverse' : dimension.name;

  return (
    <main className="min-h-screen bg-[#05050a]">
      {/* Themed Dimension Hero */}
      <section
        className="relative overflow-hidden border-b border-white/10 py-14 sm:py-20"
        style={{
          background: `radial-gradient(circle at 75% 30%, ${dimension.colors.primary}22 0%, ${dimension.colors.darkBg} 45%, #05050a 85%)`,
        }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <Link
              to="/dimensions"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-slate-200 transition"
            >
              <ArrowLeft className="w-4 h-4" />
              All Seven Dimensions
            </Link>

            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono-tech uppercase border"
              style={{
                color: dimension.colors.accent,
                borderColor: dimension.colors.border,
                backgroundColor: `${dimension.colors.primary}20`,
              }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Dimension 0{dimension.number} · {dimension.vPosition.replace('-', ' ')}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-mono-tech uppercase tracking-[0.24em] text-slate-300">
                Guardian: {dimension.guardian}
              </p>
              <h1
                className="font-display text-5xl sm:text-7xl leading-none"
                style={{ color: dimension.colors.primary }}
              >
                {dimensionLabel}
              </h1>
              <p className="font-display text-xl sm:text-2xl text-white tracking-wide">
                “{dimension.storyRole}”
              </p>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                {dimension.description}
              </p>
              <p className="text-xs font-mono-tech text-slate-400">
                Atmospheric Identity: {dimension.atmosphere}
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <DeadpoolRegisterButton label="Register" href={registrationUrl} />
                <Link
                  to="/events"
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-200 transition"
                >
                  Browse All 15 Events
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-64 h-80 sm:w-80 sm:h-96">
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
        </div>
      </section>

      {/* Associated Events */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="font-display text-3xl sm:text-4xl text-white mb-6">
            Events Under {dimensionLabel} ({events.length})
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((ev) => (
              <div
                key={ev.slug}
                className="rounded-2xl fractured-glass-card border p-6 flex flex-col justify-between"
                style={{ borderColor: dimension.colors.border }}
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono-tech text-slate-400 mb-2">
                    <span>{formatEventDaysLabel(ev.days)}</span>
                    <span>
                      {ev.stage} · {ev.mode}
                    </span>
                  </div>
                  <h3 className="font-display text-3xl text-white">{ev.brandName}</h3>
                  <p className="text-xs font-semibold mt-1" style={{ color: dimension.colors.primary }}>
                    {ev.name}
                  </p>
                  <p className="text-sm text-slate-300 mt-3 leading-relaxed">{ev.overview}</p>

                  <div className="mt-4 pt-3 border-t border-white/10 space-y-1.5 text-xs text-slate-300">
                    <p className="inline-flex items-center gap-2">
                      <Users className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span>Team Size: {ev.teamSize}</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <Calendar className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                      <span>{formatEventTimeSummary(ev.sessions)}</span>
                    </p>
                    {ev.venue && (
                      <p className="flex items-start gap-2 text-amber-200/90">
                        <MapPin className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
                        <span>Venue: {ev.venue}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-white/10 flex items-center gap-2">
                  <a
                    href={registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-display tracking-wider text-white bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-500 hover:to-orange-400 transition"
                  >
                    <Ticket className="w-3.5 h-3.5" />
                    Register
                  </a>
                  <Link
                    to={`/events/${ev.slug}`}
                    className="inline-flex items-center gap-1 px-3.5 py-2.5 rounded-lg text-xs font-semibold text-slate-200 bg-white/5 hover:bg-white/10 border border-white/15"
                  >
                    Event Brief
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Switch Between Other Dimensions */}
          <div className="mt-12 pt-8 border-t border-white/10">
            <p className="text-xs font-mono-tech uppercase tracking-wider text-slate-400 mb-3">
              Jump to Another Dimension
            </p>
            <div className="flex flex-wrap gap-2">
              {dimensionsConfig.map((d) => (
                <Link
                  key={d.id}
                  to={`/dimensions/${d.slug}`}
                  className={`px-3.5 py-2 rounded-lg text-xs font-display tracking-wider border transition ${
                    d.id === dimension.id
                      ? 'text-white'
                      : 'text-slate-300 bg-white/[0.03] hover:bg-white/[0.08] border-white/10'
                  }`}
                  style={
                    d.id === dimension.id
                      ? {
                          borderColor: d.colors.primary,
                          backgroundColor: `${d.colors.primary}25`,
                        }
                      : undefined
                  }
                >
                  {d.id === 'cogniverse' ? 'Mind & Cogniverse' : d.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
