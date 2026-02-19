import { Injectable } from '@angular/core';
import { GemPack, GemCategory } from '../models/gem.model';
import { Observable, of } from 'rxjs';

const MOCK_GEMS: GemPack[] = [
  {
    id: 1,
    name: 'Mini Pack',
    gems: 60,
    bonusGems: 0,
    price: 0.99,
    category: 'starter',
    theme: 'gold',
    badge: 'STARTER',
    icon: '💎',
    description: 'Idéal pour essayer la boutique.',
  },
  {
    id: 2,
    name: 'Pack Découverte',
    gems: 180,
    bonusGems: 10,
    price: 2.49,
    category: 'starter',
    theme: 'gold',
    badge: 'MINI',
    icon: '💎',
    description: 'Pack découverte pour bien débuter.',
  },
  {
    id: 3,
    name: 'Pack Basique',
    gems: 325,
    bonusGems: 25,
    price: 4.99,
    category: 'starter',
    theme: 'gold',
    badge: 'BASIQUE',
    icon: '💎',
    description: 'Le classique pour commencer.',
  },
  {
    id: 4,
    name: 'Pack Standard',
    gems: 660,
    bonusGems: 60,
    price: 8.49,
    originalPrice: 9.99,
    category: 'populaire',
    theme: 'gold',
    badge: 'POPULAIRE',
    popular: true,
    icon: '💎',
    description: 'Le best-seller de notre boutique.',
  },
  {
    id: 5,
    name: 'Pack Valeur',
    gems: 1000,
    bonusGems: 100,
    price: 12.49,
    originalPrice: 14.99,
    category: 'populaire',
    theme: 'gold',
    badge: 'MEILLEUR DEAL',
    icon: '💎',
    description: 'Excellent rapport qualité/prix.',
  },
  {
    id: 6,
    name: 'Pack Avancé',
    gems: 1800,
    bonusGems: 200,
    price: 22.99,
    originalPrice: 26.99,
    category: 'populaire',
    theme: 'gold',
    badge: 'VALEUR',
    icon: '💎',
    description: 'Pour les joueurs réguliers.',
  },
  {
    id: 7,
    name: 'Pack Pro',
    gems: 3850,
    bonusGems: 450,
    price: 47.99,
    originalPrice: 54.99,
    category: 'premium',
    theme: 'blue',
    badge: 'PRO',
    icon: '💎',
    description: 'Pour les joueurs sérieux.',
  },
  {
    id: 8,
    name: 'Pack Elite',
    gems: 8100,
    bonusGems: 1000,
    price: 89.99,
    originalPrice: 109.99,
    category: 'premium',
    theme: 'pink',
    badge: 'ELITE',
    icon: '💎',
    description: 'Le summum du gaming. Domine la zone.',
  },
];

@Injectable({ providedIn: 'root' })
export class GemsService {
  getAll(): Observable<GemPack[]> {
    return of(MOCK_GEMS);
  }

  getByCategory(cat: GemCategory): Observable<GemPack[]> {
    return of(MOCK_GEMS.filter(g => g.category === cat));
  }

  getById(id: number): Observable<GemPack | undefined> {
    return of(MOCK_GEMS.find(g => g.id === id));
  }

  getFeatured(): Observable<GemPack> {
    return of(MOCK_GEMS.find(g => g.id === 7)!);
  }

  getRelated(id: number): Observable<GemPack[]> {
    return of(MOCK_GEMS.filter(g => g.id !== id).slice(0, 4));
  }
}
