import React, { useEffect, useRef, useState } from 'react';
import {
  Phone,
  Mail,
  User,
  Users,
  GraduationCap,
  MessageSquare,
  ExternalLink,
  Globe,
  Instagram,
  Linkedin,
} from 'lucide-react';
import { siteConfig, DEVELOPERS } from '../config/siteConfig';

function getNationalDigits(phone) {
  const digits = phone.replace(/\D/g, '');
  return digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
}

function formatTelHref(phone) {
  return `tel:+91${getNationalDigits(phone)}`;
}

function formatPhoneDisplay(phone) {
  const national = getNationalDigits(phone);
  if (national.length === 10) {
    return `+91 ${national.slice(0, 5)} ${national.slice(5)}`;
  }
  return phone;
}

function getSocialIcon(id) {
  if (id === 'instagram') return <Instagram className="w-4 h-4 text-pink-400 shrink-0" aria-hidden="true" />;
  if (id === 'linkedin') return <Linkedin className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />;
  return <Globe className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />;
}

function RevealPanel({ children, className = '', delayMs = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`contact-reveal ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

function CoordinatorPanel({ title, icon: Icon, coordinators, delayMs = 0 }) {
  return (
    <RevealPanel delayMs={delayMs}>
      <div className="rounded-2xl fractured-glass-card border border-white/10 overflow-hidden">
        <div className="px-5 sm:px-6 py-4 border-b border-white/10 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 shrink-0">
            <Icon className="w-4 h-4" aria-hidden="true" />
          </div>
          <h3 className="text-xs font-mono-tech uppercase tracking-[0.22em] text-cyan-300">
            {title}
          </h3>
        </div>

        <ul className="divide-y divide-white/10">
          {coordinators.map((coord) => {
            const displayPhone = formatPhoneDisplay(coord.phone);
            const telHref = formatTelHref(coord.phone);
            return (
              <li
                key={coord.name}
                className="px-5 sm:px-6 py-3.5 min-h-[60px] flex flex-wrap sm:flex-nowrap items-center justify-between gap-x-4 gap-y-1.5 hover:bg-white/[0.04] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-8 h-8 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 inline-flex items-center justify-center shrink-0">
                    <User className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="font-semibold text-white text-sm sm:text-base break-words">
                    {coord.name}
                  </span>
                </div>

                <a
                  href={telHref}
                  aria-label={`Call ${coord.name} at ${displayPhone}`}
                  className="ml-auto inline-flex items-center gap-2 font-mono-tech text-xs sm:text-sm text-slate-200 hover:text-cyan-300 tabular-nums shrink-0 rounded-md px-1.5 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 transition-colors"
                >
                  <Phone className="w-4 h-4 text-cyan-400/80 shrink-0" aria-hidden="true" />
                  <span>{displayPhone}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </RevealPanel>
  );
}

export default function ContactSection() {
  return (
    <section id="contact" className="relative py-16 sm:py-20 bg-[#06070d] border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Centred Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="text-xs font-mono-tech uppercase tracking-[0.24em] text-sky-400">
            Command Communications
          </span>
          <h2 className="font-display text-3xl sm:text-5xl text-white uppercase tracking-wide mt-2">
            Contact Us
          </h2>
          <p className="text-sm sm:text-base text-slate-300 mt-3">
            We are here to help you with registrations, events and sponsorships.
          </p>
        </div>

        {/* 2-Column Desktop Grid (1100px+) | Single Column Under 1100px */}
        <div className="grid grid-cols-1 min-[1100px]:grid-cols-2 gap-6 items-stretch">
          {/* Left Column: Faculty Coordinators + Student Coordinators */}
          <div className="flex flex-col gap-6">
            <CoordinatorPanel
              title="Faculty Coordinators"
              icon={GraduationCap}
              coordinators={siteConfig.contacts.facultyCoordinators}
            />

            <CoordinatorPanel
              title="Student Coordinators"
              icon={Users}
              coordinators={siteConfig.contacts.studentCoordinators}
              delayMs={70}
            />
          </div>

          {/* Right Column: Get in Touch Panel */}
          <RevealPanel delayMs={120} className="h-full">
            <div className="rounded-2xl fractured-glass-card border border-white/10 overflow-hidden h-full flex flex-col">
              <div className="px-5 sm:px-6 py-4 border-b border-white/10 flex items-center gap-3">
                <div className="p-2 rounded-lg bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 shrink-0">
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                </div>
                <h3 className="text-xs font-mono-tech uppercase tracking-[0.22em] text-cyan-300">
                  Get in Touch
                </h3>
              </div>

              <div className="divide-y divide-white/10 flex-1 flex flex-col justify-between">
                <a
                  href={`mailto:${siteConfig.contacts.email}`}
                  aria-label={`Email OMNIVERSE '27 at ${siteConfig.contacts.email}`}
                  className="group flex-1 px-5 sm:px-6 py-5 flex items-center justify-between gap-4 hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400 transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-9 h-9 rounded-full bg-cyan-500/15 border border-cyan-400/30 inline-flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-cyan-400" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono-tech uppercase tracking-wider text-slate-400">
                        Official Email
                      </p>
                      <p className="text-sm sm:text-base font-semibold text-white group-hover:text-cyan-300 transition-colors break-all">
                        {siteConfig.contacts.email}
                      </p>
                    </div>
                  </div>
                </a>

                {siteConfig.contacts.socials.map((soc) => {
                  const isExternal = soc.url.startsWith('http');
                  return (
                    <a
                      key={soc.label}
                      href={soc.url}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      aria-label={soc.ariaLabel || `${soc.label}: ${soc.handle}`}
                      className="group flex-1 px-5 sm:px-6 py-5 flex items-center justify-between gap-4 hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400 transition-colors"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span className="w-9 h-9 rounded-full bg-white/5 border border-white/15 inline-flex items-center justify-center shrink-0">
                          {getSocialIcon(soc.id)}
                        </span>
                        <div className="min-w-0">
                          <p className="text-[11px] font-mono-tech uppercase tracking-wider text-slate-400">
                            {soc.label}
                          </p>
                          <p className="text-sm sm:text-base font-semibold text-white group-hover:text-cyan-300 transition-colors truncate">
                            {soc.handle}
                          </p>
                        </div>
                      </div>

                      {isExternal && (
                        <ExternalLink
                          className="w-4 h-4 text-slate-400 group-hover:text-cyan-300 shrink-0 transition-colors"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  );
                })}
              </div>
            </div>
          </RevealPanel>
        </div>

        {/* Slim Developed By Credit Line (visually lighter than Footer credit strip below) */}
        <RevealPanel delayMs={160} className="mt-12 pt-8 border-t border-white/[0.08] text-center">
          <p className="text-[11px] font-mono-tech uppercase tracking-[0.28em] text-slate-500">
            {DEVELOPERS.label}
          </p>
          <ul className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-2">
            {DEVELOPERS.names.map((name, idx) => (
              <li key={name} className="inline-flex items-center gap-2">
                <span className="px-3 py-1 rounded-full border border-white/[0.07] bg-white/[0.02] text-xs text-slate-400">
                  {name}
                </span>
                {idx < DEVELOPERS.names.length - 1 && (
                  <span className="text-slate-600 text-[10px]" aria-hidden="true">
                    ✦
                  </span>
                )}
              </li>
            ))}
          </ul>
          <p className="mt-2.5 text-[11px] font-mono-tech tracking-wider text-slate-500">
            {DEVELOPERS.course} ({DEVELOPERS.batch})
          </p>
        </RevealPanel>
      </div>
    </section>
  );
}
