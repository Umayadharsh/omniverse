import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, ArrowRight } from 'lucide-react';
import { GENERAL_RULES, RULES_SUBTITLE } from '../data/events';

export default function RulesSection() {
  return (
    <section id="rules" className="relative py-16 sm:py-20 bg-[#05050a] border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-mono-tech uppercase tracking-[0.24em] text-rose-400">
              Symposium Directives
            </span>
            <h2 className="font-display text-3xl sm:text-5xl text-white mt-2">
              Rules &amp; Regulations
            </h2>
            <p className="text-sm text-slate-300 mt-2 max-w-3xl">{RULES_SUBTITLE}</p>
          </div>
          <Link
            to="/rules"
            className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-rose-400/40 bg-rose-500/10 hover:bg-rose-500/20 text-rose-200 font-display tracking-wider text-sm transition"
          >
            Full Rules, QR &amp; Schedule
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="rounded-2xl fractured-glass-card border border-white/10 p-6 sm:p-7">
          <div className="flex items-center gap-3 mb-5 pb-4 border-b border-white/10">
            <div className="p-2.5 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-300">
              <ShieldAlert className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-2xl text-white">General Rules (1–17)</h3>
              <p className="text-xs text-slate-400">
                Mandatory guidelines applicable to all symposium participants.
              </p>
            </div>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 text-sm text-slate-300">
            {GENERAL_RULES.map((rule, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="font-mono-tech text-xs text-rose-300 font-bold mt-0.5 shrink-0 min-w-[24px]">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <span>{rule}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
