export interface PalettePlate {
  id: string;
  number: string;
  name: string;
  note: string;
  swatches: { label: string; hex: string }[];
}

export const PALETTE_PLATES: PalettePlate[] = [
  {
    id: 'cotton-rag',
    number: 'P.01',
    name: 'Ophelia Signature',
    note: 'Official four-tone green spectrum paired with crisp white.',
    swatches: [
      { label: 'Deep Willow', hex: '#457A4C' },
      { label: 'Emerald Leaf', hex: '#64B37C' },
      { label: 'Spring Green', hex: '#93D486' },
      { label: 'Pale Dew', hex: '#DCEFC4' },
    ],
  },
  {
    id: 'river-willow',
    number: 'P.02',
    name: 'River Willow',
    note: 'Muted botanical greens drawn from the shaded bank in Millais.',
    swatches: [
      { label: 'Mist', hex: '#D8DDD7' },
      { label: 'Sage', hex: '#8FA092' },
      { label: 'Willow', hex: '#58695C' },
      { label: 'Deep Moss', hex: '#2D3830' },
    ],
  },
  {
    id: 'dried-rosemary',
    number: 'P.03',
    name: 'Dried Rosemary',
    note: 'Subtle pressed-flower accents for editorial highlights.',
    swatches: [
      { label: 'Parchment', hex: '#F2E7E4' },
      { label: 'Blush Ash', hex: '#C7A9AA' },
      { label: 'Dried Rose', hex: '#8F5F63' },
      { label: 'Ochre', hex: '#8C7853' },
    ],
  },
  {
    id: 'dusk-stream',
    number: 'P.04',
    name: 'Dusk Stream',
    note: 'Quiet slate blues and deep ink for dark gallery editions.',
    swatches: [
      { label: 'Silver', hex: '#C5CFD4' },
      { label: 'Slate', hex: '#748B98' },
      { label: 'Stream', hex: '#4E6370' },
      { label: 'Night', hex: '#141614' },
    ],
  },
];
