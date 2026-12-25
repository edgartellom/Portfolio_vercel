require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: [
    'http://localhost:8000',                    // local (Python http.server)
    'http://127.0.0.1:8000',                    // local alternativo
    'https://TU-FRONTEND.vercel.app'            // ← reemplaza con tu URL de Vercel
  ]
}));
app.use(express.json());

// Configurar transporter de email (si hay credenciales SMTP)
let transporter;
if (process.env.SMTP_HOST && process.env.SMTP_USER) {
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

/**
 * Endpoint del formulario de contacto
 * POST /api/contact
 * Body: { name, email, subject, message }
 */
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Validación básica
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Faltan campos requeridos (nombre, email, mensaje)' });
    }

    // Si hay configuración SMTP, enviar correo real
    if (transporter) {
      await transporter.sendMail({
        from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
        to: process.env.CONTACT_EMAIL || process.env.SMTP_USER,
        subject: `Nuevo mensaje de contacto: ${subject || 'Sin asunto'}`,
        text: `
Nombre: ${name}
Email: ${email}
Asunto: ${subject || 'Sin asunto'}

Mensaje:
${message}
        `,
        html: `
          <p><strong>Nombre:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Asunto:</strong> ${subject || 'Sin asunto'}</p>
          <p><strong>Mensaje:</strong><br>${message}</p>
        `,
      });
    }

    res.json({ success: true, message: 'Mensaje enviado correctamente.' });
  } catch (err) {
    console.error('Error en /api/contact:', err);
    res.status(500).json({ error: 'Error interno del servidor al enviar el mensaje.' });
  }
});

// Endpoint de salud
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'edgar-tello-contact-api' });
});

app.listen(PORT, () => {
  console.log(`[EdgarTello Backend] Escuchando en http://localhost:${PORT}`);
});

module.exports = app;