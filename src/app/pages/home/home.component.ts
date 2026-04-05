import { Component } from '@angular/core';
import { HeroComponent } from '../../sections/hero/hero.component';
import { AboutComponent } from '../../sections/about/about.component';
import { HowItWorksComponent } from '../../sections/how-it-works/how-it-works.component';
import { AdvantagesComponent } from '../../sections/advantages/advantages.component';
import { ContactComponent } from '../../sections/contact/contact.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    HeroComponent,
    AboutComponent,
    HowItWorksComponent,
    AdvantagesComponent,
    ContactComponent
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomePageComponent {
  // Contenedor principal de la Home
}
