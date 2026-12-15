import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Layers, Cpu, ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function AboutSymposiumSection() {
  const pillars = [
    {
      icon: Layers,
      title: 'Seven Distinct Realms',
      text: 'Innovaverse, Technoverse, Cogniverse, Creativerse, Gameverse, Fusionverse, and Brandverse unite under one fractured-reality storyline.',
      accent: 'text-cyan-300 border-cyan-400/30',
    },
    {
      icon: Cpu,
      title: '15 Curated Competitions',
      text: 'Spanning hackathons, cybersecurity CTFs, technical papers, UI craft, short films, esports, cosplay, and Shark Tank pitches.',
      accent: 'text-emerald-300 border-emerald-400/30',
    },
    {
      icon: Users,
      title: 'Open to College Innovators',
      text: siteConfig.aboutSymposium.whoCanParticipate,
      accent: 'text-amber-300 border-amber-400/30',
    },
  ];

  return (
    <section className="relative py-16 sm:py-20 bg-[#06070d] border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <span className="text-xs font-mono-tech uppercase tracking-[0.24em] text-cyan-400">
              About The Symposium
            </span>
            <h2 className="font-display text-3xl sm:text-5xl text-white mt-2">
              {siteConfig.eventTitle} — {siteConfig.taglinePrimary}
            </h2>
            <p className="text-slate-300 mt-3 text-sm sm:text-base leading-relaxed">
              {siteConfig.aboutSymposium.summary}
            </p>
            <p className="text-slate-400 mt-2 text-sm leading-relaxed">
              {siteConfig.aboutSymposium.whatToExpect}
            </p>
          </div>
          <Link
            to="/about"
            className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-cyan-400/40 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-200 font-display tracking-wider text-sm transition"
          >
            Read Full Lore &amp; Overview
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="fractured-glass-card rounded-xl p-6 border border-white/10 hover:border-white/25 transition"
              >
                <div
                  className={`w-11 h-11 rounded-lg border bg-white/5 flex items-center justify-center mb-4 ${item.accent}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-2xl text-white mb-2">{item.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
