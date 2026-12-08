// Historic factory paints. Hex values are close approximations tuned for screens,
// not official manufacturer color codes.
export type Paint = { id: string; name: string; maker: string; hex: string };

export const paints: Paint[] = [
  { id: 'guards-red', name: 'Guards Red', maker: 'Porsche', hex: '#C8102E' },
  { id: 'miami-blue', name: 'Miami Blue', maker: 'Porsche', hex: '#00A3D3' },
  { id: 'speed-yellow', name: 'Speed Yellow', maker: 'Porsche', hex: '#FFCC00' },
  { id: 'signal-green', name: 'Signal Green', maker: 'Porsche', hex: '#6DC13A' },
  { id: 'rubystar-neo', name: 'Rubystar Neo', maker: 'Porsche', hex: '#C2185B' },
  { id: 'gt-silver', name: 'GT Silver Metallic', maker: 'Porsche', hex: '#A8AAAD' },
  { id: 'laguna-seca-blue', name: 'Laguna Seca Blue', maker: 'BMW', hex: '#2C82C9' },
  { id: 'dakar-yellow', name: 'Dakar Yellow', maker: 'BMW', hex: '#E8B023' },
  { id: 'estoril-blue', name: 'Estoril Blue', maker: 'BMW', hex: '#1F4AA8' },
  { id: 'techno-violet', name: 'Techno Violet', maker: 'BMW', hex: '#5B2C83' },
  { id: 'british-racing-green', name: 'British Racing Green', maker: 'Heritage', hex: '#1F4D3A' },
];

export const DEFAULT_PAINT = 'laguna-seca-blue';
export const DEFAULT_THEME = 'dark';
