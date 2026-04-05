import { Component, HostListener } from '@angular/core';

/**
 * Componente ComoFunciona de la aplicación
 * Maneja la animación y visibilidad de las tarjetas en la sección "Cómo funciona"
 * @author HabitaMe
 * @version 1.0
 */
@Component({
  selector: 'app-how-it-works',
  imports: [],
  templateUrl: './how-it-works.component.html',
  styleUrls: ['./how-it-works.component.css']
})
export class HowItWorksComponent {
  // Indica la visibilidad de cada tarjeta
  isVisible: boolean[] = [false, false, false];

  /**
   * Escucha el evento de scroll de la ventana
   * y activa la visibilidad de las tarjetas cuando se desplazan a la vista
   */
  @HostListener('window:scroll', [])
  onScroll() {
    const cards = document.querySelectorAll('.step');
    cards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      if (rect.top < window.innerHeight - 150) {
        this.isVisible[index] = true;
      }
    });
  }
}
