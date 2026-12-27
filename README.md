# Edgar Tello Portfolio — Desarrollador Full Stack & Estudiante de Ingeniería Informática

Portfolio moderno y profesional personalizado con la información de **Edgar Mauricio Tello Meléndez**, incluyendo sus proyectos académicos, experiencia profesional en IA, certificaciones, habilidades técnicas y CV descargable.

## Estructura

```
portfolio/
├── index.html                  # HTML personalizado con SEO, Open Graph y JSON-LD
├── css/
│   └── style.css               # Diseño moderno + variables para tema claro/oscuro
├── js/
│   └── main.js                 # Terminal integrada, toggle tema, i18n ES/EN, typewriter, formulario AJAX
├── assets/
│   ├── cv/
│   │   └── CV_ETM_v2-2026-ES.pdf   # Hoja de vida (descargable desde el portfolio)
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
- **SEO optimizado:** Metaetiquetas, Open Graph, Twitter Cards, canonical, JSON-LD (Schema.org Person con datos personales).
- **Responsive:** Menú móvil, grids adaptativos, terminal usable en móvil.
- **Formulario de contacto:** Envío de mensajes vía Formspree sin necesidad de backend propio.

## Cómo usar el frontend

1. Abre `index.html` en tu navegador, o sírvelo con un servidor local:
   ```bash
   cd portfolio
   python3 -m http.server 8000
   ```
   Luego visita `http://localhost:8000`.

2. Para publicar el frontend, sube los archivos a GitHub Pages, Netlify, Vercel, etc.

## Formulario de contacto

El formulario envía los mensajes directamente a [Formspree](https://formspree.io) mediante AJAX. No requiere servidor backend ni configuración de SMTP.

Los mensajes llegan al correo configurado en tu cuenta de Formspree.

## Personalización adicional

- **Datos personales:** Edita `index.html` (nombre, email, tel, redes, proyectos).
- **Colores:** Modifica las variables CSS en `:root` dentro de `css/style.css`.
- **Comandos de terminal:** Amplía el objeto `COMMANDS_ES` / `COMMANDS_EN` en `js/main.js`.
- **Formspree:** Cambia el endpoint `https://formspree.io/f/xwlbabop` en `js/main.js` por el tuyo propio.

## Créditos

Tipografías: Inter, VT323, Share Tech Mono (Google Fonts).