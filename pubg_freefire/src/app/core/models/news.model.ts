export type NewsTag = 'MISE À JOUR' | 'SKINS' | 'ÉVÉNEMENT' | 'PROMO' | 'GUIDE';

export interface NewsArticle {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  tag: NewsTag;
  tagColor: string;
  date: string;
  views?: number;
  featured?: boolean;
}
