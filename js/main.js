/* ==========================================================================
   DEVRETRO PORTFOLIO - JavaScript Moderno
   Personalizado para Edgar Mauricio Tello Meléndez
   Terminal integrada, navegación, formulario con backend real,
   toggle tema claro/oscuro, multiidioma ES/EN, typewriter rápido
   ========================================================================== */

(function () {
  'use strict';

  // ===================== CONFIGURACIÓN =====================
  const TYPEWRITER_SPEED = 45;       // ms por carácter al escribir (más rápido)
  const TYPEWRITER_DELETE_SPEED = 30; // ms por carácter al borrar (más rápido)
  const TYPEWRITER_PAUSE = 1500;     // ms de pausa entre mensajes
  // Detecta automáticamente si estamos en local o en producción
  const isLocalhost = location.hostname === 'localhost' || location.hostname === '127.0.0.1' || location.hostname === '0.0.0.0';
  const API_BASE = isLocalhost ? 'http://localhost:3000' : 'https://edgar-tello-backend.fly.dev';

  // ===================== TRADUCCIONES =====================
  const TRANSLATIONS = {
    es: {
      // Nav
      'nav.logo': 'Edgar<span class="logo-accent">Tello</span>',
      'nav.inicio': 'Inicio',
      'nav.sobre': 'Sobre mí',
      'nav.habilidades': 'Habilidades',
      'nav.proyectos': 'Proyectos',
      'nav.experiencia': 'Experiencia',
      'nav.certificaciones': 'Certificaciones',
      'nav.terminal': 'Terminal',
      'nav.contacto': 'Contacto',
      'nav.descargarCV': 'Descargar CV',

      // Hero
      'hero.kicker1': 'Desarrollador Full Stack',
      'hero.kicker2': 'Estudiante de Ingeniería Informática',
      'hero.fixed': 'Estudiante de ',
      'hero.type1': 'Desarrollo de Aplicaciones Multiplataforma',
      'hero.type2': 'Ingeniería Informática',
      'hero.subtitle': 'Desarrollador Full Stack con experiencia en entrenamiento y evaluación de modelos de Inteligencia Artificial. Especializado en aplicaciones web eficientes, frontend y backend.',
      'hero.stat1': '3+',
      'hero.stat1label': 'Años de formación',
      'hero.stat2': 'Full Stack',
      'hero.stat2label': 'Desarrollador',
      'hero.stat3': 'IA + Web',
      'hero.stat3label': 'Especialización',

      // About
      'about.title': 'Sobre mí',
      'about.subtitle': 'Mi camino en la informática',
      'about.intro': 'Hola, soy <strong class="name-highlight">Edgar Mauricio Tello Meléndez</strong>. Desarrollador Full Stack y estudiante de <strong>Ingeniería Informática</strong> en la Universidad de Buenos Aires y del <strong>Ciclo Formativo de DAM</strong> online en DigitechFP.',
      'about.p1': 'Me especializo en el desarrollo de aplicaciones web, creando soluciones eficientes tanto en frontend como backend. Tengo experiencia en entrenamiento y evaluación de modelos de Inteligencia Artificial, trabajando en la detección de errores y elaboración de respuestas ideales para problemas de programación.',
      'about.p2': 'Me motiva aprender nuevas tecnologías y aplicarlas en proyectos con impacto real. Soy apasionado por la programación clásica y el código limpio, y busco crecer profesionalmente en entornos de desarrollo web e inteligencia artificial.',
      'about.stat1': '2',
      'about.stat1label': 'Formaciones activas',
      'about.stat2': '1',
      'about.stat2label': 'Experiencia profesional',
      'about.stat3': '100%',
      'about.stat3label': 'Comprometido con el código',
      'about.code': '"curiosidad + práctica"',
      'about.downloadCV': 'Descargar mi CV',
      'about.contact': 'Escríbeme por email',

      // Skills
      'skills.title': 'Habilidades técnicas',
      'skills.subtitle': 'Tecnologías que domino y uso día a día',
      'skills.cat1': 'Backend y Sistemas',
      'skills.cat2': 'Frontend y Web',
      'skills.cat3': 'Bases de datos, DevOps y Herramientas',

      // Projects
      'projects.title': 'Proyectos destacados',
      'projects.subtitle': 'Trabajos académicos y personales',
      'projects.ver': 'Ver mis proyectos',
      'projects.cat1': 'Aplicación web',
      'projects.cat2': 'Juego de cartas',
      'projects.cat3': 'E-commerce',
      'projects.p1': 'Aplicación inspirada en Pokémon con búsqueda, filtros y gestión de datos mediante API REST. Interfaz responsiva y consumiendo datos externos en tiempo real.',
      'projects.p2': 'Implementación del juego Balatro aplicando POO, principios SOLID y patrones de diseño. Desarrollado con Java y JavaFX para la asignatura de Algoritmos III.',
      'projects.p3': 'E-commerce de motocicletas con autenticación, gestión de imágenes y envío automático de correos. Arquitectura completa con frontend y backend desplegados.',

      // Experience
      'experience.title': 'Experiencia profesional',
      'experience.subtitle': 'Mi trayectoria en el desarrollo de software e IA',
      'experience.date1': 'Dic 2023 – Presente',
      'experience.company1': 'Outlier, Scale AI · USA',
      'experience.role1': 'Experto en Código para Entrenar IA',
      'experience.exp1-1': 'Diseñar y resolver problemas de programación para el entrenamiento de modelos de IA.',
      'experience.exp1-2': 'Evaluar y clasificar códigos generados por modelos de IA.',
      'experience.exp1-3': 'Detectar errores en modelos de IA y elaborar la respuesta ideal para problemas de programación.',
      'experience.exp1-proyectos': 'Proyectos:',
      'experience.exp1-logros': 'Logros:',
      'experience.exp1-proy1': 'IA agéntica para automatización de tareas mediante herramientas y servicios en Internet.',
      'experience.exp1-proy2': 'IA agéntica para análisis y resolución automatizada de issues en GitHub.',
      'experience.exp1-proy3': 'IA generativa para asistencia en la resolución de problemas de programación.',
      'experience.exp1-proy4': 'IA generativa para el diseño y desarrollo de páginas web de alto impacto.',
      'experience.exp1-logro1': 'Alcancé altos estándares de calidad en tareas de evaluación de código.',
      'experience.exp1-logro2': 'Contribuí a la mejora de la precisión de modelos mediante la creación de respuestas de referencia.',
      'experience.exp1-logro3': 'Seleccionado como revisor para proyectos especializados de IA agéntica y generativa.',

      // Certifications
      'certifications.title': 'Certificaciones',
      'certifications.subtitle': 'Formación complementaria',
      'cert1.title': 'Python Essentials 1',
      'cert1.issuer': 'Cisco Networking Academy',
      'cert1.date': '2025',
      'cert2.title': 'EFSET B2 English',
      'cert2.issuer': 'EFSET',
      'cert2.date': 'Upper Intermediate',

      // Terminal
      'terminal.title': 'Terminal interactiva',
      'terminal.subtitle': 'Navega por mi portfolio desde la línea de comandos',
      'terminal.hint': 'Prueba escribir: <code>help</code>, <code>about</code>, <code>projects</code>, <code>contact</code> o <code>navigate skills</code>',
      'terminal.probar': 'Probar terminal',

      // Contact
      'contact.title': 'Contacto',
      'contact.subtitle': '¿Hablamos de código, IA o proyectos?',
      'contact.intro': 'Estoy abierto a colaborar en proyectos de desarrollo web e inteligencia artificial, aprender de otros desarrolladores o simplemente charlar sobre tecnología.',
      'contact.label1': 'Email',
      'contact.label2': 'Teléfono',
      'contact.label3': 'Ubicación',
      'contact.label4': 'GitHub',
      'contact.label5': 'LinkedIn',
      'contact.label6': 'Portfolio web',
      'contact.form.name': 'Nombre',
      'contact.form.email': 'Email',
      'contact.form.subject': 'Asunto',
      'contact.form.message': 'Mensaje',
      'contact.btn': 'Enviar mensaje',
      'contact.success': 'Mensaje enviado con éxito. Pronto recibirás respuesta.',
      'contact.error': 'Error de conexión con el servidor. Inténtalo de nuevo más tarde.',
      'contact.backendError': 'Backend no configurado. Configura el servidor Node.js en /backend para usar el formulario real.',
      'contact.emptyMessage': 'Por favor, escribe un mensaje antes de enviar.',

      // Footer
      'footer.text': 'Desarrollador Full Stack — Estudiante de Ingeniería Informática y DAM',
      'footer.copy': 'Hecho con curiosidad y código.',

      // Terminal preview (hero)
      'termPrev.whoami': 'whoami',
      'termPrev.name': 'Edgar Mauricio Tello',
      'termPrev.cat': 'cat portfolio.md',
      'termPrev.passion': 'Desarrollador Full Stack apasionado por la IA y el código...',

      // Terminal status
      'term.status': '● listo',

      // Terminal responses (ES)
      'cmd.help': `> Comandos disponibles:
  help         - Mostrar esta ayuda
  about        - Sobre mí
  skills       - Habilidades técnicas
  projects     - Ver proyectos destacados
  experience   - Experiencia profesional
  certifications - Ver certificaciones
  contact      - Información de contacto
  whoami       - Información del sistema
  date         - Fecha y hora actual
  clear / cls  - Limpiar pantalla
  navigate [sección] - Navegar (about, skills, projects, experience, certifications, contact)
  echo [texto] - Repetir texto`,
      'cmd.about': `> Soy Edgar Mauricio Tello Meléndez, Desarrollador Full Stack y estudiante de Ingeniería Informática y DAM online.
Experto en entrenamiento y evaluación de modelos de IA en Outlier / Scale AI.
Especializado en Java, JavaFX, Python, JavaScript, React, Node.js y aplicaciones web.`,
      'cmd.skills': `> Habilidades técnicas:
  Java (90%) | JavaFX (85%) | Python (85%) | Node.js (80%) | Express (80%)
  JavaScript (85%) | React (85%) | HTML5/CSS3 (90%)
  MySQL / MariaDB / PostgreSQL (80%) | GitHub / GitLab (85%)
  Docker (70%) | API REST (80%)
  Scrum / Kanban (75%)`,
      'cmd.projects': `> Proyectos destacados:
  1. Pokémon App (React, Redux, Node.js, Express, PostgreSQL) - pokemon-ip.vercel.app
  2. Balatro (Java, JavaFX, POO, SOLID) - github.com/edgartellom/algo3_Balatro
  3. Mitsumichi App (React, Node.js, AWS, Cloudinary, SendGrid) - mitsumichi.vercel.app`,
      'cmd.experience': `> Experiencia profesional:
  Experto en Código para Entrenar IA
  Outlier, Scale AI · USA · Dic 2023 – Presente
  - Entrenamiento y evaluación de modelos de IA
  - Detección de errores en código generado por IA
  - IA agéntica para automatización y análisis de issues en GitHub`,
      'cmd.certifications': `> Certificaciones:
  Python Essentials 1 - Cisco Networking Academy (2025)
  EFSET B2 English - Upper Intermediate`,
      'cmd.contact': `> Contacto:
  Email: edmateme@gmail.com
  Tel: +54 11 6884 3038
  GitHub: github.com/edgartellom
  LinkedIn: linkedin.com/in/edgar-tello
  Web: edgartellom.github.io/portfolio`,
      'cmd.whoami': `> whoami
uid=1000(edtello) gid=1000(edtello) grupos=1000(edtello)
Shell: /bin/zsh
Estado: Desarrollador Full Stack + Estudiante Ing. Informática
Ubicación: Buenos Aires, Argentina`,
      'cmd.date': null,
      'cmd.clear': null,
      'cmd.cls': null,
      'cmd.echo': null,
      'cmd.navigate': null,
    },
    en: {
      // Nav
      'nav.logo': 'Edgar<span class="logo-accent">Tello</span>',
      'nav.inicio': 'Home',
      'nav.sobre': 'About',
      'nav.habilidades': 'Skills',
      'nav.proyectos': 'Projects',
      'nav.experiencia': 'Experience',
      'nav.certificaciones': 'Certifications',
      'nav.terminal': 'Terminal',
      'nav.contacto': 'Contact',
      'nav.descargarCV': 'Download CV',

      // Hero
      'hero.kicker1': 'Full Stack Developer',
      'hero.kicker2': 'Computer Engineering Student',
      'hero.fixed': 'Student of ',
      'hero.type1': 'Multiplatform Application Development',
      'hero.type2': 'Computer Engineering',
      'hero.subtitle': 'Full Stack Developer with experience in training and evaluating Artificial Intelligence models. Specialized in efficient web applications, frontend and backend.',
      'hero.stat1': '3+',
      'hero.stat1label': 'Years of training',
      'hero.stat2': 'Full Stack',
      'hero.stat2label': 'Developer',
      'hero.stat3': 'IA + Web',
      'hero.stat3label': 'Specialization',

      // About
      'about.title': 'About me',
      'about.subtitle': 'My path in computing',
      'about.intro': 'Hi, I\'m <strong class="name-highlight">Edgar Mauricio Tello Meléndez</strong>. Full Stack Developer and Computer Engineering student at the University of Buenos Aires and DAM Vocational Training online at DigitechFP.',
      'about.p1': 'I specialize in web application development, creating efficient solutions both in frontend and backend. I have experience in training and evaluating Artificial Intelligence models, working on error detection and crafting ideal responses for programming problems.',
      'about.p2': 'I\'m motivated to learn new technologies and apply them in projects with real impact. I\'m passionate about classic programming and clean code, and I seek to grow professionally in web development and artificial intelligence environments.',
      'about.stat1': '2',
      'about.stat1label': 'Active studies',
      'about.stat2': '1',
      'about.stat2label': 'Professional experience',
      'about.stat3': '100%',
      'about.stat3label': 'Committed to code',
      'about.code': '"curiosity + practice"',
      'about.downloadCV': 'Download my CV',
      'about.contact': 'Email me',

      // Skills
      'skills.title': 'Technical skills',
      'skills.subtitle': 'Technologies I master and use daily',
      'skills.cat1': 'Backend and Systems',
      'skills.cat2': 'Frontend and Web',
      'skills.cat3': 'Databases, DevOps and Tools',

      // Projects
      'projects.title': 'Highlighted Projects',
      'projects.subtitle': 'Academic and personal works',
      'projects.ver': 'View my projects',
      'projects.cat1': 'Web application',
      'projects.cat2': 'Card game',
      'projects.cat3': 'E-commerce',
      'projects.p1': 'Pokémon-inspired application with search, filters, and data management via REST API. Responsive interface consuming external data in real time.',
      'projects.p2': 'Implementation of the Balatro card game applying OOP, SOLID principles, and design patterns. Developed with Java and JavaFX for the Algorithms III course.',
      'projects.p3': 'Motorcycle e-commerce with authentication, image management, and automatic email sending. Complete architecture with frontend and backend deployed.',

      // Experience
      'experience.title': 'Professional Experience',
      'experience.subtitle': 'My trajectory in software development and AI',
      'experience.date1': 'Dec 2023 – Present',
      'experience.company1': 'Outlier, Scale AI · USA',
      'experience.role1': 'Code Expert for AI Training',
      'experience.exp1-1': 'Design and solve programming problems for AI model training.',
      'experience.exp1-2': 'Evaluate and classify codes generated by AI models.',
      'experience.exp1-3': 'Detect errors in AI models and craft ideal responses for programming problems.',
      'experience.exp1-proyectos': 'Projects:',
      'experience.exp1-logros': 'Achievements:',
      'experience.exp1-proy1': 'Agentic AI for task automation using tools and internet services.',
      'experience.exp1-proy2': 'Agentic AI for analysis and automated resolution of GitHub issues.',
      'experience.exp1-proy3': 'Generative AI for assistance in solving programming problems.',
      'experience.exp1-proy4': 'Generative AI for the design and development of high-impact web pages.',
      'experience.exp1-logro1': 'Achieved high quality standards in code evaluation tasks.',
      'experience.exp1-logro2': 'Contributed to improving model accuracy by creating reference responses.',
      'experience.exp1-logro3': 'Selected as reviewer for specialized agentic and generative AI projects.',

      // Certifications
      'certifications.title': 'Certifications',
      'certifications.subtitle': 'Complementary training',
      'cert1.title': 'Python Essentials 1',
      'cert1.issuer': 'Cisco Networking Academy',
      'cert1.date': '2025',
      'cert2.title': 'EFSET B2 English',
      'cert2.issuer': 'EFSET',
      'cert2.date': 'Upper Intermediate',

      // Terminal
      'terminal.title': 'Interactive Terminal',
      'terminal.subtitle': 'Navigate my portfolio from the command line',
      'terminal.hint': 'Try typing: <code>help</code>, <code>about</code>, <code>projects</code>, <code>contact</code> or <code>navigate skills</code>',
      'terminal.probar': 'Try terminal',

      // Contact
      'contact.title': 'Contact',
      'contact.subtitle': 'Shall we talk about code, AI or projects?',
      'contact.intro': 'I\'m open to collaborating on web development and artificial intelligence projects, learning from other developers, or just chatting about technology.',
      'contact.label1': 'Email',
      'contact.label2': 'Phone',
      'contact.label3': 'Location',
      'contact.label4': 'GitHub',
      'contact.label5': 'LinkedIn',
      'contact.label6': 'Portfolio web',
      'contact.form.name': 'Name',
      'contact.form.email': 'Email',
      'contact.form.subject': 'Subject',
      'contact.form.message': 'Message',
      'contact.btn': 'Send message',
      'contact.success': 'Message sent successfully. You\'ll receive a response soon.',
      'contact.error': 'Connection error with the server. Try again later.',
      'contact.emptyMessage': 'Please write a message before sending.',

      // Footer
      'footer.text': 'Full Stack Developer — Computer Engineering and DAM Student',
      'footer.copy': 'Made with curiosity and code.',

      // Terminal preview (hero)
      'termPrev.whoami': 'whoami',
      'termPrev.name': 'Edgar Mauricio Tello',
      'termPrev.cat': 'cat portfolio.md',
      'termPrev.passion': 'Full Stack Developer passionate about AI and code...',

      // Terminal status
      'term.status': '● ready',

      // Terminal responses (EN)
      'cmd.help': `> Commands available:
  help         - Show this help
  about        - About me
  skills       - Technical skills
  projects     - View highlighted projects
  experience   - Professional experience
  certifications - View certifications
  contact      - Contact information
  whoami       - System information
  date         - Current date and time
  clear / cls  - Clear screen
  navigate [section] - Navigate (about, skills, projects, experience, certifications, contact)
  echo [text]  - Repeat text`,
      'cmd.about': `> I'm Edgar Mauricio Tello Meléndez, Full Stack Developer and Computer Engineering and DAM online student.
AI model training and evaluation expert at Outlier / Scale AI.
Specialized in Java, JavaFX, Python, JavaScript, React, Node.js and web applications.`,
      'cmd.skills': `> Technical skills:
  Java (90%) | JavaFX (85%) | Python (85%) | Node.js (80%) | Express (80%)
  JavaScript (85%) | React (85%) | HTML5/CSS3 (90%)
  MySQL / MariaDB / PostgreSQL (80%) | GitHub / GitLab (85%)
  Docker (70%) | API REST (80%)
  Scrum / Kanban (75%)`,
      'cmd.projects': `> Highlighted projects:
  1. Pokémon App (React, Redux, Node.js, Express, PostgreSQL) - pokemon-ip.vercel.app
  2. Balatro (Java, JavaFX, OOP, SOLID) - github.com/edgartellom/algo3_Balatro
  3. Mitsumichi App (React, Node.js, AWS, Cloudinary, SendGrid) - mitsumichi.vercel.app`,
      'cmd.experience': `> Professional experience:
  Code Expert for AI Training
  Outlier, Scale AI · USA · Dec 2023 – Present
  - AI model training and evaluation
  - Error detection in AI-generated code
  - Agentic AI for automation and GitHub issue analysis`,
      'cmd.certifications': `> Certifications:
  Python Essentials 1 - Cisco Networking Academy (2025)
  EFSET B2 English - Upper Intermediate`,
      'cmd.contact': `> Contact:
  Email: edmateme@gmail.com
  Tel: +54 11 6884 3038
  GitHub: github.com/edgartellom
  LinkedIn: linkedin.com/in/edgar-tello
  Web: edgartellom.github.io/portfolio`,
      'cmd.whoami': `> whoami
uid=1000(edtello) gid=1000(edtello) groups=1000(edtello)
Shell: /bin/zsh
Status: Full Stack Developer + Computer Engineering Student
Location: Buenos Aires, Argentina`,
      'cmd.date': null,
      'cmd.clear': null,
      'cmd.cls': null,
      'cmd.echo': null,
      'cmd.navigate': null,
    },
  };

  // ===================== ESTADO =====================
  let currentLang = localStorage.getItem('devretro-lang') || 'es';
  let isDark = localStorage.getItem('devretro-theme') !== 'light';

  // ===================== ELEMENTOS DOM =====================
  const typewriterEl = document.getElementById('typewriter');
  const pageTitle = document.getElementById('page-title');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const navbar = document.getElementById('navbar');
  const themeToggle = document.getElementById('theme-toggle');
  const langToggle = document.getElementById('lang-toggle');
  const themeIcon = document.querySelector('.theme-icon');
  const langIcon = document.querySelector('.lang-icon');
  const terminalInput = document.getElementById('terminal-input');
  const terminalBody = document.getElementById('terminal-body');
  const terminalStatus = document.getElementById('terminal-status');
  const contactForm = document.getElementById('contact-form');
  const formMessage = document.getElementById('form-message');

  // ===================== UTILIDADES =====================
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      navMenu.classList.remove('active');
      navToggle.classList.remove('active');
    }
  };

  // Toggle menú hamburguesa móvil
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
  });

  // Cerrar menú al hacer click en un enlace
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      navToggle.classList.remove('active');
    });
  });

  const setActiveNavLink = (id) => {
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
    });
  };

  const terminalScrollBottom = () => {
    terminalBody.scrollTop = terminalBody.scrollHeight;
  };

  // ===================== TEMA CLARO/OSCURO =====================
  function applyTheme() {
    if (isDark) {
      document.body.classList.remove('light-theme');
      themeIcon.textContent = '🌙';
      document.documentElement.style.colorScheme = 'dark';
    } else {
      document.body.classList.add('light-theme');
      themeIcon.textContent = '☀️';
      document.documentElement.style.colorScheme = 'light';
    }
    localStorage.setItem('devretro-theme', isDark ? 'dark' : 'light');
  }

  themeToggle.addEventListener('click', () => {
    isDark = !isDark;
    applyTheme();
  });

  // Inicializar tema guardado
  applyTheme();

  // ===================== MULTIIDIOMa =====================
  function t(key) {
    return TRANSLATIONS[currentLang][key] || key;
  }

  function applyLanguage() {
    // Actualizar atributo lang del HTML
    document.documentElement.lang = currentLang;

    // Actualizar todos los elementos con data-i18n
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const html = t(key);
      if (html !== null && html !== undefined) {
        el.innerHTML = html;
      }
    });

    // Actualizar icono de idioma con banderas
    langIcon.textContent = currentLang === 'es' ? '🇪🇸' : '🇬🇧';
    localStorage.setItem('devretro-lang', currentLang);

    // Actualizar título
    if (currentLang === 'es') {
      pageTitle.textContent = 'Edgar Mauricio Tello | Desarrollador Full Stack & Estudiante de Ingeniería Informática';
    } else {
      pageTitle.textContent = 'Edgar Mauricio Tello | Full Stack Developer & Computer Engineering Student';
    }

    // Reimprimir bienvenida de la terminal en el nuevo idioma
    printWelcome();
  }

  langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'es' ? 'en' : 'es';
    applyLanguage();
  });

  // Inicializar idioma guardado
  applyLanguage();

  // ===================== NAVEGACIÓN MÓVIL =====================
  navToggle.addEventListener('click', () => {
    const isActive = navMenu.classList.toggle('active');
    navToggle.classList.toggle('active', isActive);
    navToggle.setAttribute('aria-expanded', isActive);
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      navToggle.classList.remove('active');
    });
  });

  // ===================== SCROLL Y ACTIVE LINK =====================
  const observerOptions = {
    root: null,
    rootMargin: '-10% 0px -70% 0px',
    threshold: 0,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        setActiveNavLink(id);
      }
    });
  }, observerOptions);

  document.querySelectorAll('section[id]').forEach((section) => {
    observer.observe(section);
  });

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.4)';
    } else {
      navbar.style.boxShadow = 'none';
    }
  });

  // ===================== TYPEWRITER EFECTO WOW =====================
  async function typeText(text, speed) {
    for (let i = 0; i <= text.length; i++) {
      typewriterEl.textContent = text.slice(0, i);
      await sleep(speed);
    }
  }

  async function deleteText(text, speed) {
    for (let i = text.length; i >= 0; i--) {
      typewriterEl.textContent = text.slice(0, i);
      await sleep(speed);
    }
  }

  async function initTypewriter() {
    let msgIndex = 0;
    while (true) {
      const messages = [t('hero.type1'), t('hero.type2')];
      const current = messages[msgIndex];
      await typeText(current, TYPEWRITER_SPEED);
      await sleep(TYPEWRITER_PAUSE);
      await deleteText(current, TYPEWRITER_DELETE_SPEED);
      await sleep(400);
      msgIndex = (msgIndex + 1) % messages.length;
    }
  }

  // ===================== TERMINAL INTEGRADA MODERNA =====================
  const COMMANDS_ES = {
    help: () => `
<span class="prompt">></span> Comandos disponibles:
  <span class="accent">help</span>         - Mostrar esta ayuda
  <span class="accent">about</span>        - Sobre mí
  <span class="accent">skills</span>       - Habilidades técnicas
  <span class="accent">projects</span>     - Ver proyectos destacados
  <span class="accent">experience</span>   - Experiencia profesional
  <span class="accent">certifications</span> - Ver certificaciones
  <span class="accent">contact</span>      - Información de contacto
  <span class="accent">whoami</span>       - Información del sistema
  <span class="accent">date</span>         - Fecha y hora actual
  <span class="accent">clear</span> / <span class="accent">cls</span> - Limpiar pantalla
  <span class="accent">navigate [sección]</span> - Navegar (about, skills, projects, experience, certifications, contact)
  <span class="accent">echo [texto]</span> - Repetir texto
`,
    about: () => `
<span class="prompt">></span> Soy Edgar Mauricio Tello Meléndez, Desarrollador Full Stack y estudiante de Ingeniería Informática y DAM online.
Experto en entrenamiento y evaluación de modelos de IA en Outlier / Scale AI.
Especializado en Java, JavaFX, Python, JavaScript, React, Node.js y aplicaciones web.
`,
    skills: () => `
<span class="prompt">></span> Habilidades técnicas:
  Java (90%) | JavaFX (85%) | Python (85%) | Node.js (80%) | Express (80%)
  JavaScript (85%) | React (85%) | HTML5/CSS3 (90%)
  MySQL / MariaDB / PostgreSQL (80%) | GitHub / GitLab (85%)
  Docker (70%) | API REST (80%)
  Scrum / Kanban (75%)
`,
    projects: () => `
<span class="prompt">></span> Proyectos destacados:
  1. Pokémon App (React, Redux, Node.js, Express, PostgreSQL) - pokemon-ip.vercel.app
  2. Balatro (Java, JavaFX, POO, SOLID) - github.com/edgartellom/algo3_Balatro
  3. Mitsumichi App (React, Node.js, AWS, Cloudinary, SendGrid) - mitsumichi.vercel.app
`,
    experience: () => `
<span class="prompt">></span> Experiencia profesional:
  Experto en Código para Entrenar IA
  Outlier, Scale AI · USA · Dic 2023 – Presente
  - Entrenamiento y evaluación de modelos de IA
  - Detección de errores en código generado por IA
  - IA agéntica para automatización y análisis de issues en GitHub
`,
    certifications: () => `
<span class="prompt">></span> Certificaciones:
  Python Essentials 1 - Cisco Networking Academy (2025)
  EFSET B2 English - Upper Intermediate
`,
    contact: () => `
<span class="prompt">></span> Contacto:
  Email: edmateme@gmail.com
  Tel: +54 11 6884 3038
  GitHub: github.com/edgartellom
  LinkedIn: linkedin.com/in/edgar-tello
  Web: edgartellom.github.io/portfolio
`,
    whoami: () => `
<span class="prompt">></span> whoami
uid=1000(edtello) gid=1000(edtello) grupos=1000(edtello)
Shell: /bin/zsh
Estado: Desarrollador Full Stack + Estudiante Ing. Informática
Ubicación: Buenos Aires, Argentina
`,
    date: () => {
      const now = new Date();
      return `<span class="prompt">></span> ${now.toLocaleString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}`;
    },
    clear: () => {
      terminalBody.innerHTML = '';
      return null;
    },
    cls: () => {
      terminalBody.innerHTML = '';
      return null;
    },
    echo: (args) => {
      if (!args || args.length === 0) return '<span class="prompt">></span> Uso: echo [texto]';
      return `<span class="prompt">></span> ${args.join(' ')}`;
    },
    navigate: (args) => {
      if (!args || args.length === 0) {
        return '<span class="prompt">></span> Uso: navigate [about|skills|projects|experience|certifications|contact]';
      }
      const target = args[0].toLowerCase();
      const valid = ['about', 'skills', 'projects', 'experience', 'certifications', 'contact'];
      if (valid.includes(target)) {
        scrollToSection(target);
        return `<span class="prompt">></span> Navegando a ${target}...`;
      }
      return `<span class="prompt">></span> Sección desconocida: ${target}. Prueba: ${valid.join(', ')}`;
    },
  };

  const COMMANDS_EN = {
    help: () => `
<span class="prompt">></span> Commands available:
  <span class="accent">help</span>         - Show this help
  <span class="accent">about</span>        - About me
  <span class="accent">skills</span>       - Technical skills
  <span class="accent">projects</span>     - View highlighted projects
  <span class="accent">experience</span>   - Professional experience
  <span class="accent">certifications</span> - View certifications
  <span class="accent">contact</span>      - Contact information
  <span class="accent">whoami</span>       - System information
  <span class="accent">date</span>         - Current date and time
  <span class="accent">clear</span> / <span class="accent">cls</span> - Clear screen
  <span class="accent">navigate [section]</span> - Navigate (about, skills, projects, experience, certifications, contact)
  <span class="accent">echo [text]</span> - Repeat text
`,
    about: () => `
<span class="prompt">></span> I'm Edgar Mauricio Tello Meléndez, Full Stack Developer and Computer Engineering and DAM online student.
AI model training and evaluation expert at Outlier / Scale AI.
Specialized in Java, JavaFX, Python, JavaScript, React, Node.js and web applications.
`,
    skills: () => `
<span class="prompt">></span> Technical skills:
  Java (90%) | JavaFX (85%) | Python (85%) | Node.js (80%) | Express (80%)
  JavaScript (85%) | React (85%) | HTML5/CSS3 (90%)
  MySQL / MariaDB / PostgreSQL (80%) | GitHub / GitLab (85%)
  Docker (70%) | API REST (80%)
  Scrum / Kanban (75%)
`,
    projects: () => `
<span class="prompt">></span> Highlighted projects:
  1. Pokémon App (React, Redux, Node.js, Express, PostgreSQL) - pokemon-ip.vercel.app
  2. Balatro (Java, JavaFX, OOP, SOLID) - github.com/edgartellom/algo3_Balatro
  3. Mitsumichi App (React, Node.js, AWS, Cloudinary, SendGrid) - mitsumichi.vercel.app
`,
    experience: () => `
<span class="prompt">></span> Professional experience:
  Code Expert for AI Training
  Outlier, Scale AI · USA · Dec 2023 – Present
  - AI model training and evaluation
  - Error detection in AI-generated code
  - Agentic AI for automation and GitHub issue analysis
`,
    certifications: () => `
<span class="prompt">></span> Certifications:
  Python Essentials 1 - Cisco Networking Academy (2025)
  EFSET B2 English - Upper Intermediate
`,
    contact: () => `
<span class="prompt">></span> Contact:
  Email: edmateme@gmail.com
  Tel: +54 11 6884 3038
  GitHub: github.com/edgartellom
  LinkedIn: linkedin.com/in/edgar-tello
  Web: edgartellom.github.io/portfolio
`,
    whoami: () => `
<span class="prompt">></span> whoami
uid=1000(edtello) gid=1000(edtello) groups=1000(edtello)
Shell: /bin/zsh
Status: Full Stack Developer + Computer Engineering Student
Location: Buenos Aires, Argentina
`,
    date: () => {
      const now = new Date();
      return `<span class="prompt">></span> ${now.toLocaleString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}`;
    },
    clear: () => {
      terminalBody.innerHTML = '';
      return null;
    },
    cls: () => {
      terminalBody.innerHTML = '';
      return null;
    },
    echo: (args) => {
      if (!args || args.length === 0) return '<span class="prompt">></span> Usage: echo [text]';
      return `<span class="prompt">></span> ${args.join(' ')}`;
    },
    navigate: (args) => {
      if (!args || args.length === 0) {
        return '<span class="prompt">></span> Usage: navigate [about|skills|projects|experience|certifications|contact]';
      }
      const target = args[0].toLowerCase();
      const valid = ['about', 'skills', 'projects', 'experience', 'certifications', 'contact'];
      if (valid.includes(target)) {
        scrollToSection(target);
        return `<span class="prompt">></span> Navigating to ${target}...`;
      }
      return `<span class="prompt">></span> Unknown section: ${target}. Try: ${valid.join(', ')}`;
    },
  };

  function getCommands() {
    return currentLang === 'es' ? COMMANDS_ES : COMMANDS_EN;
  }

  function addTerminalLine(html, className = '') {
    const line = document.createElement('div');
    line.className = `terminal-line ${className}`;
    line.innerHTML = html;
    terminalBody.appendChild(line);
    terminalScrollBottom();
    return line;
  }

  function addPromptLine() {
    const line = document.createElement('div');
    line.className = 'terminal-line';
    line.innerHTML = `<span class="prompt">edgar@portfolio:~$</span> <span class="cursor-block">█</span>`;
    terminalBody.appendChild(line);
    terminalScrollBottom();
    return line;
  }

  function printWelcome() {
    terminalBody.innerHTML = '';
    const welcomeES = `
<span class="prompt">></span> <span class="accent">BIENVENIDO AL PORTFOLIO DE EDGAR TELLO v1.0</span>
<span class="prompt">></span> Escribe <span class="accent">help</span> para ver los comandos disponibles.
<span class="prompt">></span> Usa <span class="accent">navigate [sección]</span> para moverte por el portfolio.
`;
    const welcomeEN = `
<span class="prompt">></span> <span class="accent">WELCOME TO EDGAR TELLO PORTFOLIO v1.0</span>
<span class="prompt">></span> Type <span class="accent">help</span> to see available commands.
<span class="prompt">></span> Use <span class="accent">navigate [section]</span> to move around the portfolio.
`;
    if (currentLang === 'en') {
      terminalBody.insertAdjacentHTML('beforeend', welcomeEN);
    } else {
      terminalBody.insertAdjacentHTML('beforeend', welcomeES);
    }
    addPromptLine();
  }

  function handleCommand(input) {
    const trimmed = input.trim();
    if (!trimmed) return;

    // Mostrar comando ingresado
    addTerminalLine(`<span class="prompt">edgar@portfolio:~$</span> <span class="user-input">${trimmed}</span>`);

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);

    const commands = getCommands();

    if (commands[cmd]) {
      const result = commands[cmd](args);
      if (result !== null) {
        addTerminalLine(result);
      }
    } else {
      const unknown = currentLang === 'es'
        ? `<span class="error">comando no reconocido: ${cmd}</span> Escribe <span class="accent">help</span> para ver la lista.`
        : `<span class="error">unknown command: ${cmd}</span> Type <span class="accent">help</span> for the list.`;
      addTerminalLine(unknown);
    }

    addPromptLine();
  }

  terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const value = terminalInput.value;
      terminalInput.value = '';
      handleCommand(value);
    }
  });

  // Mantener el input enfocado al hacer clic en la terminal
  document.getElementById('terminal-window').addEventListener('click', () => {
    terminalInput.focus();
  });

  // Inicializar terminal
  printWelcome();

  // ===================== FORMULARIO DE CONTACTO (FORMSPREE AJAX) =====================
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const messageField = document.getElementById('form-message-text');
    const messageValue = messageField?.value.trim();
    const btn = contactForm.querySelector('.btn-submit');
    const originalText = btn.textContent;

    // Validar que el mensaje no esté vacío (preventDefault salta el required nativo)
    if (!messageValue) {
      formMessage.className = 'form-message error';
      formMessage.textContent = t('contact.emptyMessage') || 'Por favor, escribe un mensaje antes de enviar.';
      formMessage.style.display = 'block';
      btn.textContent = originalText;
      btn.disabled = false;
      setTimeout(() => {
        formMessage.style.display = 'none';
      }, 3000);
      return;
    }

    // Usar el asunto escrito por el usuario como asunto del email
    const userSubject = document.getElementById('form-subject')?.value.trim();
    if (userSubject) {
      formData.set('_subject', userSubject);
    } else {
      formData.set('_subject', 'Nuevo mensaje de contacto - Portfolio Edgar Tello');
    }

    btn.textContent = currentLang === 'es' ? 'Enviando...' : 'Sending...';
    btn.disabled = true;
    formMessage.style.display = 'none';

    try {
      const response = await fetch('https://formspree.io/f/xwlbabop', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        formMessage.className = 'form-message success';
        formMessage.textContent = t('contact.success') || '¡Mensaje enviado correctamente!';
        formMessage.style.display = 'block';
        // Limpiar campos y ocultar mensaje después de 3 segundos
        setTimeout(() => {
          contactForm.reset();
          formMessage.style.display = 'none';
        }, 3000);
      } else {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || t('contact.error'));
      }
    } catch (err) {
      console.error(err);
      formMessage.className = 'form-message error';
      formMessage.textContent = t('contact.backendError') || 'Error al enviar el mensaje. Intenta de nuevo.';
      formMessage.style.display = 'block';
      setTimeout(() => {
        formMessage.style.display = 'none';
      }, 3000);
    } finally {
      btn.textContent = originalText;
      btn.disabled = false;
    }
  });

  // ===================== INICIALIZACIÓN =====================
  document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('year');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }

    terminalInput.focus();
    initTypewriter();

    // Botón Volver Arriba
    const scrollTopBtn = document.getElementById('scroll-top');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    });
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
})();