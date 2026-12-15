import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap } from 'lucide-react';
import AboutSymposiumSection from '../components/AboutSymposiumSection';
import AboutSathyabamaSection from '../components/AboutSathyabamaSection';
import { catalystConfig, dimensionsConfig } from '../config/dimensionsConfig';
import { siteConfig } from '../config/siteConfig';
import CharacterSilhouette from '../components/CharacterSilhouette';

export default function AboutPage() {
  return (
    <main>
      <section className="py-14 sm:py-20 bg-[#05050a] border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="text-xs font-mono-tech uppercase tracking-[0.24em] text-cyan-400">
            The Fractured Reality Lore
          </span>
          <h1 className="font-display text-4xl sm:text-6xl text-white mt-2">
            About {siteConfig.eventTitle}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 mt-3 max-w-3xl leading-relaxed">
            {siteConfig.coreConcept} Organised by the {siteConfig.organizer.fullAttribution}.
          </p>

          {/* Catalyst + Guardians Alliance Summary */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center rounded-2xl fractured-glass-card border border-sky-500/30 p-6">
            <div className="lg:col-span-3 flex justify-center">
              <div className="w-32 aspect-[337/484]">
                <CharacterSilhouette
                  characterKey="thor"
                  colorPrimary={catalystConfig.colors.primary}
                  colorSecondary={catalystConfig.colors.secondary}
                  mode="active"
                  className="w-full h-full"
                />
              </div>
            </div>
            <div className="lg:col-span-9 space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono-tech uppercase text-sky-300">
                <Zap className="w-4 h-4" />
                The Catalyst Above the V · {catalystConfig.name}
              </div>
              <h2 className="font-display text-3xl text-white">How Reality Fractured</h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {catalystConfig.storyDescription} Thor is not an eighth dimension—his strike is the ignition point that fractured the multiverse into seven distinct realms, calling seven guardians into a unified V-formation to restore balance.
              </p>
              <div className="pt-2">
                <Link
                  to="/dimensions"
                  className="inline-flex items-center gap-1.5 text-xs font-display tracking-wider text-cyan-300 hover:text-cyan-200"
                >
                  Inspect All Seven Guardians
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {dimensionsConfig.map((dim) => (
              <Link
                key={dim.id}
                to={`/dimensions/${dim.slug}`}
                className="rounded-xl border border-white/10 hover:border-white/25 bg-white/[0.03] p-4 transition"
              >
                <p className="font-display text-xl" style={{ color: dim.colors.primary }}>
                  {dim.name}
                </p>
                <p className="text-xs font-semibold text-white">{dim.guardian}</p>
                <p className="text-xs text-slate-400 mt-1">{dim.storyRole}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <AboutSymposiumSection />
      <AboutSathyabamaSection />
    </main>
  );
}
