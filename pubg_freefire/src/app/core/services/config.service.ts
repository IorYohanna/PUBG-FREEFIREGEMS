import { Injectable } from '@angular/core';
import { HeroCharacter, HeroStat, TickerItem } from '../models/character.model';
import { Observable, of } from 'rxjs';

const TICKER_ITEMS: TickerItem[] = [
  { emoji: '🔥', text: 'PROMO FLASH — 2000 GEMS À -30% AUJOURD\'HUI', color: '#aaa' },
  { emoji: '💎', text: 'LIVRAISON INSTANTANÉE GARANTIE',              color: '#F5A623' },
  { emoji: '🏆', text: '+50,000 JOUEURS NOUS FONT CONFIANCE',         color: '#aaa' },
  { emoji: '⚡', text: 'PAIEMENT SÉCURISÉ — orange / Mvola / Airtel ',   color: '#4FC3F7' },
  { emoji: '🎮', text: 'COMPATIBLE PUBG MOBILE & PC',                 color: '#aaa' },
];

const HERO_CHARACTER: HeroCharacter = {
  name: 'COMMANDANT VICTOR',
  title: 'Vétéran de Miramar',
  description:
    'Vétéran de l\'arène de Miramar. Équipé des meilleurs skins débloqués avec des Gems exclusifs.',
    status: 'en ligne',
    image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=600&q=80',
};

const HERO_STATS: HeroStat[] = [
  { value: '50K+',  label: 'JOUEURS'      },
  { value: '99%',   label: 'SATISFACTION' },
  { value: '<1min', label: 'LIVRAISON'    },
];

const WHY_US = [
  {
    icon: '⚡',
    title: 'LIVRAISON ULTRA-RAPIDE',
    desc: 'Recevez vos Gems en moins d\'une minute, directement dans votre compte PUBG.',
  },
  {
    icon: '🔒',
    title: '100% SÉCURISÉ',
    desc: 'Paiement crypté SSL. Vos données sont protégées à chaque transaction.',
  },
  {
    icon: '💰',
    title: 'MEILLEURS PRIX',
    desc: 'Prix garantis les plus bas du marché, avec des promotions régulières.',
  },
  {
    icon: '🎮',
    title: 'SUPPORT 24/7',
    desc: 'Notre équipe de gamers est disponible en tout temps pour vous aider.',
  },
];

@Injectable({ providedIn: 'root' })
export class ConfigService {
  getTickerItems(): Observable<TickerItem[]>     { return of(TICKER_ITEMS); }
  getHeroCharacter(): Observable<HeroCharacter>  { return of(HERO_CHARACTER); }
  getHeroStats(): Observable<HeroStat[]>         { return of(HERO_STATS); }
  getWhyUs(): Observable<typeof WHY_US>          { return of(WHY_US); }
}
