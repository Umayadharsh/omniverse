import React, { useEffect, useId } from 'react';
import { assetsConfig } from '../config/assetsConfig';

/**
 * Multi-layered cinematic character silhouette processor:
 * 1. Dark near-black noir silhouette base
 * 2. Character-specific coloured SVG contour rim-lighting
 * 3. Controlled directional highlights preserving iconic outlines
 * 4. Volumetric atmospheric aura & ground fade blending
 */
export default function CharacterSilhouette({
  characterKey,
  colorPrimary = '#38bdf8',
  colorSecondary = '#0ea5e9',
  mode = 'awakened', // 'dormant' | 'awakened' | 'active'
  hideHammer = false,
  className = '',
  imgClassName = '',
  flipHorizontal = false,
}) {
  const uid = useId().replace(/:/g, '');
  const asset = assetsConfig.characters[characterKey];

  useEffect(() => {
    if (asset?.noHammerSrc) {
      const img = new Image();
      img.src = asset.noHammerSrc;
    }
  }, [asset?.noHammerSrc]);

  const activeSrc =
    characterKey === 'thor' && hideHammer && asset?.noHammerSrc
      ? asset.noHammerSrc
      : asset?.src;

  const isDormant = mode === 'dormant';
  const isActive = mode === 'active';

  const baseFilter = isDormant
    ? 'brightness(0.16) contrast(1.45) saturate(0.25)'
    : isActive
    ? 'brightness(0.72) contrast(1.28) saturate(1.0)'
    : 'brightness(0.46) contrast(1.34) saturate(0.8)';

  return (
    <div
      className={`relative flex items-end justify-center select-none ${className}`}
      style={{
        transform: flipHorizontal ? 'scaleX(-1)' : undefined,
      }}
    >
      {/* Hidden SVG filter definition for crisp rim-light edge extraction */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <filter id={`rim-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
            <feMorphology in="SourceAlpha" operator="dilate" radius="2.6" result="dilated" />
            <feComposite in="dilated" in2="SourceAlpha" operator="out" result="edge" />
            <feGaussianBlur in="edge" stdDeviation="1.4" result="softEdge" />
            <feFlood
              floodColor={colorPrimary}
              floodOpacity={isDormant ? '0.45' : '0.95'}
              result="rimColor"
            />
            <feComposite in="rimColor" in2="softEdge" operator="in" result="coloredRim" />
            <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor={colorSecondary} floodOpacity="0.8" />
          </filter>
        </defs>
      </svg>

      {/* Layer 1: Volumetric atmospheric backlight aura */}
      <div
        className="absolute inset-x-2 inset-y-4 rounded-full pointer-events-none transition-opacity duration-500"
        style={{
          background: `radial-gradient(ellipse at 50% 42%, ${colorPrimary}${
            isDormant ? '24' : isActive ? '70' : '48'
          } 0%, ${colorSecondary}${isDormant ? '08' : '22'} 48%, transparent 74%)`,
          filter: 'blur(26px)',
        }}
      />

      {/* Layer 2: Rim-light silhouette contour extraction */}
      <img
        src={activeSrc}
        alt=""
        aria-hidden="true"
        draggable={false}
        className={`absolute inset-0 w-full h-full object-contain pointer-events-none transition-opacity duration-300 ${imgClassName}`}
        style={{
          filter: `url(#rim-${uid})`,
          opacity: isDormant ? 0.55 : isActive ? 1 : 0.85,
          maskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)',
        }}
      />

      {/* Layer 3: Sculpted dark near-black silhouette with controlled directional highlights */}
      <img
        src={activeSrc}
        alt={asset?.alt || characterKey}
        draggable={false}
        className={`relative z-10 w-full h-full object-contain pointer-events-none transition-all duration-300 ${imgClassName}`}
        style={{
          filter: `${baseFilter} drop-shadow(0 0 ${isActive ? '16px' : '8px'} ${colorPrimary}${
            isDormant ? '44' : '88'
          })`,
          maskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)',
        }}
      />

      {/* Layer 4: Subtle colour-tinted rim specular blend */}
      <div
        className="absolute inset-0 z-20 pointer-events-none mix-blend-screen transition-opacity duration-300"
        style={{
          opacity: isDormant ? 0.14 : isActive ? 0.45 : 0.28,
          background: `linear-gradient(125deg, ${colorPrimary}66 0%, transparent 42%, ${colorSecondary}44 100%)`,
          maskImage: `url("${activeSrc}")`,
          WebkitMaskImage: `url("${activeSrc}")`,
          maskSize: 'contain',
          WebkitMaskSize: 'contain',
          maskRepeat: 'no-repeat',
          WebkitMaskRepeat: 'no-repeat',
          maskPosition: 'center',
          WebkitMaskPosition: 'center',
        }}
      />
    </div>
  );
}
