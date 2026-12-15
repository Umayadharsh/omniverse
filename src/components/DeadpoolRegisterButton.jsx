import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowUpRight } from 'lucide-react';
import { useStory } from '../context/StoryContext';

export default function DeadpoolRegisterButton({
  label = 'Register',
  href,
  onClick,
  className = '',
  enableProjectile = true,
  size = 'lg',
}) {
  const { prefersReducedMotion } = useStory();
  const [impactState, setImpactState] = useState('idle'); // 'idle' | 'flying' | 'stuck'

  useEffect(() => {
    if (!enableProjectile || prefersReducedMotion) return;

    const trigger = () => {
      setImpactState('flying');
      const hitTimer = setTimeout(() => setImpactState('stuck'), 380);
      const resetTimer = setTimeout(() => setImpactState('idle'), 4400);
      return () => {
        clearTimeout(hitTimer);
        clearTimeout(resetTimer);
      };
    };

    const initialTimer = setTimeout(trigger, 1400);
    const interval = setInterval(trigger, 8500);
    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, [enableProjectile, prefersReducedMotion]);

  const isLarge = size === 'lg';
  const motionAnimate =
    impactState === 'stuck' && !prefersReducedMotion
      ? {
          scale: [1, 1.07, 1.03],
          x: [0, 4, -3, 2, 0],
          boxShadow: [
            '0 0 22px rgba(239,68,68,0.65)',
            '0 0 44px rgba(249,115,22,0.95)',
            '0 0 28px rgba(239,68,68,0.75)',
          ],
        }
      : { scale: 1 };
  const btnClasses = `relative z-10 inline-flex items-center gap-2.5 rounded-lg font-display tracking-wider text-white cursor-pointer border transition-all ${
    isLarge ? 'px-7 py-3.5 text-xl sm:text-2xl' : 'px-5 py-2.5 text-base sm:text-lg'
  } bg-gradient-to-r from-red-600 via-rose-600 to-orange-500 border-red-300/60 shadow-[0_0_24px_rgba(239,68,68,0.55)] hover:shadow-[0_0_36px_rgba(249,115,22,0.85)]`;

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      {/* Animated projectile blade flying in to strike the button's outer corner */}
      {enableProjectile && !prefersReducedMotion && impactState !== 'idle' && (
        <motion.div
          initial={{ x: -130, y: -42, rotate: -28, opacity: 0, scale: 0.9 }}
          animate={
            impactState === 'flying'
              ? { x: -16, y: -12, rotate: -18, opacity: 1, scale: 1 }
              : { x: -12, y: -10, rotate: -14, opacity: 1, scale: 1 }
          }
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -left-2 -top-2 z-30 pointer-events-none"
          aria-hidden="true"
        >
          {/* Stylized generic metallic-crimson kunai/blade icon — never covers CTA text */}
          <svg width="34" height="34" viewBox="0 0 40 40" className="drop-shadow-[0_0_8px_rgba(239,68,68,0.9)]">
            <path d="M4 6 L28 24 L22 28 L16 20 Z" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1" />
            <rect x="2" y="3" width="8" height="4" rx="1" transform="rotate(38 6 5)" fill="#dc2626" />
            <circle cx="4" cy="4" r="2.2" fill="none" stroke="#ef4444" strokeWidth="1.5" />
          </svg>
        </motion.div>
      )}

      {/* Impact spark flash */}
      {impactState === 'stuck' && !prefersReducedMotion && (
        <motion.span
          initial={{ scale: 0.4, opacity: 1 }}
          animate={{ scale: 2.1, opacity: 0 }}
          transition={{ duration: 0.45 }}
          className="absolute -left-1 -top-1 w-6 h-6 rounded-full bg-orange-400/80 blur-[2px] pointer-events-none z-20"
          aria-hidden="true"
        />
      )}

      {href ? (
        <motion.a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClick}
          animate={motionAnimate}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
          transition={{ duration: 0.32 }}
          className={btnClasses}
        >
          <span
            className="absolute inset-0 rounded-lg bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-40 pointer-events-none"
            aria-hidden="true"
          />
          <Sparkles className="w-5 h-5 text-amber-200 shrink-0" />
          <span className="relative">{label}</span>
          <ArrowUpRight className="w-5 h-5 shrink-0" />
        </motion.a>
      ) : (
        <motion.button
          type="button"
          onClick={onClick}
          animate={motionAnimate}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
          transition={{ duration: 0.32 }}
          className={btnClasses}
        >
          <span
            className="absolute inset-0 rounded-lg bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-40 pointer-events-none"
            aria-hidden="true"
          />
          <Sparkles className="w-5 h-5 text-amber-200 shrink-0" />
          <span className="relative">{label}</span>
          <ArrowUpRight className="w-5 h-5 shrink-0" />
        </motion.button>
      )}
    </div>
  );
}
