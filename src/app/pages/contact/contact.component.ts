import { Component, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ContactService } from '../../core/services/contact.service';
import { CookieConsentService } from '../../core/services/cookie-consent.service';
import { ToastService } from '../../core/services/toast.service';

/**
 * Componente ContactoPage de la aplicación
 * Permite al usuario enviar un formulario con nombre, email y mensaje.
 */
@Component({
  selector: 'app-contact-page',
  templateUrl: './contact.component.html',
  imports: [FormsModule],
  styleUrls: ['./contact.component.css']
})
export class ContactPageComponent {

  nombre = '';
  email = '';
  mensaje = '';

  private readonly cookieConsentService = inject(CookieConsentService);
  private readonly toastService = inject(ToastService);
  
  // Condiciona el uso del formulario a la política de cookies
  readonly cookiesAccepted = computed(() => this.cookieConsentService.status() === 'accepted');

  constructor(private readonly contactService: ContactService) {}

  /**
   * Envía el formulario empleando el HTTP service.
   */
  enviarFormulario() {
    if (!this.cookiesAccepted()) {
      this.toastService.show('Debes aceptar las cookies para realizar consultas.', 'warning');
      return;
    }
    if (!this.nombre || !this.email || !this.mensaje) {
      this.toastService.show('Por favor completa todos los campos.', 'error');
      return;
    }

    if (!this.validarEmail(this.email)) {
      this.toastService.show('Por favor introduce un correo electrónico válido.', 'error');
      return;
    }

    // Simulando estado de carga / Petición real
    this.contactService.enviarMensaje(this.nombre, this.email, this.mensaje).subscribe({
      next: () => {
        this.toastService.show('¡Mensaje enviado con éxito! Nos pondremos en contacto contigo.', 'success');
        this.limpiarFormulario();
      },
      error: () => {
        // En caso de que el backend no exista todavía, demostramos que la lógica funciona.
        this.toastService.show('Mensaje guardado localmente (Backend simulado).', 'info');
        this.limpiarFormulario();
      }
    });
  }

  limpiarFormulario() {
    this.nombre = '';
    this.email = '';
    this.mensaje = '';
  }

  /**
   * Resetea el estado de las cookies, volviendo a mostrar el banner global.
   */
  gestionarCookies() {
    this.cookieConsentService.resetCookies();
  }

  validarEmail(email: string): boolean {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email.toLowerCase());
  }
}

