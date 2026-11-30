/**
 * AUTOPARTES PERÚ — Libro de Reclamaciones virtual
 * Valida el formulario, lo envía a api/reclamo.php y muestra la constancia.
 */
(function () {
  "use strict";
  var AP = window.AP;
  var form = document.getElementById("libroForm");
  if (!AP || !form) return;
  var $ = AP.$, $$ = AP.$$, esc = AP.esc, CFG = AP.cfg;

  /* ---------- Fecha de la hoja ---------- */
  function fechaLima(d) {
    try {
      return new Intl.DateTimeFormat("es-PE", { timeZone: "America/Lima", day: "2-digit", month: "2-digit", year: "numeric" }).format(d || new Date());
    } catch (e) { return (d || new Date()).toLocaleDateString("es-PE"); }
  }
  $("#hojaFecha").textContent = fechaLima();

  /* ---------- Menor de edad ---------- */
  var minor = $("#menor_edad"), minorFields = $("#minorFields");
  function syncMinor() {
    minorFields.classList.toggle("show", minor.checked);
    $$("input", minorFields).forEach(function (i) { i.required = minor.checked; if (!minor.checked) setInvalid(i, false); });
  }
  minor.addEventListener("change", syncMinor);
  syncMinor();

  /* ---------- Reclamo / Queja ---------- */
  var hint = $("#tipoHint");
  $$('input[name="tipo_reclamo"]').forEach(function (r) {
    r.addEventListener("change", function () {
      hint.innerHTML = r.value === "queja"
        ? "<strong>Queja:</strong> disconformidad no relacionada a los productos o servicios; o, malestar o descontento respecto a la atención al público."
        : "<strong>Reclamo:</strong> disconformidad relacionada a los productos o servicios.";
    });
  });

  /* ---------- Contadores ---------- */
  $$("[data-counter-for]").forEach(function (c) {
    var ta = document.getElementById(c.getAttribute("data-counter-for"));
    var max = Number(ta.getAttribute("maxlength")) || 0;
    var upd = function () { c.textContent = ta.value.length + " / " + max; };
    ta.addEventListener("input", upd); upd();
  });

  /* ---------- Documento ---------- */
  var tipoDoc = $("#tipo_documento"), numDoc = $("#numero_documento");
  function syncDoc() {
    var dni = tipoDoc.value === "DNI";
    numDoc.setAttribute("inputmode", dni ? "numeric" : "text");
    numDoc.setAttribute("maxlength", dni ? "8" : "15");
    numDoc.placeholder = dni ? "8 dígitos" : "";
    $("#docError").textContent = dni ? "El DNI debe tener 8 dígitos." : "Ingresa un número de documento válido (6 a 15 caracteres).";
  }
  tipoDoc.addEventListener("change", function () { syncDoc(); if (numDoc.value) validateField(numDoc); });
  syncDoc();

  /* ---------- Validación ---------- */
  function setInvalid(el, bad) {
    var f = el.closest(".field");
    if (f) f.classList.toggle("invalid", !!bad);
    el.setAttribute("aria-invalid", bad ? "true" : "false");
  }

  var RULES = {
    numero_documento: function (v) {
      return tipoDoc.value === "DNI" ? /^\d{8}$/.test(v) : /^[A-Za-z0-9-]{6,15}$/.test(v);
    },
    celular: function (v) { var d = v.replace(/\D/g, ""); return d.length >= 7 && d.length <= 15 && /^[+\d\s()-]+$/.test(v); },
    otro_telefono: function (v) { return RULES.celular(v); },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); },
    monto: function (v) { return !v || /^\d{1,9}([.,]\d{1,2})?$/.test(v); }
  };

  function validateField(el) {
    var v = el.value.trim();
    var bad = el.required && !v;
    if (!bad && v && RULES[el.name]) bad = !RULES[el.name](v);
    if (!bad && el.name === "monto") bad = !RULES.monto(v);
    setInvalid(el, bad);
    return !bad;
  }

  $$(".input, .select, .textarea", form).forEach(function (el) {
    el.addEventListener("blur", function () { if (el.value.trim() || el.closest(".field.invalid")) validateField(el); });
    el.addEventListener("input", function () { if (el.closest(".field.invalid")) validateField(el); });
    // Cada error en línea queda conectado a su campo (aria-describedby)
    var f = el.closest(".field"), err = f && $(".field-error", f);
    if (err && el.id) {
      err.id = el.id + "-error";
      var ids = (el.getAttribute("aria-describedby") || "").split(" ").filter(Boolean);
      if (ids.indexOf(err.id) === -1) ids.push(err.id);
      el.setAttribute("aria-describedby", ids.join(" "));
    }
  });

  /* ---------- Resumen de errores (enlaces a cada campo) ---------- */
  var summary = $("#errorSummary"), summaryList = $("#errorList");
  function labelFor(el) {
    var l = form.querySelector('label[for="' + el.id + '"]');
    return l ? l.textContent.replace(/\*|opcional/g, "").trim() : el.name;
  }
  function showSummary(bad) {
    if (!summary) return;
    summaryList.innerHTML = bad.map(function (el) {
      var err = $(".field-error", el.closest(".field"));
      return '<li><a href="#' + esc(el.id) + '" data-focus="' + esc(el.id) + '">' + esc(labelFor(el)) + ": " +
        esc(err ? err.textContent : "revisa este campo") + "</a></li>";
    }).join("");
    summary.hidden = false;
    summary.focus();
    summary.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  if (summary) {
    summary.addEventListener("click", function (e) {
      var a = e.target.closest("[data-focus]"); if (!a) return;
      e.preventDefault();
      var el = document.getElementById(a.getAttribute("data-focus"));
      if (el) { el.focus({ preventScroll: true }); el.scrollIntoView({ behavior: "smooth", block: "center" }); }
    });
  }

  function collect() {
    var data = {};
    $$("input, select, textarea", form).forEach(function (el) {
      if (!el.name) return;
      if (el.type === "radio") { if (el.checked) data[el.name] = el.value; }
      else if (el.type === "checkbox") data[el.name] = el.checked;
      else data[el.name] = el.value.trim();
    });
    if (data.monto) data.monto = data.monto.replace(",", ".");
    if (data.numero_documento) data.numero_documento = data.numero_documento.toUpperCase();
    return data;
  }

  /* ---------- Envío ---------- */
  var submit = $("#libroSubmit"), status = $("#libroStatus");
  var sending = false;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (sending) return;
    status.textContent = "";

    var bad = [];
    $$(".input, .select, .textarea", form).forEach(function (el) {
      if (!el.name || el.closest(".sr-only")) return;
      if (!validateField(el)) bad.push(el);
    });
    if (bad.length) {
      status.textContent = "Revisa los campos marcados en rojo.";
      showSummary(bad);
      return;
    }
    if (summary) summary.hidden = true;

    var data = collect();
    sending = true;
    submit.disabled = true;
    submit.textContent = "Enviando…";

    var envio = (LIBRO.modo === "formsubmit") ? enviarFormSubmit(data) : enviarPhp(data);
    envio
      .then(function (res) {
        if (res && res.ok) { showSuccess(data, res); return; }
        if (res && res.campos && res.campos.length) {
          var marcados = [];
          res.campos.forEach(function (name) { var el = form.elements[name]; if (el && el.classList) { setInvalid(el, true); marcados.push(el); } });
          if (marcados.length) showSummary(marcados);
        }
        fail((res && res.error) || "No pudimos registrar tu hoja.");
      })
      .catch(function () { fail("No pudimos conectar con el servidor."); });
  });

  /* ---------- Envío: hosting con PHP (GoDaddy) ---------- */
  var LIBRO = CFG.libro || { modo: "php", apiPhp: CFG.apiReclamo || "api/reclamo.php" };

  function conTiempoLimite(url, opts) {
    var ctrl = "AbortController" in window ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 25000);
    if (ctrl) opts.signal = ctrl.signal;
    return fetch(url, opts).then(function (r) { clearTimeout(timer); return r; }, function (e) { clearTimeout(timer); throw e; });
  }

  function enviarPhp(data) {
    return conTiempoLimite(LIBRO.apiPhp || "api/reclamo.php", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(data)
    }).then(function (r) {
      return r.json().catch(function () { return { ok: false, error: "Respuesta inválida del servidor (" + r.status + ")." }; });
    });
  }

  /* ---------- Envío: GitHub Pages (sin PHP) vía FormSubmit ----------
     FormSubmit reenvía la hoja al correo del negocio y envía una copia
     automática al consumidor. La primera vez hay que activar el formulario
     desde el correo que FormSubmit envía al negocio. */
  function codigoRegistro() {
    var d = new Date(), p = function (n) { return String(n).padStart(2, "0"); };
    var abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", r = "";
    for (var i = 0; i < 3; i++) r += abc.charAt(Math.floor(Math.random() * abc.length));
    return "W" + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + "-" + p(d.getHours()) + p(d.getMinutes()) + p(d.getSeconds()) + "-" + r;
  }

  function enviarFormSubmit(data) {
    var numero = codigoRegistro();
    var fecha = fechaLima() + " " + new Date().toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit" });
    var filas = filasHoja(data, numero, fecha);
    var texto = filas.map(function (r) { return r[0] + ": " + r[1]; }).join("\n");
    var payload = {
      _subject: "Hoja de Reclamación N° " + numero + " - " + CFG.nombreComercial,
      _template: "table",
      _captcha: "false",
      _honey: data.web || "",
      _replyto: data.email,
      _autoresponse: "Registramos tu " + (data.tipo_reclamo === "queja" ? "queja" : "reclamo") + " en el Libro de Reclamaciones de " +
        CFG.nombreComercial + ".\n\n" + texto +
        "\n\nResponderemos en un plazo no mayor a quince (15) días hábiles improrrogables.",
      email: data.email
    };
    filas.forEach(function (r) { if (!(r[0] in payload)) payload[r[0]] = r[1]; });
    return conTiempoLimite("https://formsubmit.co/ajax/" + encodeURIComponent(LIBRO.formsubmitEmail || CFG.email), {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(payload)
    }).then(function (r) { return r.json().catch(function () { return {}; }); })
      .then(function (j) {
        var ok = j && (j.success === true || j.success === "true");
        return ok
          ? { ok: true, numero: numero, fecha: fecha, copia_enviada: true }
          : { ok: false, error: (j && j.message) ? "El servicio de envío respondió: " + j.message : "No pudimos registrar tu hoja." };
      });
  }

  function fail(msg) {
    sending = false;
    submit.disabled = false;
    submit.textContent = "Enviar reclamo / queja";
    status.innerHTML = esc(msg) + " Inténtalo nuevamente o escríbenos a " +
      '<a class="link" href="mailto:' + esc(CFG.email) + '">' + esc(CFG.email) + "</a>.";
  }

  function showSuccess(d, res) {
    var numero = res.numero || "—";
    var fecha = res.fecha || fechaLima();
    $("#hojaNum").textContent = numero;
    $("#hojaFecha").textContent = fecha;
    var rows = filasHoja(d, numero, fecha);
    renderSuccess(d, res, numero, rows);
  }

  // Filas de la hoja (se usan en la constancia en pantalla y en el correo)
  function filasHoja(d, numero, fecha) {
    var rows = [
      ["Hoja de reclamación N°", numero],
      ["Fecha de registro", fecha],
      ["Proveedor", CFG.razonSocial + " · RUC " + CFG.ruc],
      ["Domicilio del proveedor", CFG.direccion],
      ["Consumidor", d.nombres + " " + d.apellidos],
      ["Documento", d.tipo_documento + " " + d.numero_documento],
      ["Domicilio", [d.domicilio, d.distrito, d.provincia, d.departamento].filter(Boolean).join(", ")],
      ["Teléfono / correo", d.celular + (d.otro_telefono ? " / " + d.otro_telefono : "") + " · " + d.email]
    ];
    if (d.menor_edad) rows.push(["Padre, madre o apoderado", d.apoderado_nombre + " (" + d.apoderado_documento + ")"]);
    rows.push(
      ["Bien contratado", d.tipo_bien === "servicio" ? "Servicio" : "Producto"],
      ["Monto reclamado", d.monto ? "S/ " + Number(d.monto).toFixed(2) : "—"]
    );
    if (d.comprobante) rows.push(["Comprobante / pedido", d.comprobante]);
    rows.push(
      ["Descripción", d.descripcion_bien],
      ["Tipo", d.tipo_reclamo === "queja" ? "Queja" : "Reclamo"]
    );
    if (d.lugar_fecha) rows.push(["Lugar, fecha y hora", d.lugar_fecha]);
    rows.push(["Detalle", d.detalle], ["Pedido", d.pedido]);
    return rows;
  }

  function renderSuccess(d, res, numero, rows) {
    var copy = res.copia_enviada
      ? "Enviamos una copia de esta hoja a <strong>" + esc(d.email) + "</strong>. Si no la ves, revisa tu carpeta de spam."
      : "No pudimos enviar la copia a tu correo. Imprime o guarda esta constancia como PDF.";

    $("#libroMain").innerHTML =
      '<div class="card success" tabindex="-1" id="successCard">' +
        '<div class="success-mark">' + AP.icon("check") + "</div>" +
        '<h2 class="h2">Registramos tu ' + (d.tipo_reclamo === "queja" ? "queja" : "reclamo") + ".</h2>" +
        '<p class="intro" style="margin-top:10px">' + copy + "</p>" +
        '<p class="ticket">N° ' + esc(numero) + "</p>" +
        '<dl class="specs summary">' + rows.map(function (r) {
          return "<div><dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]).replace(/\n/g, "<br>") + "</dd></div>";
        }).join("") + "</dl>" +
        '<p class="small muted summary" style="margin-top:18px">Responderemos en un plazo no mayor a quince (15) días hábiles improrrogables. La formulación del reclamo no impide acudir a otras vías de solución de controversias ni es requisito previo para interponer una denuncia ante el INDECOPI.</p>' +
        '<div class="cta-row no-print">' +
          '<button class="btn btn-dark" type="button" id="printBtn">' + AP.icon("printer") + "Imprimir o guardar PDF</button>" +
          '<a class="link" href="index.html">Volver al inicio' + AP.icon("chev-r") + "</a>" +
        "</div>" +
      "</div>";
    $("#printBtn").addEventListener("click", function () { window.print(); });
    var card = $("#successCard");
    card.scrollIntoView({ behavior: "smooth", block: "start" });
    card.focus({ preventScroll: true });
  }
})();
