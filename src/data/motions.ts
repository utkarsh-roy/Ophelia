export interface MotionStudy {
  id: string;
  number: string;
  name: string;
  curveLabel: string;
  duration: string;
  description: string;
  animationClass: string;
  cssSnippet: string;
  innerSvg: string;
}

export const MOTION_STUDIES: MotionStudy[] = [
  {
    id: 'still-water',
    number: 'M.01',
    name: 'Still Water',
    curveLabel: 'cubic-bezier(0.45, 0.05, 0.55, 0.95)',
    duration: '3.8s',
    description: 'Slow harmonic ripples suited for loading states, ambient headers, and quiet emphasis.',
    animationClass: 'anim-water',
    cssSnippet: `.ophelia-water {
  animation: ophelia-still-water 3.8s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
}`,
    innerSvg: `<path d="M8 14h32"/><path d="M14 24h20"/><path d="M10 34h28"/>`,
  },
  {
    id: 'inked-stroke',
    number: 'M.02',
    name: 'Inked Stroke',
    curveLabel: 'cubic-bezier(0.22, 1, 0.36, 1)',
    duration: '3.2s',
    description: 'Linework draws itself onto cotton paper like an archival nib sketching in real time.',
    animationClass: 'anim-draw',
    cssSnippet: `.ophelia-draw path {
  stroke-dasharray: 120;
  animation: ophelia-stroke-draw 3.2s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}`,
    innerSvg: `<path d="M24 6C15 14 12 24 18.5 34c2 3 5.5 6.5 5.5 8 0-1.5 3.5-5 5.5-8C36 24 33 14 24 6Z"/><path d="M24 14v22"/>`,
  },
  {
    id: 'drift',
    number: 'M.03',
    name: 'Buoyant Drift',
    curveLabel: 'cubic-bezier(0.45, 0.05, 0.55, 0.95)',
    duration: '4.6s',
    description: 'Weightless vertical float with a whisper of rotation—never rigid, never frantic.',
    animationClass: 'anim-drift',
    cssSnippet: `.ophelia-drift {
  animation: ophelia-drift 4.6s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
}`,
    innerSvg: `<circle cx="24" cy="24" r="14"/><path d="M24 10v28"/><path d="M10 24h28"/>`,
  },
  {
    id: 'petal-fall',
    number: 'M.04',
    name: 'Petal Fall',
    curveLabel: 'cubic-bezier(0.45, 0.05, 0.55, 0.95)',
    duration: '4.2s',
    description: 'A gentle diagonal descent with fading opacity, echoing willow leaves along a current.',
    animationClass: 'anim-petal',
    cssSnippet: `.ophelia-petal {
  animation: ophelia-petal-fall 4.2s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
}`,
    innerSvg: `<path d="M24 10c-6 4-8 12-4 20 2 3 4 5 4 6 0-1 2-3 4-6 4-8 2-16-4-20Z"/>`,
  },
  {
    id: 'veil-reveal',
    number: 'M.05',
    name: 'Veil Reveal',
    curveLabel: 'cubic-bezier(0.16, 1, 0.3, 1)',
    duration: '2.8s',
    description: 'Editorial entrance curve: content lifts delicately from stillness into clear focus.',
    animationClass: 'anim-veil',
    cssSnippet: `.ophelia-veil {
  animation: ophelia-veil 0.9s cubic-bezier(0.16, 1, 0.3, 1) both;
}`,
    innerSvg: `<rect x="10" y="10" width="28" height="28"/><path d="M16 20h16M16 26h10M16 32h14"/>`,
  },
  {
    id: 'gentle-breath',
    number: 'M.06',
    name: 'Gentle Breath',
    curveLabel: 'cubic-bezier(0.45, 0.05, 0.55, 0.95)',
    duration: '4.0s',
    description: 'Subtle luminous pulse for focus rings, presence dots, and quiet ambient cues.',
    animationClass: 'anim-breath',
    cssSnippet: `.ophelia-breath {
  animation: ophelia-breath 4s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
}`,
    innerSvg: `<circle cx="24" cy="24" r="14"/><circle cx="24" cy="24" r="7"/><circle cx="24" cy="24" r="1.5"/>`,
  },
];
