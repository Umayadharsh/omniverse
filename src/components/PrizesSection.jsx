import React from 'react';
import { Trophy, Award, BadgeCheck } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

const ICONS = [Trophy, Award, BadgeCheck];

export default function PrizesSection() {
  return (
    <section id="prizes" className="relative py-16 sm:py-20 bg-[#06070d] border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl mb-10">
          <span className="text-xs font-mono-tech uppercase tracking-[0.24em] text-amber-400">
            Prizes &amp; Recognition
          </span>
          <h2 className="font-display text-3xl sm:text-5xl text-white mt-2">
            Rewards Across The Omniverse
          </h2>
          <p className="text-sm sm:text-base text-slate-300 mt-2">{siteConfig.prizes.statusNote}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {siteConfig.prizes.items.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            const isConfirmed = item.amount !== 'To be announced';
            return (
              <div
                key={item.id}
                className="rounded-2xl fractured-glass-card border border-amber-500/25 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-400/35 flex items-center justify-center text-amber-300 mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-2xl text-white leading-tight">{item.title}</h3>
                  <p className="text-sm text-slate-300 mt-2 leading-relaxed">{item.detail}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs font-mono-tech uppercase text-slate-400">Status</span>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-mono-tech font-bold border ${
                      isConfirmed
                        ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300'
                        : 'bg-amber-500/15 border-amber-400/40 text-amber-300'
                    }`}
                  >
                    {item.amount}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
