# Edgar Tello Portfolio — Desarrollador Full Stack & Estudiante de Ingeniería Informática

Portfolio moderno y profesional personalizado con la información real de **Edgar Mauricio Tello Meléndez**, incluyendo sus proyectos académicos, experiencia profesional en IA, certificaciones, habilidades técnicas y CV descargable.

## Estructura

```
portfolio-clasico/
├── index.html                  # HTML personalizado con datos reales, SEO, Open Graph y JSON-LD
├── css/
│   └── style.css               # Diseño moderno + variables para tema claro/oscuro
├── js/
│   └── main.js                 # Terminal integrada, toggle tema, i18n ES/EN, typewriter, fetch al backend
├── assets/
│   ├── cv/
│   │   └── CV_ETM_v2-2026-ES.pdf   # Hoja de vida real (descargable desde el portfolio)
│   └── og-image.jpg            # Imagen para redes sociales (opcional)
└── README.md
```

## Información personalizada incluida

- **Nombre:** Edgar Mauricio Tello Meléndez
- **Título:** Desarrollador Full Stack · Estudiante de Ingeniería Informática
- **Ubicación:** Buenos Aires, Argentina
- **Email:** edmateme@gmail.com
- **Teléfono:** +54 11 6884 3038
- **GitHub:** github.com/edgartellom
- **LinkedIn:** linkedin.com/in/edgar-tello
- **Web:** edgartellom.github.io/portfolio

### Formación
- Desarrollo de Aplicaciones Multiplataforma (DAM) — DigitechFP, España, Online (2025 – Presente)
- Ingeniería en Informática — Universidad de Buenos Aires (2021 – Presente)
- Desarrollo Web Full Stack — SoyHenry Bootcamp (2022 – 2023)
- Ingeniería de Sistemas — UPC Perú (2020 – 2021)

### Proyectos destacados
1. **Pokémon App** — React, Redux, Node.js, Express, PostgreSQL — pokemon-ip.vercel.app
2. **Balatro** — Java, JavaFX, POO, SOLID — github.com/edgartellom/algo3_Balatro
3. **Mitsumichi App** — React, Node.js, AWS, Cloudinary, SendGrid — mitsumichi.vercel.app

### Experiencia profesional
- **Experto en Código para Entrenar IA** — Outlier, Scale AI, USA (Dic 2023 – Presente)

### Certificaciones
- Python Essentials 1 — Cisco Networking Academy (2025)
- EFSET B2 English — Upper Intermediate

### Idiomas
- Español: Nativo
- Inglés: Profesional (B2)
- Japonés: Básico

## Características

- **Hero section con efecto wow:** Typewriter que alterna entre "Desarrollo de Aplicaciones Multiplataforma" e "Ingeniería Informática" (y sus traducciones al inglés).
- **Terminal interactiva integrada:** Todo dentro del recuadro de la ventana de terminal. Comandos: `help`, `about`, `skills`, `projects`, `experience`, `certifications`, `contact`, `whoami`, `date`, `clear`, `echo`, `navigate [sección]`.
- **Toggle tema claro/oscuro:** Con memoria en `localStorage`.
- **Multiidioma ES/EN:** Todo el portfolio se traduce, incluyendo ambas terminales y el código del artwork "curiosidad + práctica" / "curiosity + practice".
- **CV descargable:** PDF en `assets/cv/CV_ETM_v2-2026-ES.pdf`, accesible desde el botón "Descargar CV" en la navbar y en la sección Sobre mí.
- **SEO optimizado:** Metaetiquetas, Open Graph, Twitter Cards, canonical, JSON-LD (Schema.org Person con datos reales).
- **Responsive:** Menú móvil, grids adaptativos, terminal usable en móvil.

## Cómo usar el frontend

1. Abre `index.html` en tu navegador, o sírvelo con un servidor local:
   ```bash
   cd portfolio-clasico
   python3 -m http.server 8000
   ```
   Luego visita `http://localhost:8000`.

2. Para publicar el frontend, sube los archivos (excepto `backend/`) a GitHub Pages, Netlify, Vercel, etc.

## Cómo usar el backend (formulario de contacto real)

El formulario envía una petición a `POST /api/contact`. Necesitas desplegar el backend para que funcione.

1. Entra en la carpeta del backend:
   ```bash
   cd portfolio-clasico/backend
   ```

2. Instala dependencias:
   ```bash
   npm install
   ```

3. Copia el archivo de variables de entorno y edítalo:
   ```bash
   cp .env.example .env
   # edita .env con tus datos SMTP y correo de destino
   ```

4. Inicia el servidor:
   ```bash
   npm start
   ```
   El backend escuchará en `http://localhost:3000`.

5. Si el frontend y el backend están en dominios diferentes, cambia `API_BASE` en `js/main.js`.

### Variables de entorno (`.env`)

| Variable | Descripción | Obligatorio |
|----------|-------------|-------------|
| `PORT` | Puerto del servidor | No (default 3000) |
| `SMTP_HOST` | Servidor SMTP para emails | No* |
| `SMTP_PORT` | Puerto SMTP | No* |
| `SMTP_SECURE` | `true` si usa SSL/TLS | No* |
| `SMTP_USER` | Usuario SMTP | No* |
| `SMTP_PASS` | Contraseña SMTP / App Password | No* |
| `CONTACT_EMAIL` | Correo donde llegan los mensajes | No* |

\* Si no se configuran SMTP, el endpoint responde con éxito pero **no envía correo real** (útil para pruebas).

## Personalización adicional

- **Datos personales:** Edita `index.html` (nombre, email, tel, redes, proyectos).
- **Colores:** Modifica las variables CSS en `:root` dentro de `css/style.css`.
- **Comandos de terminal:** Amplía el objeto `COMMANDS_ES` / `COMMANDS_EN` en `js/main.js`.
- **Endpoint API:** Cambia `API_BASE` en `js/main.js` si el backend está en otro dominio.

## Créditos

Tipografías: Inter, VT323, Share Tech Mono (Google Fonts).