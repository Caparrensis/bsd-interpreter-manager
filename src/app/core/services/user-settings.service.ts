import { Injectable } from '@angular/core';
import { UserSettings } from '../models/user-settings.model';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class UserSettingsService {
  private settings$ = new BehaviorSubject<UserSettings | null>(null);

  getSettings(): Observable<UserSettings | null> {
    return this.settings$.asObservable();
  }

  updateSettings(settings: UserSettings): void {
    this.settings$.next(settings);
  }
}
