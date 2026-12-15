// Authoritative 7 Dimensions & V-Formation Guardian Mapping
// Order and assignments are fixed per OMNIVERSE '27 canon.
import { DIMENSION_FORMS } from './registration';

export const catalystConfig = {
  id: 'thor',
  name: 'Thor',
  roleTitle: 'The Dimensional Catalyst',
  storyDescription: 'Accidentally strikes the nexus, fracturing reality into seven unstable dimensions.',
  colors: {
    primary: '#38bdf8',
    secondary: '#60a5fa',
    accent: '#e0f2fe',
    glow: 'rgba(56, 189, 248, 0.75)',
  },
};

export const dimensionsConfig = [
  {
    id: 'innovaverse',
    number: 1,
    slug: 'innovaverse',
    name: 'Innovaverse',
    shortLabel: '01 · Innovaverse',
    guardian: 'Doctor Manhattan',
    characterKey: 'dr-manhattan',
    vPosition: 'centre-apex',
    vOrderDesktop: 3, // Left-to-right index 0..6 in V: 3 is centre apex
    storyRole: 'Stabilises the atomic core.',
    registrationUrl: DIMENSION_FORMS.innovaverse,
    tagline: 'Atomic ideation, research breakthroughs & 4-hour rapid prototyping.',
    description:
      'At the apex of the fractured reality, Doctor Manhattan commands pure innovation—where technical research papers and rapid 4-hour hackathons forge tomorrow’s architectures.',
    atmosphere: 'Quantum blue plasma, atomic orbital rings, and crystalline white luminosity.',
    colors: {
      primary: '#00e5ff',
      secondary: '#38bdf8',
      accent: '#e0f7ff',
      darkBg: '#03131f',
      glow: 'rgba(0, 229, 255, 0.55)',
      border: 'rgba(56, 189, 248, 0.45)',
    },
  },
  {
    id: 'technoverse',
    number: 2,
    slug: 'technoverse',
    name: 'Technoverse',
    shortLabel: '02 · Technoverse',
    guardian: 'Doctor Doom',
    characterKey: 'doctor-doom',
    vPosition: 'inner-left',
    vOrderDesktop: 2,
    storyRole: 'Secures the dimensional firewall.',
    registrationUrl: DIMENSION_FORMS.technoverse,
    tagline: 'Cryptographic vaults, cyber defense & high-stakes escape engineering.',
    description:
      'Forged in brushed steel and arcane emerald light, Doctor Doom’s domain tests analytical precision through Capture the Flag gauntlets and mind-bending Escape Rooms.',
    atmosphere: 'Metallic emerald energy, encrypted steel matrices, and fortress shadows.',
    colors: {
      primary: '#10b981',
      secondary: '#059669',
      accent: '#94a3b8',
      darkBg: '#031510',
      glow: 'rgba(16, 185, 129, 0.55)',
      border: 'rgba(16, 185, 129, 0.45)',
    },
  },
  {
    id: 'cogniverse',
    number: 3,
    slug: 'cogniverse',
    name: 'Cogniverse',
    shortLabel: '03 · Cogniverse',
    guardian: 'The Riddler',
    characterKey: 'riddler',
    vPosition: 'middle-left',
    vOrderDesktop: 1,
    storyRole: 'Guards the intellectual realm.',
    registrationUrl: DIMENSION_FORMS.cogniverse,
    tagline: 'Sharp intellect, rapid-fire trivia & razor-edged debate arenas.',
    description:
      'Shrouded in acid-green enigmas and gilded question marks, The Riddler presides over the realm of wit—challenging minds in BrainByte quiz battles and CrossFire debates.',
    atmosphere: 'Acid green neon ciphers, noir shadow geometry, and subtle gold accents.',
    colors: {
      primary: '#a3e635',
      secondary: '#65a30d',
      accent: '#eab308',
      darkBg: '#0c1604',
      glow: 'rgba(163, 230, 53, 0.55)',
      border: 'rgba(163, 230, 53, 0.45)',
    },
  },
  {
    id: 'creativerse',
    number: 4,
    slug: 'creativerse',
    name: 'Creativerse',
    shortLabel: '04 · Creativerse',
    guardian: 'Green Lantern',
    characterKey: 'green-lantern',
    vPosition: 'outer-left',
    vOrderDesktop: 0,
    storyRole: 'Rebuilds the fractured visuals.',
    registrationUrl: DIMENSION_FORMS.creativerse,
    tagline: 'Hard-light UI craft, viral visual storytelling & cinematic short films.',
    description:
      'Powered by willpower and luminous emerald light, Green Lantern’s dimension celebrates visual creators across UI design, reel production, and short filmmaking.',
    atmosphere: 'Luminous emerald constructs, volumetric light beams, and deep obsidian.',
    colors: {
      primary: '#22c55e',
      secondary: '#4ade80',
      accent: '#bbf7d0',
      darkBg: '#03180c',
      glow: 'rgba(34, 197, 94, 0.58)',
      border: 'rgba(74, 222, 128, 0.45)',
    },
  },
  {
    id: 'gameverse',
    number: 5,
    slug: 'gameverse',
    name: 'Gameverse',
    shortLabel: '05 · Gameverse',
    guardian: 'Darkseid',
    characterKey: 'darkseid',
    vPosition: 'outer-right',
    vOrderDesktop: 6,
    storyRole: 'Commands the gaming arena.',
    registrationUrl: DIMENSION_FORMS.gameverse,
    tagline: 'Campus treasure hunts & high-intensity Free Fire battlegrounds.',
    description:
      'Where cosmic violet storms meet crimson Omega energy, Darkseid rules the arena of strategy, speed, and survival across Trace Route and Road to Booyah.',
    atmosphere: 'Cosmic violet nebulae, crimson omega discharge, and obsidian stone.',
    colors: {
      primary: '#8b5cf6',
      secondary: '#7c3aed',
      accent: '#ef4444',
      darkBg: '#120620',
      glow: 'rgba(139, 92, 246, 0.58)',
      border: 'rgba(139, 92, 246, 0.48)',
    },
  },
  {
    id: 'fusionverse',
    number: 6,
    slug: 'fusionverse',
    name: 'Fusionverse',
    shortLabel: '06 · Fusionverse',
    guardian: 'Deadpool',
    characterKey: 'deadpool',
    vPosition: 'middle-right',
    vOrderDesktop: 5,
    storyRole: 'Brings energy and entertainment to the alliance.',
    registrationUrl: DIMENSION_FORMS.fusionverse,
    tagline: 'Fourth-wall-breaking cosplay, ad-zap chaos & pure stage charisma.',
    description:
      'Unpredictable, loud, and impossibly stylish—Deadpool’s crimson dimension fuses pop-culture cosplay and spontaneous AdVenture pitches into unforgettable stage moments.',
    atmosphere: 'Intense crimson flares, brushed metallic silver blades, and noir smoke.',
    colors: {
      primary: '#ef4444',
      secondary: '#dc2626',
      accent: '#cbd5e1',
      darkBg: '#1c0508',
      glow: 'rgba(239, 68, 68, 0.58)',
      border: 'rgba(239, 68, 68, 0.48)',
    },
  },
  {
    id: 'brandverse',
    number: 7,
    slug: 'brandverse',
    name: 'Brandverse',
    shortLabel: '07 · Brandverse',
    guardian: 'Batman / Bruce Wayne',
    characterKey: 'batman',
    vPosition: 'inner-right',
    vOrderDesktop: 4,
    storyRole: 'Strategises and funds the alliance.',
    registrationUrl: DIMENSION_FORMS.brandverse,
    tagline: 'Executive pitches, brand warfare & boardroom strategy.',
    description:
      'From Gotham-noir shadows edged in burnished gold, Bruce Wayne commands the arena of enterprise—testing founders and strategists in Shark Tank and Brandstorm.',
    atmosphere: 'Midnight black obsidian, burnished Wayne-tech gold, and muted amber.',
    colors: {
      primary: '#f59e0b',
      secondary: '#d97706',
      accent: '#fef08a',
      darkBg: '#161003',
      glow: 'rgba(245, 158, 11, 0.55)',
      border: 'rgba(245, 158, 11, 0.45)',
    },
  },
];

export const getDimensionById = (id) =>
  dimensionsConfig.find((dim) => dim.id === id || dim.slug === id);

// V-formation left-to-right visual sequence:
// Outer Left (Creativerse) -> Middle Left (Cogniverse) -> Inner Left (Technoverse) -> Centre Apex (Innovaverse) -> Inner Right (Brandverse) -> Middle Right (Fusionverse) -> Outer Right (Gameverse)
export const vFormationOrder = [...dimensionsConfig].sort(
  (a, b) => a.vOrderDesktop - b.vOrderDesktop
);
