import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Phone, Mail, ExternalLink, Compass } from 'lucide-react';
import OmniverseLogo from './OmniverseLogo';
import { dimensionsConfig } from '../config/dimensionsConfig';
import { siteConfig, DEVELOPERS } from '../config/siteConfig';

export default function Footer() {
  return (
    <footer className="bg-[#030408] border-t border-cyan-500/20 pt-14 pb-20 lg:pb-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/10">
          {/* Brand & Institution */}
          <div className="space-y-4">
            <OmniverseLogo size="md" restored />
            <p className="text-xs text-slate-300 leading-relaxed">
              {siteConfig.coreConcept}
            </p>
            <div className="text-xs text-slate-400 space-y-1.5">
              <p className="font-semibold text-slate-200">{siteConfig.organizer.institution}</p>
              <p>{siteConfig.organizer.department}</p>
              <p className="flex items-center gap-1.5 text-cyan-300 font-mono-tech pt-1">
                <Calendar className="w-3.5 h-3.5" />
                {siteConfig.dates.displayRange} · {siteConfig.dates.timingDisplay}
              </p>
            </div>
          </div>

          {/* Seven Dimensions Nav */}
          <div>
            <h3 className="font-display text-lg text-white tracking-wider mb-3">
              Seven Dimensions
            </h3>
            <ul className="space-y-2">
              {dimensionsConfig.map((dim) => (
                <li key={dim.id}>
                  <Link
                    to={`/dimensions/${dim.slug}`}
                    className="inline-flex items-center gap-2 text-xs text-slate-300 hover:text-white transition"
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: dim.colors.primary }}
                    />
                    <span>{dim.name}</span>
                    <span className="text-slate-500">· {dim.guardian}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Command Links & Venue */}
          <div>
            <h3 className="font-display text-lg text-white tracking-wider mb-3">
              Command Links
            </h3>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <Link to="/about" className="hover:text-cyan-300 transition">
                  About Symposium
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-cyan-300 transition">
                  All 15 Events
                </Link>
              </li>
              <li>
                <Link to="/schedule" className="hover:text-cyan-300 transition">
                  Symposium Schedule
                </Link>
              </li>
              <li>
                <Link to="/prizes" className="hover:text-cyan-300 transition">
                  Prizes &amp; Rewards
                </Link>
              </li>
              <li>
                <Link to="/rules" className="hover:text-cyan-300 transition">
                  Rules &amp; Guidelines
                </Link>
              </li>
              <li className="pt-2">
                <a
                  href={siteConfig.venue.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-amber-300 hover:text-amber-200"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  Campus Map &amp; Venue
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contacts & Register CTA */}
          <div className="space-y-3">
            <h3 className="font-display text-lg text-white tracking-wider">
              Contact Support
            </h3>
            <div className="text-xs text-slate-300 space-y-2">
              {siteConfig.contacts.studentCoordinators.slice(0, 2).map((c, idx) => {
                const digits = c.phone.replace(/\D/g, '');
                return (
                  <div key={idx} className="p-2.5 rounded-lg bg-white/[0.03] border border-white/10">
                    <p className="text-[10px] font-mono-tech uppercase text-cyan-300">{c.role}</p>
                    <p className="font-semibold text-white break-words">{c.name}</p>
                    <a
                      href={`tel:+91${digits}`}
                      className="inline-flex items-center gap-1 text-slate-400 hover:text-cyan-300 mt-0.5 transition"
                    >
                      <Phone className="w-3 h-3 shrink-0" />
                      <span>{c.phone}</span>
                    </a>
                  </div>
                );
              })}
              <a
                href={`mailto:${siteConfig.contacts.email}`}
                className="flex items-center gap-1.5 text-slate-300 hover:text-cyan-300 transition"
              >
                <Mail className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span className="truncate">{siteConfig.contacts.email}</span>
              </a>
            </div>

            <Link
              to="/dimensions?from=register"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-500 hover:to-orange-400 text-white font-display tracking-wider text-base transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Compass className="w-4 h-4" />
              View Dimensions
            </Link>
          </div>
        </div>

        <div className="pt-6 pb-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            © 2027 OMNIVERSE ’27 · {siteConfig.organizer.fullAttribution}
          </p>
          <p className="font-mono-tech text-slate-400">
            {siteConfig.taglineSecondary}
          </p>
        </div>
      </div>

      {/* Slim Bottom Developer Credit Strip */}
      <div className="relative overflow-hidden border-t border-violet-500/35 bg-[#04050c]">
        <span
          className="omni-dev-sweep pointer-events-none absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-transparent via-violet-400/12 to-transparent"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 py-3 text-center">
          <small className="inline-flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-[13px] leading-relaxed font-normal">
            <span>
              <span className="text-slate-400">{DEVELOPERS.label} </span>
              <span className="text-slate-100 font-medium drop-shadow-[0_0_8px_rgba(224,242,254,0.22)]">
                {DEVELOPERS.names.join(', ')}
              </span>
            </span>
            <span className="hidden sm:inline text-fuchsia-400" aria-hidden="true">
              |
            </span>
            <span className="text-cyan-300 font-medium">
              {DEVELOPERS.course} ({DEVELOPERS.batch})
            </span>
          </small>
        </div>
      </div>
    </footer>
  );
}
