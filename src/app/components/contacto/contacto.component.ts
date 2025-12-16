import { Component } from '@angular/core';
import { Router } from '@angular/router';

/**
 * Componente Contacto de la aplicación
 * Maneja la navegación hacia la página de contacto
 * @author HabitaMe
 * @version 1.0
 */
@Component({
  selector: 'app-contacto',
  templateUrl: './contacto.component.html',
  styleUrls: ['./contacto.component.css']
})
export class ContactoComponent {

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
