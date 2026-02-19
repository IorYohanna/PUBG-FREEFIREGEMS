import { Injectable } from '@angular/core';
import { NewsArticle } from '../models/news.model';
import { Observable, of } from 'rxjs';

const MOCK_NEWS: NewsArticle[] = [
  {
    id: 1,
    title: 'Nouvelle saison PUBG — Des Gems bonus pour tous les joueurs!',
    excerpt:
      'La saison 28 arrive avec des récompenses exclusives. Rechargez vos Gems maintenant et profitez de 1000 Gems bonus offerts sur tous les packs Premium...',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80',
    tag: 'MISE À JOUR',
    tagColor: 'gold',
    date: '19 Fév 2026',
    views: 14982,
    featured: true,
  },
  {
    id: 2,
    title: 'Set "Predator Noir" disponible en boutique dès maintenant',
    excerpt: 'Le skin le plus attendu de la saison est là.',
    image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=400&q=80',
    tag: 'SKINS',
    tagColor: 'blue',
    date: '17 Fév 2026',
  },
  {
    id: 3,
    title: 'Tournoi communautaire — 10,000 Gems à gagner ce mois',
    excerpt: 'Inscrivez-vous maintenant et tentez de remporter le jackpot.',
    image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=400&q=80',
    tag: 'ÉVÉNEMENT',
    tagColor: 'green',
    date: '15 Fév 2026',
  },
  {
    id: 4,
    title: 'Flash Sale ce weekend — -40% sur les packs Premium',
    excerpt: 'Ne manquez pas cette opportunité limitée.',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&q=80',
    tag: 'PROMO',
    tagColor: 'pink',
    date: '14 Fév 2026',
  },
  {
    id: 5,
    title: 'Comment utiliser vos Gems efficacement pour progresser?',
    excerpt: 'Guide complet pour maximiser votre investissement en Gems.',
    image: 'https://images.unsplash.com/photo-1600861194802-a2b11076bc51?w=400&q=80',
    tag: 'GUIDE',
    tagColor: 'gold',
    date: '12 Fév 2026',
  },
];

@Injectable({ providedIn: 'root' })
export class NewsService {
  getAll(): Observable<NewsArticle[]> {
    return of(MOCK_NEWS);
  }

  getFeatured(): Observable<NewsArticle> {
    return of(MOCK_NEWS.find(n => n.featured)!);
  }

  getSidebar(): Observable<NewsArticle[]> {
    return of(MOCK_NEWS.filter(n => !n.featured));
  }
}
