# HabitaMe

**HabitaMe** es una plataforma web diseñada para facilitar la búsqueda de habitaciones en alquiler de forma segura, rápida y confiable. Permite a los usuarios encontrar habitaciones verificadas, contactarse con los propietarios y gestionar reservas de manera online.

---

## 📝 Descripción del Proyecto

HabitaMe ofrece una experiencia clara y moderna para inquilinos y propietarios:

- Visualiza habitaciones disponibles con fotos, ubicación, precio y características.
- Filtra propiedades por ubicación, precio y otras características.
- Gestiona reservas y contactos de forma sencilla.
- Accede a información confiable y actualizada de cada propiedad.

El proyecto está desarrollado con Angular, utilizando componentes para cada sección y páginas independientes como inicio, propiedades y contacto.

---

## 🚀 Tecnologías

- **Frontend:** Angular 20+, TypeScript, HTML, SCSS.
- **Gestión de rutas:** Angular Router.
- **Binding y Formularios:** Two-way binding con `[(ngModel)]` y formularios reactivos.
- **Estilos:** CSS modularizado por componentes.
- **Gestión de estados locales:** Variables en componentes.
- **Icons:** Material Icons y Font Awesome.

---

## 📂 Estructura del Proyecto
```
habitame/
│
├─ src/
│ ├─ app/
│ │ ├─ components/
│ │ │ ├─ hero/
│ │ │ ├─ about/
│ │ │ ├─ como-funciona/
│ │ │ ├─ ventajas/
│ │ │ ├─ contacto/
│ │ │ ├─ properties/
│ │ │ └─ auth/
│ │ ├─ pages/
│ │ │ ├─ home/
│ │ │ ├─ properties/
│ │ │ └─ contacto/
│ │ ├─ app.component.ts
│ │ ├─ app.component.html
│ │ └─ app.module.ts
│ └─ assets/
│ ├─ images/
│ └─ styles/
└─ README.md
```

---

## ⚡ Instalación y Ejecución

1. **Clonar el repositorio**

```bash
git clone https://github.com/danielamoresdev/habitameweb.git
cd habitame

    Instalar dependencias

npm install

    Ejecutar la aplicación

ng serve

La aplicación estará disponible en http://localhost:4200
```

.
🖥️ Uso del Proyecto

    Página principal: Muestra secciones como Hero, Qué es HabitaMe, Cómo funciona, Ventajas y Contacto.

    Propiedades: Página con listado de habitaciones en alquiler, filtrado y botón de ver detalles.

    Detalle de propiedad: Muestra información detallada de cada habitación con imágenes y datos.

    Autenticación: Login y registro de usuarios con formularios dinámicos.

    Contacto: Formulario para enviar mensajes al equipo de soporte.

📌 Autor

HabitaMe – Plataforma de alquiler de habitaciones confiable.
