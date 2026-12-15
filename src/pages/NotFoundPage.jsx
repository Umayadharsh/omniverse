import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Home } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <main className="min-h-[70vh] flex items-center justify-center px-4 py-20 bg-[#05050a]">
      <div className="max-w-lg text-center space-y-5 rounded-3xl fractured-glass-card border border-rose-500/30 p-8 sm:p-10">
        <span className="inline-block px-3 py-1 rounded-full bg-rose-500/15 border border-rose-400/35 text-xs font-mono-tech text-rose-300">
          ERROR 404 · DIMENSIONAL RIFT
        </span>
        <h1 className="font-display text-5xl sm:text-6xl text-white">
          Lost Between Dimensions
        </h1>
        <p className="text-sm text-slate-300">
          This coordinate does not exist in the seven restored realms of OMNIVERSE ’27. Return to the main nexus or explore a dimension below.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 text-cyan-200 font-display tracking-wider"
          >
            <Home className="w-4 h-4" />
            Return Home
          </Link>
          <Link
            to="/dimensions"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 font-display tracking-wider"
          >
            <Compass className="w-4 h-4" />
            Explore Dimensions
          </Link>
        </div>
      </div>
    </main>
  );
}
