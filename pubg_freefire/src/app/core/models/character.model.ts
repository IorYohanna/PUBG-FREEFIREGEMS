export interface HeroCharacter {
  name: string;
  title: string;
  description: string;
  status: 'en ligne' | 'hors ligne';
  image: string;
}

export interface HeroStat {
  value: string;
  label: string;
}

export interface TickerItem {
  text: string;
  emoji: string;
  color: string;
}
