import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CookieConsentService } from '../../../core/services/cookie-consent.service';

@Component({
  selector: 'app-cookie-banner',
  imports: [RouterModule],
  templateUrl: './cookie-banner.html',
  styleUrl: './cookie-banner.css',
})
export class CookieBannerComponent {
  readonly cookieConsentService = inject(CookieConsentService);

  accept() {
    this.cookieConsentService.acceptCookies();
  }

  reject() {
    this.cookieConsentService.rejectCookies();
  }
}
