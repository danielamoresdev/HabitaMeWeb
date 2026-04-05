import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

/**
 * Componente Contact de la aplicación
 * Maneja la navegación hacia la página de contacto
 * @author HabitaMe
 * @version 1.0
 */
@Component({
  selector: 'app-contact',
  imports: [RouterModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css'],
})
export class ContactComponent {

  /**
   * Constructor que inyecta el router para navegación
   * @param router Router de Angular para manejar rutas
   */
  constructor(private router: Router) {}

  /**
   * Método público para navegar a la página de contacto
   */
  irAPaginaContacto() {
    this.router.navigate(['/contacto']);
  }
}
