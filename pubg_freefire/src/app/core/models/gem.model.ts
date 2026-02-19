export type GemCategory = 'starter' | 'populaire' | 'premium';
export type GemTheme    = 'gold' | 'blue' | 'pink';

export interface GemPack {
  id: number;
  name: string;
  gems: number;
  bonusGems: number;
  price: number;
  originalPrice?: number;
  category: GemCategory;
  theme: GemTheme;
  badge: string;
  popular?: boolean;
  icon: string;
  description: string;
}
