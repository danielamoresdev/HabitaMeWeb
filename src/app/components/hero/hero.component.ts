import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

/**
 * Componente Hero de la aplicación
 * Muestra la sección principal de bienvenida en la página
 * @author HabitaMe
 * @version 1.0
 */
@Component({
  selector: 'app-hero',
  imports: [RouterModule],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css'],
})
export class HeroComponent {}
