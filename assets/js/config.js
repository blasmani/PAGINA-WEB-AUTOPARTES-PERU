/**
 * AUTOPARTES PERÚ — Datos del negocio
 * --------------------------------------------------------------------------
 * Este archivo es la ÚNICA fuente de datos que usa JavaScript (mensajes de
 * WhatsApp, libro de reclamaciones, etc.). Si cambias algo aquí, cámbialo
 * también en el pie de página de los .html y en api/config.php.
 *
 * La razón social, el RUC y la dirección son obligatorios para el Libro de
 * Reclamaciones (INDECOPI).
 */
window.AP_CONFIG = {
  nombreComercial: "Autopartes Perú",
  dominio: "autopartes-peru.com",

  // WhatsApp (solo números, con código de país 51)
  whatsapp: "51973178405",
  whatsappVisible: "+51 973 178 405",
  saludo: "Hola Autopartes Perú, deseo consultar por un repuesto.",

  email: "ventas@autopartes-peru.com",
  horario: "Lun – Vie: 8:00 a. m. – 6:30 p. m. · Sáb: 8:00 a. m. – 4:00 p. m.",

  // Datos legales del proveedor (Libro de Reclamaciones)
  razonSocial: "AUTOPARTES IMPORT S.A.C.",
  ruc: "20000000009",
  direccion: "Calle Marsella 255, San Juan de Lurigancho, Lima",

  // Libro de Reclamaciones: cómo se envía cada hoja.
  //  - "php":        hosting con PHP (GoDaddy). Número correlativo, registro privado y correos.
  //  - "formsubmit": GitHub Pages (no tiene PHP). La hoja llega por correo vía formsubmit.co
  //                  y el consumidor recibe una copia automática.
  // El script construir.py pone el modo correcto en cada versión.
  libro: {
    modo: "formsubmit",
    apiPhp: "api/reclamo.php",
    formsubmitEmail: "ventas@autopartes-peru.com" // correo que recibe las hojas en GitHub Pages
  }
};
