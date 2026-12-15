// Central Asset Configuration — Replace logos, character PNGs, or campus photos here without editing components.

export const assetsConfig = {
  brandLogo: {
    // Set customLogoUrl to a PNG/SVG path if you replace the temporary animated OMNI[V]ERSE '27 emblem
    customLogoUrl: null,
    wordmarkLeft: 'OMNI',
    wordmarkCenter: 'V',
    wordmarkRight: 'ERSE',
    year: '’27',
    subtitle: 'THE FRACTURED REALITY',
  },

  characters: {
    // Processed transparent PNGs placed in /public/assets/characters/
    'dr-manhattan': {
      src: '/assets/characters/dr-manhattan.png',
      alt: 'Doctor Manhattan — Guardian of Innovaverse',
      hasSuppliedAsset: true,
    },
    'doctor-doom': {
      src: '/assets/characters/doctor-doom.png',
      alt: 'Doctor Doom — Guardian of Technoverse',
      hasSuppliedAsset: true,
    },
    batman: {
      src: '/assets/characters/batman.png',
      alt: 'Batman — Guardian of Brandverse',
      hasSuppliedAsset: true,
    },
    riddler: {
      src: '/assets/characters/riddler.png',
      alt: 'The Riddler — Guardian of Cogniverse',
      hasSuppliedAsset: true,
    },
    deadpool: {
      src: '/assets/characters/deadpool.png',
      alt: 'Deadpool — Guardian of Fusionverse',
      hasSuppliedAsset: true,
    },
    'green-lantern': {
      src: '/assets/characters/green-lantern.png',
      alt: 'Green Lantern — Guardian of Creativerse',
      hasSuppliedAsset: true,
    },
    darkseid: {
      src: '/assets/characters/darkseid.png',
      alt: 'Darkseid — Guardian of Gameverse',
      hasSuppliedAsset: true,
    },
    thor: {
      src: '/assets/characters/thor.png',
      noHammerSrc: '/assets/characters/thor-no-hammer.png',
      alt: 'Thor — Dimensional Fracture Catalyst',
      hasSuppliedAsset: true,
      aspectRatio: '337 / 484',
    },
  },

  partnerLogo: {
    // Drop a transparent PNG at /public/assets/logo/partner-logo.png
    src: '/assets/logo/partner-logo.png',
    alt: 'Sathyabama Institute of Science and Technology emblem',
    // Set a URL string to make the top-right logo clickable (empty by default)
    link: '',
  },

  campusImage: {
    // Drop the single main campus photo at /public/assets/campus/campus-main.jpg
    src: '/assets/campus/campus-main.jpg',
    alt: 'Sathyabama Institute of Science and Technology main campus building in Chennai',
    caption: 'Sathyabama Institute of Science and Technology, Chennai',
    width: 736,
    height: 516,
  },

  heroCollegeBg: {
    src: '/images/college.jpg',
    mobileSrc: '/images/college-mobile.jpg',
  },

  collegeLogo: {
    src: '/images/sathyabama-logo.png',
    alt: 'Sathyabama Institute of Science and Technology',
  },

  collegeLogoWhite: {
    src: '/images/sathyabama-logo-white.png',
    srcMobile: '/images/sathyabama-logo-white-800.png',
    alt: 'Sathyabama Institute of Science and Technology',
    width: 1600,
    height: 473,
  },

  rulesQr: {
    src: '/images/rules-qr.png',
    alt: "QR code to open the OMNIVERSE '27 rules PDF",
    width: 1024,
    height: 1024,
  },
};
