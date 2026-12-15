import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { useStory } from '../context/StoryContext';
import { dimensionsConfig, catalystConfig } from '../config/dimensionsConfig';
import { siteConfig } from '../config/siteConfig';
import CharacterSilhouette from './CharacterSilhouette';
import AtmosphereCanvas from './AtmosphereCanvas';
import OmniverseLogo from './OmniverseLogo';

// Staggered 7-guardian V-cluster rows for tablet/desktop right column (outer wings top -> apex bottom)
const CLUSTER_TOP_ROW = ['creativerse', 'cogniverse', 'fusionverse', 'gameverse'];
const CLUSTER_BOTTOM_ROW = ['technoverse', 'innovaverse', 'brandverse'];

// Mobile V-pyramid tiers (< 640px)
const MOBILE_V_ORDER = [
  ['innovaverse'], // Apex tip
  ['technoverse', 'brandverse'], // Inner pair
  ['cogniverse', 'fusionverse'], // Middle pair
  ['creativerse', 'gameverse'], // Outer base
];

export default function HeroStoryStage() {
  const { prefersReducedMotion, activateDimension } = useStory();
  const [selectedGuardian, setSelectedGuardian] = useState(null);
  const { charactersShowcase } = siteConfig;

  const handleGuardianClick = (dim) => {
    setSelectedGuardian(dim);
    activateDimension(dim.id);
  };

  return (
    <section
      aria-label="Seven Guardians Showcase"
      className="relative overflow-hidden border-b border-white/10 bg-transparent"
    >
      {/* Atmospheric fog layers (pointer-events-none) */}
      <div
        className="pointer-events-none absolute -inset-12 bg-[radial-gradient(ellipse_at_50%_20%,rgba(56,189,248,0.13),transparent_58%),radial-gradient(ellipse_at_20%_80%,rgba(34,197,94,0.08),transparent_50%),radial-gradient(ellipse_at_80%_80%,rgba(139,92,246,0.10),transparent_50%)] animate-fog-drift"
        aria-hidden="true"
      />

      {/* Dynamic Canvas Ambient 7-Dimension Particle Layer (pointer-events-none) */}
      <AtmosphereCanvas prefersReducedMotion={prefersReducedMotion} />

      {/* 3-Part Balanced Composition on 1100px+: [Thor] [Centre Content Block] [7 Guardians] */}
      <div className="relative z-30 mx-auto w-full max-w-[1400px] px-4 sm:px-6 py-10 sm:py-14 lg:py-16">
        <div className="mid-stage-layout">
          {/* 1. LEFT on Desktop / SECOND on Mobile & Tablet: Thor Hero Figure */}
          <div className="mid-thor-col">
            <div className="relative w-28 sm:w-36 min-[1100px]:w-40 xl:w-44 aspect-[337/484] flex items-end justify-center">
              <CharacterSilhouette
                characterKey="thor"
                colorPrimary={catalystConfig.colors.primary}
                colorSecondary={catalystConfig.colors.secondary}
                mode="awakened"
                className="w-full h-full"
              />
            </div>
          </div>

          {/* 2. CENTRE on Desktop / FIRST on Mobile & Tablet: OMNIVERSE Content Block */}
          <div className="mid-center-col">
            <div className="mid-panel">
              <div className="mid-logo-wrap">
                <span className="mid-logo-glow" aria-hidden="true" />
                <div className="relative z-10 flex items-center justify-center">
                  <OmniverseLogo size="mid" />
                </div>
              </div>

              <p className="mid-eyebrow">{charactersShowcase.eyebrow}</p>
              <h2 className="mid-heading font-display">{charactersShowcase.heading}</h2>
              <p className="mid-paragraph">{charactersShowcase.paragraph}</p>

              <div className="mid-chips">
                {charactersShowcase.chips.map((chip) => (
                  <span key={chip} className="mid-chip">
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 3. RIGHT on Desktop / THIRD on Mobile & Tablet: All 7 Guardians */}
          <div className="mid-guardians-col">
            {/* Tablet (640px+) & Desktop (1100px+) Staggered V-Cluster */}
            <div className="hidden sm:flex flex-col items-center gap-4">
              <div className="w-full grid grid-cols-4 gap-2.5 xl:gap-3 items-end">
                {CLUSTER_TOP_ROW.map((id) => {
                  const dim = dimensionsConfig.find((d) => d.id === id);
                  return (
                    <GuardianVSlot
                      key={dim.id}
                      dim={dim}
                      onSelect={handleGuardianClick}
                      cluster
                    />
                  );
                })}
              </div>

              <div className="w-[82%] lg:w-[78%] grid grid-cols-3 gap-2.5 xl:gap-3 items-end">
                {CLUSTER_BOTTOM_ROW.map((id) => {
                  const dim = dimensionsConfig.find((d) => d.id === id);
                  return (
                    <GuardianVSlot
                      key={dim.id}
                      dim={dim}
                      onSelect={handleGuardianClick}
                      isApex={id === 'innovaverse'}
                      extraClass={id === 'innovaverse' ? 'translate-y-2' : ''}
                      cluster
                    />
                  );
                })}
              </div>
            </div>

            {/* Narrow Mobile (< 640px) Stepped V-Pyramid */}
            <div className="sm:hidden flex flex-col gap-3">
              {MOBILE_V_ORDER.map((rowIds, rowIdx) => (
                <div
                  key={rowIdx}
                  className={`grid gap-2.5 ${
                    rowIds.length === 1 ? 'grid-cols-1 max-w-[185px] mx-auto' : 'grid-cols-2'
                  }`}
                  style={{
                    paddingLeft: rowIdx === 1 ? '8%' : rowIdx === 2 ? '3%' : '0%',
                    paddingRight: rowIdx === 1 ? '8%' : rowIdx === 2 ? '3%' : '0%',
                  }}
                >
                  {rowIds.map((id) => {
                    const dim = dimensionsConfig.find((d) => d.id === id);
                    return (
                      <GuardianVSlot
                        key={dim.id}
                        dim={dim}
                        onSelect={handleGuardianClick}
                        isApex={rowIdx === 0}
                        compact
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Selected Guardian Portal Quick Card */}
        <AnimatePresence>
          {selectedGuardian && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="mt-8 mx-auto max-w-2xl rounded-xl fractured-glass-card p-4 border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              style={{ borderColor: selectedGuardian.colors.border }}
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: selectedGuardian.colors.primary }}
                  />
                  <span className="text-xs font-mono-tech uppercase tracking-wider text-slate-300">
                    {selectedGuardian.guardian} · {selectedGuardian.name}
                  </span>
                </div>
                <p className="text-sm text-slate-200">{selectedGuardian.tagline}</p>
              </div>
              <Link
                to={`/dimensions/${selectedGuardian.slug}`}
                className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-display tracking-wider text-white border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                style={{
                  backgroundColor: `${selectedGuardian.colors.primary}22`,
                  borderColor: selectedGuardian.colors.primary,
                }}
              >
                Explore {selectedGuardian.name}
                <ChevronRight className="w-4 h-4" />
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function GuardianVSlot({
  dim,
  onSelect,
  extraClass = '',
  isApex = false,
  compact = false,
  cluster = false,
}) {
  const isGreenLantern = dim.characterKey === 'green-lantern';

  return (
    <button
      type="button"
      onClick={() => onSelect(dim)}
      className={`group relative flex flex-col items-center text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-xl cursor-pointer transition-all duration-500 ${extraClass}`}
    >
      {/* Energy column aura */}
      <div
        className="absolute inset-x-3 bottom-6 top-0 rounded-full opacity-25 blur-xl pointer-events-none transition-opacity"
        style={{ backgroundColor: dim.colors.primary }}
      />

      {/* Character Silhouette Container */}
      <div
        className={`relative w-full flex items-end justify-center transition-transform duration-300 group-hover:-translate-y-1.5 ${
          compact
            ? isApex
              ? 'h-36'
              : 'h-28'
            : cluster
            ? isApex
              ? 'h-44 xl:h-48'
              : isGreenLantern
              ? 'h-42 xl:h-46'
              : 'h-36 sm:h-40 xl:h-44'
            : isApex
            ? 'h-72 xl:h-80'
            : isGreenLantern
            ? 'h-64 xl:h-72'
            : 'h-56 xl:h-64'
        }`}
      >
        <CharacterSilhouette
          characterKey={dim.characterKey}
          colorPrimary={dim.colors.primary}
          colorSecondary={dim.colors.secondary}
          mode="active"
          className="w-full h-full"
        />
      </div>

      {/* Guardian Caption Plaque */}
      <div
        className="relative z-20 -mt-3 w-full max-w-[165px] px-2 py-1.5 rounded-lg bg-[#080a12]/90 border backdrop-blur-md transition-all group-hover:scale-105"
        style={{
          borderColor: dim.colors.border,
          boxShadow: `0 0 18px ${dim.colors.glow}`,
        }}
      >
        <p
          className="font-display text-xs sm:text-sm leading-tight tracking-wide truncate"
          style={{ color: dim.colors.primary }}
        >
          {dim.name}
        </p>
        <p className="text-[10px] sm:text-[11px] font-semibold text-slate-200 truncate">
          {dim.guardian}
        </p>
      </div>
    </button>
  );
}
