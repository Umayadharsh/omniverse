import React from 'react';
import HolographicPassBuilder from './HolographicPassBuilder';

export default function RegistrationSection() {
  return (
    <section
      id="register"
      className="relative py-16 sm:py-24 bg-gradient-to-b from-[#06070d] via-[#070916] to-[#05050a] border-b border-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl mb-10">
          <span className="text-xs font-mono-tech uppercase tracking-[0.24em] text-cyan-400">
            Holographic Access Pass Preview
          </span>
          <h2 className="font-display text-3xl sm:text-5xl text-white mt-2">
            Forge Your Omniverse Pass
          </h2>
          <p className="text-sm sm:text-base text-slate-300 mt-2">
            Select your dimension and event to preview your live holographic participant pass, then proceed to the official Google Form to confirm your registration.
          </p>
        </div>

        <div className="rounded-3xl fractured-glass-card border border-white/15 p-6 sm:p-8">
          <HolographicPassBuilder />
        </div>
      </div>
    </section>
  );
}
