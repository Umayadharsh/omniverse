import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Filter,
  RotateCcw,
  ArrowRight,
  Ticket,
  Search,
  X,
  Info,
  Calendar,
  Clock,
  MapPin,
  Users,
} from 'lucide-react';
import {
  eventsData,
  eventFilterOptions,
  formatEventDaysLabel,
  formatEventTimeSummary,
} from '../data/events';
import { dimensionsConfig, getDimensionById } from '../config/dimensionsConfig';
import { getRegistrationUrl, REGISTRATION_NOTICE } from '../config/registration';

const DIMENSION_DISPLAY_NAMES = {
  cogniverse: 'Mind & Cogniverse',
};

function getDimensionLabel(dim, useExtendedName = false) {
  if (useExtendedName && DIMENSION_DISPLAY_NAMES[dim.id]) {
    return DIMENSION_DISPLAY_NAMES[dim.id];
  }
  return dim.name;
}

function resolveDimensionParam(rawValue) {
  if (!rawValue) return 'All';
  const normalized = rawValue.trim().toLowerCase();
  if (!normalized || normalized === 'all') return 'All';
  if (normalized === 'mind-and-cogniverse' || normalized === 'mind & cogniverse') {
    return 'cogniverse';
  }
  const match = dimensionsConfig.find(
    (d) =>
      d.id.toLowerCase() === normalized ||
      d.slug.toLowerCase() === normalized ||
      d.name.toLowerCase() === normalized
  );
  return match ? match.id : 'All';
}

function resolveDayParam(rawValue) {
  if (!rawValue) return 'All';
  const normalized = rawValue.trim().toLowerCase();
  if (normalized === '1' || normalized === 'day 1' || normalized === 'day1') return 'Day 1';
  if (normalized === '2' || normalized === 'day 2' || normalized === 'day2') return 'Day 2';
  return 'All';
}

function resolveOptionParam(rawValue, options) {
  if (!rawValue) return 'All';
  const normalized = rawValue.trim().toLowerCase();
  const match = options.find((opt) => opt.toLowerCase() === normalized);
  return match || 'All';
}

