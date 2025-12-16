import { Component } from '@angular/core';
import { HeroComponent } from "../../components/hero/hero.component";
import { AboutComponent } from "../../components/about/about.component";
import { ComoFuncionaComponent } from "../../components/como-funciona/como-funciona.component";
import { VentajasComponent } from "../../components/ventajas/ventajas.component";
import { ContactoComponent } from "../../components/contacto/contacto.component";

/**
 * Componente HomePage de la aplicación
 * Componente principal de la página de inicio que integra
 * las secciones Hero, About, Cómo Funciona, Ventajas y Contacto.
 * @author HabitaMe
 * @version 1.0
 */
@Component({
  selector: 'app-home-page',
  imports: [
    HeroComponent,
    AboutComponent,
    ComoFuncionaComponent,
    VentajasComponent,
    ContactoComponent
  ],
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.css'],
})
export class HomePageComponent {
  // Este componente actúa como contenedor de otros componentes de la página de inicio
}
