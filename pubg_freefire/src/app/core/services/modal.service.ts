import { Injectable, signal } from '@angular/core';
import { GemPack } from '../models/gem.model';

export interface ModalState {
  open: boolean;
  pack: GemPack | null;
}

@Injectable({ providedIn: 'root' })
export class ModalService {
  private _state = signal<ModalState>({ open: false, pack: null });

  readonly state = this._state.asReadonly();

  open(pack: GemPack) {
    this._state.set({ open: true, pack });
    document.body.style.overflow = 'hidden';
  }

  close() {
    this._state.set({ open: false, pack: null });
    document.body.style.overflow = '';
  }
}
