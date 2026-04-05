import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ContactService {
  private readonly http = inject(HttpClient);
  // Endpoint orientativo para la API
  private readonly apiUrl = 'https://api.habitame.xyz/contact';

  enviarMensaje(nombre: string, email: string, mensaje: string): Observable<any> {
    return this.http.post(this.apiUrl, { nombre, email, mensaje });
  }
}
