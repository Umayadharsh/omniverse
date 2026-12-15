import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, MessageCircle, Compass } from 'lucide-react';
import { useStory } from '../context/StoryContext';
import CharacterSilhouette from './CharacterSilhouette';

const PROMO_MESSAGES = [
  'Hey! Your next adventure is waiting. Ready?',
  'Technoverse is calling. Think you can survive the challenge?',
  'Still exploring? Your registration portal is right here.',
  'Seven dimensions. Fifteen events. What’s your move?',
];

const QUICK_RECOMMENDATIONS = [
  { label: 'Hackers & Builders', target: '/events/sprint6', desc: 'Sprint6 (6-Hr Hackathon)' },
  { label: 'Cyber Defenders', target: '/events/capture-the-flag', desc: 'Capture the Flag' },
  { label: 'Design & Film Buffs', target: '/dimensions/creativerse', desc: 'Creativerse Realm' },
  { label: 'Founders & Strategists', target: '/events/shark-tank', desc: 'Shark Tank Pitch' },
];

export default function FloatingAssistant() {
  const { prefersReducedMotion } = useStory();
  const [dismissed, setDismissed] = useState(false);
  const [minimised, setMinimised] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    if (isOpen || dismissed || minimised) return;
    const interval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % PROMO_MESSAGES.length);
    }, 6500);
    return () => clearInterval(interval);
  }, [isOpen, dismissed, minimised]);

  if (dismissed) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex flex-col items-end gap-2.5 max-w-[calc(100vw-2rem)]">
      {/* Expanded J.A.R.V.I.S. / Deadpool Promo Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.95 }}
            className="w-80 sm:w-96 rounded-2xl fractured-glass-card border border-red-500/45 shadow-[0_20px_50px_rgba(0,0,0,0.85)] overflow-hidden"
          >
            <div className="px-4 py-3 bg-gradient-to-r from-red-950/90 via-[#15080d] to-slate-900 border-b border-red-500/30 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                <span className="font-display text-lg text-white tracking-wider">
                  D.E.A.D.P.O.O.L // NEXUS AI
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Minimise assistant"
                  className="p-1 rounded hover:bg-white/10 text-slate-300 cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setDismissed(true)}
                  aria-label="Close assistant"
                  className="p-1 rounded hover:bg-white/10 text-slate-300 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-4 space-y-3">
              <p className="text-xs text-slate-200 bg-white/5 border border-white/10 rounded-xl p-3 leading-relaxed">
                “{PROMO_MESSAGES[msgIndex]}”
              </p>

              <div>
                <p className="text-[10px] font-mono-tech uppercase tracking-widest text-slate-400 mb-2">
                  Quick Dimension Recommendations
                </p>
                <div className="grid grid-cols-1 gap-1.5">
                  {QUICK_RECOMMENDATIONS.map((rec) => (
                    <Link
                      key={rec.target}
                      to={rec.target}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-between px-3 py-2 rounded-lg bg-white/[0.04] hover:bg-red-500/15 border border-white/10 hover:border-red-400/40 text-xs transition"
                    >
                      <span className="text-slate-300">{rec.label}</span>
                      <span className="font-semibold text-red-300">{rec.desc}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 pt-1">
                <Link
                  to="/dimensions?from=register"
                  onClick={() => setIsOpen(false)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-gradient-to-r from-red-600 to-orange-500 text-white font-display tracking-wider text-sm"
                >
                  <Compass className="w-4 h-4" />
                  View Dimensions
                </Link>
                <Link
                  to="/events"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 text-xs text-slate-200"
                >
                  Events
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Speech Bubble + Floating Character Trigger */}
      <div className="flex items-end gap-2.5">
        {!isOpen && !minimised && (
          <div className="hidden sm:flex items-center gap-2 max-w-[235px] px-3.5 py-2 rounded-2xl rounded-br-sm bg-[#0b0e19]/95 border border-red-500/40 shadow-xl text-xs text-slate-200">
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="text-left leading-snug hover:text-white cursor-pointer"
            >
              {PROMO_MESSAGES[msgIndex]}
            </button>
            <button
              type="button"
              onClick={() => setMinimised(true)}
              aria-label="Hide promo speech bubble"
              className="text-slate-400 hover:text-white shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setMinimised(false);
              setIsOpen((o) => !o);
            }}
            aria-label="Open OMNIVERSE Promo Assistant"
            className="group relative w-14 h-14 rounded-full bg-gradient-to-br from-[#1b080c] to-[#080a12] border-2 border-red-500/70 shadow-[0_0_24px_rgba(239,68,68,0.5)] hover:scale-105 transition overflow-hidden flex items-center justify-center cursor-pointer"
          >
            <CharacterSilhouette
              characterKey="deadpool"
              colorPrimary="#ef4444"
              colorSecondary="#dc2626"
              mode="active"
              className="w-12 h-14 translate-y-1"
            />
            <span className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-red-500 border-2 border-[#080a12] flex items-center justify-center">
              <MessageCircle className="w-2 h-2 text-white" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