export default function EventsCatalogueSection({
  initialDimension = 'All',
  variant = 'section',
  syncQueryWithUrl = false,
}) {
  const isPage = variant === 'page';
  const [searchParams, setSearchParams] = useSearchParams();

  const [dimensionFilter, setDimensionFilter] = useState(() =>
    syncQueryWithUrl ? resolveDimensionParam(searchParams.get('dimension')) : initialDimension
  );
  const [dayFilter, setDayFilter] = useState(() =>
    syncQueryWithUrl ? resolveDayParam(searchParams.get('day')) : 'All'
  );
  const [modeFilter, setModeFilter] = useState(() =>
    syncQueryWithUrl ? resolveOptionParam(searchParams.get('mode'), eventFilterOptions.modes) : 'All'
  );
  const [stageFilter, setStageFilter] = useState(() =>
    syncQueryWithUrl ? resolveOptionParam(searchParams.get('stage'), eventFilterOptions.stages) : 'All'
  );
  const [searchQuery, setSearchQuery] = useState(() =>
    syncQueryWithUrl ? searchParams.get('q') || '' : ''
  );

  useEffect(() => {
    if (!syncQueryWithUrl) return;
    setDimensionFilter(resolveDimensionParam(searchParams.get('dimension')));
    setDayFilter(resolveDayParam(searchParams.get('day')));
    setModeFilter(resolveOptionParam(searchParams.get('mode'), eventFilterOptions.modes));
    setStageFilter(resolveOptionParam(searchParams.get('stage'), eventFilterOptions.stages));
    setSearchQuery(searchParams.get('q') || '');
  }, [searchParams, syncQueryWithUrl]);

  const updateUrlParam = (key, value) => {
    if (!syncQueryWithUrl) return;
    const nextParams = new URLSearchParams(searchParams);
    if (!value || value === 'All') {
      nextParams.delete(key);
    } else {
      nextParams.set(key, value);
    }
    setSearchParams(nextParams, { replace: true });
  };

  const handleSelectDimension = (nextDim) => {
    setDimensionFilter(nextDim);
    updateUrlParam('dimension', nextDim);
  };

  const handleSelectDay = (nextDay) => {
    setDayFilter(nextDay);
    updateUrlParam('day', nextDay === 'All' ? 'All' : nextDay === 'Day 1' ? '1' : '2');
  };

  const handleSelectMode = (nextMode) => {
    setModeFilter(nextMode);
    updateUrlParam('mode', nextMode === 'All' ? 'All' : nextMode.toLowerCase());
  };

  const handleSelectStage = (nextStage) => {
    setStageFilter(nextStage);
    updateUrlParam('stage', nextStage === 'All' ? 'All' : nextStage.toLowerCase());
  };

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    updateUrlParam('q', value.trim() ? value : 'All');
  };

  const normalizedSearch = searchQuery.trim().toLowerCase();

  const filteredEvents = useMemo(() => {
    return eventsData.filter((ev) => {
      if (dimensionFilter !== 'All' && ev.dimensionId !== dimensionFilter) return false;
      if (dayFilter === 'Day 1' && !ev.days.includes(1)) return false;
      if (dayFilter === 'Day 2' && !ev.days.includes(2)) return false;
      if (modeFilter !== 'All' && !ev.mode.toLowerCase().includes(modeFilter.toLowerCase())) {
        return false;
      }
      if (stageFilter !== 'All' && ev.stage.toLowerCase() !== stageFilter.toLowerCase()) {
        return false;
      }
      if (normalizedSearch) {
        const matchBrand = ev.brandName.toLowerCase().includes(normalizedSearch);
        const matchName = ev.name.toLowerCase().includes(normalizedSearch);
        if (!matchBrand && !matchName) return false;
      }
      return true;
    });
  }, [dimensionFilter, dayFilter, modeFilter, stageFilter, normalizedSearch]);

  const hasActiveFilter =
    dimensionFilter !== 'All' ||
    dayFilter !== 'All' ||
    modeFilter !== 'All' ||
    stageFilter !== 'All' ||
    normalizedSearch.length > 0;

  const resetFilters = () => {
    setDimensionFilter('All');
    setDayFilter('All');
    setModeFilter('All');
    setStageFilter('All');
    setSearchQuery('');
    if (syncQueryWithUrl) {
      const nextParams = new URLSearchParams(searchParams);
      ['dimension', 'day', 'mode', 'stage', 'q'].forEach((k) => nextParams.delete(k));
      setSearchParams(nextParams, { replace: true });
    }
  };

  const HeadingTag = isPage ? 'h1' : 'h2';

  return (
    <section
      id="events-catalogue"
      className={`relative bg-[#06070d] border-b border-white/10 ${
        isPage ? 'py-12 sm:py-16 min-h-[70vh]' : 'py-16 sm:py-20'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-mono-tech uppercase tracking-[0.24em] text-cyan-400">
              Complete {eventsData.length}-Event Catalogue
            </span>
            <HeadingTag className="font-display text-3xl sm:text-5xl text-white mt-2">
              {isPage ? 'All Events Across Seven Dimensions' : 'Browse Events Across Seven Realms'}
            </HeadingTag>
            <p className="text-sm text-slate-300 mt-2">
              {isPage
                ? 'Explore every competition from all seven dimensions—filter by dimension, day, mode, stage, or event name.'
                : 'Filter simultaneously by Dimension, Day, Mode, Stage, or Event Name.'}
            </p>
          </div>
          <div className="text-xs font-mono-tech text-slate-300" aria-live="polite">
            Showing <span className="text-white font-bold">{filteredEvents.length}</span>{' '}
            {filteredEvents.length === 1 ? 'event' : 'events'}
            {hasActiveFilter ? ` of ${eventsData.length}` : ''}
          </div>
        </div>

        {/* Multi-Dimensional Filter Control Bar */}
        <div className="rounded-2xl fractured-glass-card border border-white/10 p-4 sm:p-5 mb-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-slate-300">
              <Filter className="w-4 h-4 text-cyan-400" />
              {isPage ? 'Filter by Dimension, Day, Mode, Stage & Search' : 'Dynamic Event Filters'}
            </div>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs text-cyan-300 hover:text-cyan-200 font-semibold cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Clear filters
              </button>
            )}
          </div>

          {/* Search Box */}
          <div className="relative">
            <label htmlFor={`events-search-input-${variant}`} className="sr-only">
              Search events by name
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-400"
              aria-hidden="true"
            />
            <input
              id={`events-search-input-${variant}`}
              type="search"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search events by brand or event name..."
              className="w-full rounded-xl border border-white/15 bg-[#090c17]/90 pl-10 pr-10 py-2.5 text-sm text-white placeholder:text-slate-400 transition focus:outline-none focus:border-cyan-400 focus-visible:ring-2 focus-visible:ring-cyan-400/70"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Dimension Pills */}
          <div
            className="flex flex-nowrap sm:flex-wrap items-center gap-2 overflow-x-auto sm:overflow-visible no-scrollbar pb-1 sm:pb-0"
            role="group"
            aria-label="Filter events by dimension"
          >
            <FilterChip
              active={dimensionFilter === 'All'}
              onClick={() => handleSelectDimension('All')}
              label="All"
              shrink
            />
            {dimensionsConfig.map((dim) => (
              <FilterChip
                key={dim.id}
                active={dimensionFilter === dim.id}
                onClick={() => handleSelectDimension(dim.id)}
                label={getDimensionLabel(dim, true)}
                dotColor={dim.colors.primary}
                shrink
              />
            ))}
          </div>

          {/* Day, Stage & Mode Rows */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 border-t border-white/10">
            <div>
              <span className="block text-[10px] font-mono-tech uppercase tracking-widest text-slate-400 mb-1.5">
                Day
              </span>
              <div className="flex flex-wrap gap-1.5">
                {eventFilterOptions.days.map((opt) => (
                  <FilterChip
                    key={opt}
                    active={dayFilter === opt}
                    onClick={() => handleSelectDay(opt)}
                    label={opt === 'All' ? 'All Days' : opt}
                  />
                ))}
              </div>
            </div>

            <div>
              <span className="block text-[10px] font-mono-tech uppercase tracking-widest text-slate-400 mb-1.5">
                Stage Setting
              </span>
              <div className="flex flex-wrap gap-1.5">
                {eventFilterOptions.stages.map((opt) => (
                  <FilterChip
                    key={opt}
                    active={stageFilter === opt}
                    onClick={() => handleSelectStage(opt)}
                    label={opt === 'All' ? 'All Stages' : opt}
                  />
                ))}
              </div>
            </div>

            <div>
              <span className="block text-[10px] font-mono-tech uppercase tracking-widest text-slate-400 mb-1.5">
                Event Mode
              </span>
              <div className="flex flex-wrap gap-1.5">
                {eventFilterOptions.modes.map((opt) => (
                  <FilterChip
                    key={opt}
                    active={modeFilter === opt}
                    onClick={() => handleSelectMode(opt)}
                    label={opt === 'All' ? 'All Modes' : opt}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Single page-level registration guidance notice above event list */}
        <p className="mb-4 flex items-center gap-2 text-xs text-slate-400 font-mono-tech">
          <Info className="w-3.5 h-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
          <span>{REGISTRATION_NOTICE}</span>
        </p>

        {/* Event Cards Grid */}
        {filteredEvents.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-10 text-center">
            <p className="font-display text-2xl text-white">No events match that exact filter combination.</p>
            <p className="text-sm text-slate-400 mt-1 mb-4">
              Try clearing one or more filters to browse all {eventsData.length} OMNIVERSE ’27 competitions.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 text-cyan-200 text-xs font-display tracking-wider cursor-pointer transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredEvents.map((ev) => {
              const dim = getDimensionById(ev.dimensionId);
              const dimLabel = getDimensionLabel(dim, true);
              const daysLabel = formatEventDaysLabel(ev.days);
              const timeLabel = formatEventTimeSummary(ev.sessions);

              return (
                <article
                  key={ev.slug}
                  className="group rounded-2xl fractured-glass-card border border-white/10 hover:border-white/25 p-5 flex flex-col justify-between transition-all duration-300"
                  style={{
                    boxShadow: `inset 0 1px 0 rgba(255,255,255,0.08), 0 14px 32px rgba(0,0,0,0.55)`,
                  }}
                >
                  <div>
                    {/* Dimension Tag & Stage */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <Link
                        to={`/events?dimension=${dim.id}`}
                        className="inline-flex items-center gap-1.5 text-[11px] font-mono-tech uppercase tracking-wider px-2.5 py-0.5 rounded-full border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                        style={{
                          color: dim.colors.primary,
                          borderColor: dim.colors.border,
                          backgroundColor: `${dim.colors.primary}15`,
                        }}
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: dim.colors.primary }}
                        />
                        {dimLabel}
                      </Link>

                      <span className="text-[11px] font-mono-tech uppercase text-slate-400">
                        {ev.stage}
                      </span>
                    </div>

                    {/* Event Title: Branded Name + Plain Name */}
                    <h3 className="font-display text-3xl text-white leading-none">
                      {ev.brandName}
                    </h3>
                    <p className="text-xs font-semibold mt-1" style={{ color: dim.colors.accent }}>
                      {ev.name}
                    </p>
                    {ev.shortDescription && (
                      <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                        {ev.shortDescription}
                      </p>
                    )}

                    {/* Structured Key Specs */}
                    <dl className="mt-4 pt-3 border-t border-white/10 space-y-1.5 text-xs">
                      <div className="flex items-start gap-2 text-slate-300">
                        <Users className="w-3.5 h-3.5 text-cyan-400 mt-0.5 shrink-0" aria-hidden="true" />
                        <span>
                          <strong className="text-slate-200">Team Size:</strong> {ev.teamSize}
                        </span>
                      </div>
                      <div className="flex items-start gap-2 text-slate-300">
                        <Clock className="w-3.5 h-3.5 text-cyan-400 mt-0.5 shrink-0" aria-hidden="true" />
                        <span>
                          <strong className="text-slate-200">Duration:</strong> {ev.duration}
                        </span>
                      </div>
                      <div className="flex items-start gap-2 text-slate-300">
                        <Calendar className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" aria-hidden="true" />
                        <span>
                          <strong className="text-slate-200">{daysLabel}:</strong> {timeLabel}
                        </span>
                      </div>
                      {ev.venue && (
                        <div className="flex items-start gap-2 text-amber-200/90">
                          <MapPin className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" aria-hidden="true" />
                          <span>
                            <strong className="text-slate-200">Venue:</strong> {ev.venue}
                          </span>
                        </div>
                      )}
                    </dl>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/10 space-y-3">
                    {/* Metadata Badges */}
                    <div className="flex flex-wrap gap-1.5 text-[11px] font-mono-tech">
                      <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-slate-200">
                        {daysLabel}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-slate-200">
                        {ev.stage}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-cyan-300">
                        {ev.mode}
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      <a
                        href={dim.registrationUrl || ev.registrationUrl || getRegistrationUrl(ev.dimensionId)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-display tracking-wider text-white bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-500 hover:to-orange-400 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                      >
                        <Ticket className="w-3.5 h-3.5" />
                        Register
                      </a>
                      <Link
                        to={`/events/${ev.slug}`}
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold text-slate-200 hover:text-white bg-white/5 hover:bg-white/10 border border-white/15 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                      >
                        Details
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

function FilterChip({ active, onClick, label, dotColor, shrink = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
        shrink ? 'shrink-0 whitespace-nowrap' : ''
      } ${
        active
          ? 'bg-cyan-500/20 border-cyan-400 text-white shadow-[0_0_12px_rgba(34,211,238,0.28)]'
          : 'bg-white/[0.03] border-white/15 text-slate-300 hover:text-white hover:bg-white/[0.08]'
      }`}
    >
      {dotColor && (
        <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: dotColor }} />
      )}
      {label}
    </button>
  );
}
