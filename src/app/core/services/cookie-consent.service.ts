import { Injectable, signal, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type CookieStatus = 'pending' | 'accepted' | 'rejected';

@Injectable({
  providedIn: 'root',
})
export class CookieConsentService {
  private readonly platformId = inject(PLATFORM_ID);
  
  // Signal reactivo para el estado de cookies
  readonly status = signal<CookieStatus>('pending');

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      const stored = localStorage.getItem('cookieConsent') as CookieStatus;
      if (stored === 'accepted' || stored === 'rejected') {
        this.status.set(stored);
      }
    }
  }

  acceptCookies() {
    this.status.set('accepted');
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('cookieConsent', 'accepted');
    }
  }

  rejectCookies() {
    this.status.set('rejected');
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('cookieConsent', 'rejected');
    }
  }

  resetCookies() {
    this.status.set('pending');
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('cookieConsent');
    }
  }
}
