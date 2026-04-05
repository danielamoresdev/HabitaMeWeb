import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

/**
 * Componente Footer de la aplicación
 * Maneja la visibilidad y el comportamiento del pie de página,
 * incluyendo scroll dinámico
 * @author HabitaMe
 * @version 1.0
 */
@Component({
  selector: 'app-footer',
  imports: [CommonModule, RouterModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css'],
})
export class FooterComponent {
  /** Indica si la página ha sido desplazada para cambiar estilos */
  isScrolled = false;

  /**
   * Constructor que inyecta el Router
   * @param router Router de Angular
   */
  constructor(private readonly router: Router) {
  }

  /**
   * Desplaza suavemente la página hasta un elemento por su id.
   * Si no estamos en la página principal, redirige a ella y luego hace scroll.
   * @param sectionId id del elemento a desplazar
   */
  scrollTo(sectionId: string) {
    const currentUrl = this.router.url;

    if (currentUrl === '/' || currentUrl.startsWith('/home')) {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      this.router.navigateByUrl(`/#${sectionId}`);
    }
  }

  /**
   * Detecta el scroll de la ventana para actualizar la variable isScrolled
   * y poder aplicar estilos dinámicos al footer si es necesario
   */
  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 10;
  }
}
