import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home/home.component';
import { ContactPageComponent } from './pages/contact/contact.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { PrivacyComponent } from './pages/legal/privacy/privacy.component';
import { TermsComponent } from './pages/legal/terms/terms.component';
import { CookiesComponent } from './pages/legal/cookies/cookies.component';

export const routes: Routes = [
  { path: '', component: HomePageComponent, title: 'HabitaMe – Encuentra tu habitación ideal' },
  { path: 'home', redirectTo: '', pathMatch: 'full' },
  { path: 'contacto', component: ContactPageComponent, title: 'HabitaMe – Contacta con nuestro equipo' },
  { path: 'privacidad', component: PrivacyComponent, title: 'HabitaMe - Privacidad' },
  { path: 'terminos', component: TermsComponent, title: 'HabitaMe - Términos' },
  { path: 'cookies', component: CookiesComponent, title: 'HabitaMe - Cookies' },
  { path: '**', component: NotFoundComponent, title: 'HabitaMe - 404 No encontrado' }
];