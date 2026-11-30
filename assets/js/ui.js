/**
 * AUTOPARTES PERÚ — Interfaz compartida (todas las páginas)
 * Iconos, menú, lista de cotización, ficha técnica, WhatsApp y animaciones.
 * Requiere: config.js (y products.js en las páginas con catálogo).
 */
(function () {
  "use strict";

  var CFG = window.AP_CONFIG || {};

  /* ------------------------------------------------------------------
     ICONOS (sprite SVG, trazo fino estilo SF Symbols)
     ------------------------------------------------------------------ */
  var S = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"';
  var ICONS = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',
    bag: '<path d="M5.5 8h13l-1 12.2a1 1 0 0 1-1 .8H7.5a1 1 0 0 1-1-.8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    "chev-r": '<path d="m9 5 7 7-7 7"/>',
    "chev-l": '<path d="m15 5-7 7 7 7"/>',
    "chev-d": '<path d="m5 9 7 7 7-7"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M15 9V6.5A2.5 2.5 0 0 0 12.5 4h-6A2.5 2.5 0 0 0 4 6.5v6A2.5 2.5 0 0 0 6.5 15H9"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    "check-circle": '<circle cx="12" cy="12" r="9"/><path d="m8 12.2 2.8 2.8L16 9.5"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l.9 12.1A2 2 0 0 0 8.9 21h6.2a2 2 0 0 0 2-1.9L18 7M9 7V4.5h6V7"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    car: '<path d="M3.5 13.5 5.6 8a2 2 0 0 1 1.9-1.3h9a2 2 0 0 1 1.9 1.3l2.1 5.5"/><path d="M3 13.5h18V18a1 1 0 0 1-1 1h-1.5a1 1 0 0 1-1-1v-1h-11v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z"/><path d="M7 16h.01M17 16h.01"/>',
    truck: '<path d="M2.5 6.5h11v10h-11zM13.5 9.5h4l3 3.2v3.8h-7"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    shield: '<path d="M12 3 5 6v5.5c0 4.6 3 7.9 7 9.5 4-1.6 7-4.9 7-9.5V6Z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
    scan: '<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M7 12h10"/>',
    chat: '<path d="M20.5 11.5a8.5 8.5 0 0 1-12.3 7.6L3.5 20l1.1-4.4A8.5 8.5 0 1 1 20.5 11.5Z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
    pin: '<path d="M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/>',
    book: '<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5Z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3"/><path d="M9 7.5h6M9 11h4"/>',
    libro: '<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H17v7"/><path d="M4 4.5v14A1.5 1.5 0 0 0 5.5 20H10"/><path d="M4 17.5A1.5 1.5 0 0 1 5.5 16H10"/><path d="M8 7h5"/><path fill="currentColor" stroke="none" d="M13 11v10.2l2.6-2.4 2 3.8 1.8-.9-2-3.7 3.4-.4Z"/>',
    box: '<path d="M20.5 7.5 12 3 3.5 7.5v9L12 21l8.5-4.5Z"/><path d="m3.5 7.5 8.5 4.5 8.5-4.5M12 12v9"/>',
    card: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 10h18M7 15h3"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.8h.01"/>',
    alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5h.01"/>',
    printer: '<path d="M7 9V3.5h10V9"/><path d="M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2"/><rect x="7" y="14" width="10" height="7" rx="1"/>',
    home: '<path d="m3.5 11 8.5-7 8.5 7"/><path d="M5.5 9.5V20h13V9.5"/>',
    wrench: '<path d="M14.5 5.5a4 4 0 0 0 5 5L13 17l-3 3-3-3 3-3 6.5-6.5a4 4 0 0 1-5-5 4 4 0 0 1 3-3l-2.5 2.5.5 2.5 2.5.5L18.5 3a4 4 0 0 1-4 2.5Z"/>',
    tag: '<path d="M3 12V4.5A1.5 1.5 0 0 1 4.5 3H12l9 9-9 9Z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
    wa: '<path fill="currentColor" stroke="none" d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.42.25-.69.25-1.29.18-1.41-.08-.13-.28-.2-.57-.35m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.41Z"/>'
  };

  function injectSprite() {
    if (document.getElementById("ap-icons")) return;
    var out = '<svg id="ap-icons" xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true">';
    Object.keys(ICONS).forEach(function (k) { out += '<symbol id="i-' + k + '" ' + S + ">" + ICONS[k] + "</symbol>"; });
    out += "</svg>";
    document.body.insertAdjacentHTML("afterbegin", out);
  }

  function icon(name, cls) {
    return '<svg class="ic' + (cls ? " " + cls : "") + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
  }

  /* ------------------------------------------------------------------
     UTILIDADES
     ------------------------------------------------------------------ */
  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  var store = {
    get: function (k, fallback) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* almacenamiento no disponible */ } }
  };

  function waUrl(message) {
    return "https://wa.me/" + CFG.whatsapp + "?text=" + encodeURIComponent(message || CFG.saludo || "");
  }
  function openWA(message) {
    var w = window.open(waUrl(message), "_blank", "noopener");
    if (!w) window.location.href = waUrl(message);
  }

  var toastTimer;
  function toast(text) {
    var el = $("#ap-toast");
    if (!el) return;
    el.innerHTML = icon("check-circle") + "<span>" + esc(text) + "</span>";
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2600);
  }

  /* ------------------------------------------------------------------
     CATÁLOGO: helpers compartidos
     ------------------------------------------------------------------ */
  function products() { return typeof PRODUCTS_DATA !== "undefined" ? PRODUCTS_DATA : []; }
  function categories() { return typeof CATEGORIES !== "undefined" ? CATEGORIES : []; }
  function category(id) { return categories().filter(function (c) { return c.id === id; })[0]; }
  function product(id) { id = Number(id); return products().filter(function (p) { return p.id === id; })[0]; }
  function productImage(p) {
    var c = p && category(p.category);
    var fallback = c ? c.img : "assets/images/favicon.svg";
    if (p && p.image) return { src: p.image, photo: true, fallback: fallback };
    return { src: fallback, photo: false, fallback: fallback };
  }

  // Fotos de Unsplash: pide el tamaño exacto (más rápido); archivos locales sin cambios.
  function imgUrl(src, w, h) {
    if (/^https:\/\/images\.unsplash\.com\//.test(src) && src.indexOf("?") === -1) {
      return src + "?auto=format&fit=crop&w=" + w + "&h=" + h + "&q=75";
    }
    return src;
  }

  // <img> con respaldo: si la foto no carga, muestra la ilustración de la categoría
  function imgTag(img, w, h, extra) {
    var attrs = 'src="' + esc(imgUrl(img.src, w, h)) + '"' + (extra || "");
    if (img.photo) {
      attrs += ' class="photo" onerror="this.onerror=null;this.classList.remove(\'photo\');this.src=\'' + esc(img.fallback) + '\'"';
    }
    return "<img " + attrs + ">";
  }
  function shortCategory(p) { var c = category(p.category); return c ? c.name : p.categoryLabel; }

  function productMessage(p) {
    return "Hola " + CFG.nombreComercial + ", deseo cotizar este repuesto: " + p.name +
      " (N° de parte: " + p.partNumber + ") para " + p.compatibility + ".";
  }

  function productCard(p) {
    var img = productImage(p);
    return (
      '<article class="p-card">' +
        '<button class="p-media" type="button" data-open="' + p.id + '" aria-label="Ver ficha técnica: ' + esc(p.name) + '">' +
          imgTag(img, 640, 480, ' alt="" loading="lazy" decoding="async"') +
          '<span class="p-tag">' + esc(p.vehicleBrand) + "</span>" +
        "</button>" +
        '<div class="p-body">' +
          '<p class="p-eyebrow">' + esc(shortCategory(p)) + "</p>" +
          '<h3 class="p-title"><button type="button" data-open="' + p.id + '">' + esc(p.name) + "</button></h3>" +
          '<p class="p-compat">' + icon("car") + "<span>" + esc(p.compatibility) + "</span></p>" +
          '<div class="p-sku"><span>N°</span>' + esc(p.partNumber) +
            '<button type="button" data-copy="' + esc(p.partNumber) + '" aria-label="Copiar número de parte ' + esc(p.partNumber) + '">' + icon("copy") + "</button></div>" +
          '<div class="p-actions">' +
            '<button class="btn btn-wa btn-sm" type="button" data-quote="' + p.id + '">' + icon("wa") + "Cotizar</button>" +
            '<button class="p-add" type="button" data-add="' + p.id + '" aria-label="Añadir a tu lista: ' + esc(p.name) + '" title="Añadir a tu lista">' + icon("plus") + "</button>" +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  /* ------------------------------------------------------------------
     LISTA DE COTIZACIÓN
     ------------------------------------------------------------------ */
  var LIST_KEY = "ap_lista_cotizacion";
  var list = store.get(LIST_KEY, []);
  if (!Array.isArray(list)) list = [];
  // Mantener sólo productos que siguen existiendo en el catálogo
  if (products().length) list = list.filter(function (i) { return product(i.id); });

  function listCount() { return list.reduce(function (a, i) { return a + (i.qty || 1); }, 0); }
  function saveList() { store.set(LIST_KEY, list); updateBadge(true); renderList(); }
  function addToList(id) {
    var p = product(id);
    if (!p) return;
    var it = list.filter(function (i) { return i.id === p.id; })[0];
    if (it) it.qty += 1; else list.push({ id: p.id, qty: 1 });
    saveList();
    toast("Añadido a tu lista");
  }
  function setQty(id, delta) {
    id = Number(id);
    list = list.map(function (i) { if (i.id === id) i.qty += delta; return i; }).filter(function (i) { return i.qty > 0; });
    saveList();
  }
  function removeFromList(id) { id = Number(id); list = list.filter(function (i) { return i.id !== id; }); saveList(); }
  function clearList() { list = []; saveList(); }

  function updateBadge(animate) {
    var n = listCount();
    $$("[data-list-count]").forEach(function (b) {
      b.textContent = n;
      b.hidden = n === 0;
      if (animate && n) { b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop"); }
    });
  }

  function renderList() {
    var body = $("#ap-list-body"), foot = $("#ap-list-foot"), sub = $("#ap-list-sub");
    if (!body) return;
    if (!list.length) {
      body.innerHTML =
        '<div class="empty">' + icon("bag") +
        "<h3>Tu lista está vacía</h3>" +
        "<p>Añade los repuestos que necesitas y envíalos juntos en un solo mensaje de WhatsApp.</p>" +
        '<a class="btn btn-dark btn-sm" href="catalogo.html">Explorar catálogo</a></div>';
      foot.hidden = true;
      sub.textContent = "Cotiza varios repuestos a la vez.";
      return;
    }
    foot.hidden = false;
    var n = listCount();
    sub.textContent = n + (n === 1 ? " repuesto" : " repuestos") + " para cotizar.";
    body.innerHTML = list.map(function (i) {
      var p = product(i.id); if (!p) return "";
      return (
        '<div class="li-row">' +
          imgTag(productImage(p), 160, 160, ' alt=""') +
          "<div><h3>" + esc(p.name) + '</h3><p class="sku">N° ' + esc(p.partNumber) + "</p>" +
            '<div class="qty" role="group" aria-label="Cantidad">' +
              '<button type="button" data-qty="-1" data-id="' + p.id + '" aria-label="Quitar uno">' + icon("minus") + "</button>" +
              "<span>" + i.qty + "</span>" +
              '<button type="button" data-qty="1" data-id="' + p.id + '" aria-label="Agregar uno">' + icon("plus") + "</button>" +
            "</div></div>" +
          '<button class="icon-btn li-remove" type="button" data-remove="' + p.id + '" aria-label="Eliminar ' + esc(p.name) + '">' + icon("trash") + "</button>" +
        "</div>"
      );
    }).join("");
  }

  function sendList() {
    if (!list.length) return;
    var lines = list.map(function (i, idx) {
      var p = product(i.id);
      return (idx + 1) + ". " + p.name + " (N° " + p.partNumber + ") x" + i.qty;
    });
    openWA("Hola " + CFG.nombreComercial + ", deseo cotizar esta lista de repuestos:\n\n" + lines.join("\n"));
  }

  /* ------------------------------------------------------------------
     CAPAS: panel, modal, toast, WhatsApp flotante
     ------------------------------------------------------------------ */
  function injectLayers() {
    var html =
      '<div class="scrim" id="ap-scrim"></div>' +
      '<aside class="drawer" id="ap-list" role="dialog" aria-modal="true" aria-labelledby="ap-list-title">' +
        '<div class="drawer-head"><h2 id="ap-list-title">Tu lista</h2>' +
          '<button class="icon-btn" type="button" data-close aria-label="Cerrar">' + icon("close") + "</button></div>" +
        '<p class="drawer-sub" id="ap-list-sub"></p>' +
        '<div class="drawer-body" id="ap-list-body"></div>' +
        '<div class="drawer-foot" id="ap-list-foot">' +
          '<button class="btn btn-wa btn-lg btn-block" type="button" data-send-list>' + icon("wa") + "Enviar lista por WhatsApp</button>" +
          '<button class="btn-clear" type="button" data-clear-list>Vaciar lista</button>' +
        "</div>" +
      "</aside>" +
      '<div class="modal" id="ap-modal" role="dialog" aria-modal="true" aria-labelledby="ap-modal-title">' +
        '<div class="modal-sheet"><button class="modal-close" type="button" data-close aria-label="Cerrar">' + icon("close") + "</button>" +
        '<div id="ap-modal-body"></div></div>' +
      "</div>" +
      '<div class="toast" id="ap-toast" role="status" aria-live="polite"></div>' +
      '<div class="wa-float">' +
        '<div class="wa-bubble" id="ap-bubble" role="status"><strong>¿Buscas un repuesto?</strong>Escríbenos y te cotizamos en minutos.' +
          '<button type="button" data-bubble-close aria-label="Cerrar mensaje">' + icon("close") + "</button></div>" +
        '<a class="wa-btn" href="' + esc(waUrl()) + '" target="_blank" rel="noopener" aria-label="Escríbenos por WhatsApp al ' + esc(CFG.whatsappVisible) + '">' + icon("wa") + "</a>" +
      "</div>";
    document.body.insertAdjacentHTML("beforeend", html);
  }

  var lastFocus = null;
  var openLayer = null;

  function trapFocus(e) {
    if (!openLayer || e.key !== "Tab") return;
    var f = $$('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', openLayer)
      .filter(function (el) { return el.offsetParent !== null; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function showLayer(el) {
    closeLayers(true);
    lastFocus = document.activeElement;
    openLayer = el;
    el.classList.add("open");
    $("#ap-scrim").classList.add("open");
    document.documentElement.style.overflow = "hidden";
    setTimeout(function () { var c = $("[data-close]", el); if (c) c.focus(); }, 60);
  }
  function closeLayers(silent) {
    if (!openLayer) return;
    var wasModal = openLayer.id === "ap-modal";
    openLayer.classList.remove("open");
    $("#ap-scrim").classList.remove("open");
    document.documentElement.style.overflow = "";
    openLayer = null;
    if (wasModal && !silent) clearProductParam();
    if (!silent && lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function openList() { renderList(); showLayer($("#ap-list")); }

  function openProduct(id, fromUrl) {
    var p = product(id);
    if (!p) return;
    var img = productImage(p);
    var specs = [["Vehículo compatible", p.compatibility], ["Marca del repuesto", p.partBrand], ["Origen", p.origin], ["Condición", p.condition]];
    if (p.specs) Object.keys(p.specs).forEach(function (k) { specs.push([k, p.specs[k]]); });
    $("#ap-modal-body").innerHTML =
      '<div class="pd">' +
        '<div class="pd-media' + (img.photo ? " has-photo" : "") + '">' + imgTag(img, 1200, 900, ' alt="' + esc(p.name) + '"') + "</div>" +
        '<div class="pd-info">' +
          '<p class="p-eyebrow">' + esc(shortCategory(p)) + " · " + esc(p.vehicleBrand) + "</p>" +
          '<h2 class="pd-title" id="ap-modal-title">' + esc(p.name) + "</h2>" +
          '<p class="pd-desc">' + esc(p.description) + "</p>" +
          '<div class="pd-codes">' +
            '<div class="pd-code"><span>N° de parte</span><strong>' + esc(p.partNumber) + "</strong></div>" +
            '<div class="pd-code"><span>Código OEM</span><strong>' + esc(p.oemEquivalent || "—") + "</strong></div>" +
          "</div>" +
          '<dl class="specs">' + specs.map(function (s) { return "<div><dt>" + esc(s[0]) + "</dt><dd>" + esc(s[1]) + "</dd></div>"; }).join("") + "</dl>" +
          '<div class="pd-actions">' +
            '<button class="btn btn-wa" type="button" data-quote="' + p.id + '">' + icon("wa") + "Cotizar por WhatsApp</button>" +
            '<button class="btn btn-soft" type="button" data-add="' + p.id + '">' + icon("plus") + "Añadir a la lista</button>" +
          "</div>" +
          '<p class="pd-note">' + icon("info") + "<span>Precio y stock se confirman al cotizar. " + (img.photo ? "Foto referencial." : "Ilustración referencial de la categoría.") + "</span></p>" +
        "</div>" +
      "</div>";
    showLayer($("#ap-modal"));
    if (!fromUrl) setProductParam(p.id);
  }

  function setProductParam(id) {
    if (!window.history.replaceState) return;
    var u = new URL(window.location.href); u.searchParams.set("p", id);
    history.replaceState(null, "", u);
  }
  function clearProductParam() {
    if (!window.history.replaceState) return;
    var u = new URL(window.location.href);
    if (!u.searchParams.has("p")) return;
    u.searchParams.delete("p");
    history.replaceState(null, "", u);
  }

  function copyText(text, btn) {
    function done() {
      toast("N° de parte copiado: " + text);
      if (btn) { var h = btn.innerHTML; btn.innerHTML = icon("check"); setTimeout(function () { btn.innerHTML = h; }, 1600); }
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, function () { toast("N° de parte: " + text); });
    } else {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { toast("N° de parte: " + text); }
      document.body.removeChild(ta);
    }
  }

  /* ------------------------------------------------------------------
     EVENTOS (delegación)
     ------------------------------------------------------------------ */
  function onClick(e) {
    var t = e.target.closest("[data-open],[data-quote],[data-add],[data-copy],[data-open-list],[data-close],[data-qty],[data-remove],[data-send-list],[data-clear-list],[data-bubble-close],[data-wa]");
    if (!t) {
      if (e.target.id === "ap-scrim" || e.target.id === "ap-modal") closeLayers();
      return;
    }
    if (t.hasAttribute("data-open")) { e.preventDefault(); openProduct(t.getAttribute("data-open")); }
    else if (t.hasAttribute("data-quote")) { var p = product(t.getAttribute("data-quote")); if (p) openWA(productMessage(p)); }
    else if (t.hasAttribute("data-add")) {
      addToList(t.getAttribute("data-add"));
      if (t.classList.contains("p-add")) { t.classList.add("added"); t.innerHTML = icon("check"); setTimeout(function () { t.classList.remove("added"); t.innerHTML = icon("plus"); }, 1400); }
    }
    else if (t.hasAttribute("data-copy")) { e.preventDefault(); copyText(t.getAttribute("data-copy"), t); }
    else if (t.hasAttribute("data-open-list")) { e.preventDefault(); openList(); }
    else if (t.hasAttribute("data-close")) { closeLayers(); }
    else if (t.hasAttribute("data-qty")) { setQty(t.getAttribute("data-id"), Number(t.getAttribute("data-qty"))); }
    else if (t.hasAttribute("data-remove")) { removeFromList(t.getAttribute("data-remove")); }
    else if (t.hasAttribute("data-send-list")) { sendList(); }
    else if (t.hasAttribute("data-clear-list")) { clearList(); }
    else if (t.hasAttribute("data-bubble-close")) { hideBubble(); }
    else if (t.hasAttribute("data-wa")) { e.preventDefault(); openWA(t.getAttribute("data-wa") || CFG.saludo); }
  }

  /* ------------------------------------------------------------------
     NAVEGACIÓN
     ------------------------------------------------------------------ */
  function setupNav() {
    var btn = $("#menuBtn");
    if (btn) {
      btn.addEventListener("click", function () {
        var open = !document.body.classList.contains("menu-open");
        document.body.classList.toggle("menu-open", open);
        btn.setAttribute("aria-expanded", String(open));
        btn.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
      });
      $$("#gnavLinks a").forEach(function (a) {
        a.addEventListener("click", function () {
          document.body.classList.remove("menu-open");
          btn.setAttribute("aria-expanded", "false");
        });
      });
    }
    // Página activa
    var page = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "") || "index";
    $$("#gnavLinks a").forEach(function (a) {
      var href = (a.getAttribute("href") || "").split("#")[0].replace(/\.html$/, "");
      if (href && href === page && !a.getAttribute("href").includes("#")) a.setAttribute("aria-current", "page");
    });
  }

  /* ------------------------------------------------------------------
     BURBUJA DE WHATSAPP (una vez por sesión)
     ------------------------------------------------------------------ */
  function hideBubble() {
    var b = $("#ap-bubble"); if (b) b.classList.remove("show");
    try { sessionStorage.setItem("ap_bubble", "1"); } catch (e) { /* sin almacenamiento */ }
  }
  function setupBubble() {
    var seen = false;
    try { seen = sessionStorage.getItem("ap_bubble") === "1"; } catch (e) { /* sin almacenamiento */ }
    if (seen) return;
    setTimeout(function () {
      var b = $("#ap-bubble"); if (b && !openLayer) b.classList.add("show");
      setTimeout(hideBubble, 9000);
    }, 7000);
  }

  /* ------------------------------------------------------------------
     ANIMACIONES AL HACER SCROLL
     ------------------------------------------------------------------ */
  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Entradas al hacer scroll + escalonado de grillas (Motion-Driven, ui-ux-pro-max)
  var revealIO = null;
  function observeReveal(root) {
    var els = $$(".reveal, .stagger", root || document).filter(function (el) { return !el.classList.contains("in"); });
    $$(".stagger", root || document).forEach(function (g) {
      Array.prototype.forEach.call(g.children, function (c, i) { c.style.setProperty("--i", Math.min(i, 10)); });
    });
    if (!revealIO) { els.forEach(function (el) { el.classList.add("in"); }); return; }
    els.forEach(function (el) { revealIO.observe(el); });
  }
  function setupReveal() {
    if ("IntersectionObserver" in window && !reducedMotion) {
      revealIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("in"); revealIO.unobserve(en.target); }
        });
      // threshold 0: basta con que asome dentro de la pantalla. Con un porcentaje, las grillas largas
      // (24 productos en 2 columnas en celular) no llegaban a mostrarse hasta hacer scroll.
      }, { rootMargin: "0px 0px -6% 0px", threshold: 0 });
    }
    observeReveal();
  }

  // Contadores animados: <p data-count="10000" data-prefix="+">
  function setupCounters() {
    var els = $$("[data-count]");
    if (!els.length || reducedMotion || !("IntersectionObserver" in window)) return;
    var fmt = function (n) { return Math.round(n).toLocaleString("en-US"); };
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        var el = en.target, end = Number(el.getAttribute("data-count")) || 0;
        var pre = el.getAttribute("data-prefix") || "", suf = el.getAttribute("data-suffix") || "";
        var t0 = null, dur = 1200;
        var tick = function (t) {
          if (!t0) t0 = t;
          var p = Math.min((t - t0) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
          el.textContent = pre + fmt(end * eased) + suf;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.6 });
    els.forEach(function (el) { io.observe(el); });
  }

  // Parallax en capas del hero + sombra de la barra al hacer scroll
  function setupScrollEffects() {
    var nav = $(".gnav");
    var layers = reducedMotion ? [] : $$("[data-parallax]");
    var ticking = false;
    var update = function () {
      var y = window.scrollY || window.pageYOffset;
      if (nav) nav.classList.toggle("scrolled", y > 8);
      if (y < window.innerHeight * 1.2) {
        layers.forEach(function (el) {
          el.style.transform = "translate3d(0," + (y * Number(el.getAttribute("data-parallax"))).toFixed(1) + "px,0)";
        });
      }
      ticking = false;
    };
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ------------------------------------------------------------------
     ARRANQUE
     ------------------------------------------------------------------ */
  injectSprite();
  injectLayers();
  updateBadge(false);
  renderList();
  document.addEventListener("click", onClick);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (openLayer) closeLayers();
      else if (document.body.classList.contains("menu-open")) { var b = $("#menuBtn"); if (b) b.click(); }
    }
    trapFocus(e);
  });
  // Sincronizar la lista entre pestañas
  window.addEventListener("storage", function (e) {
    if (e.key === LIST_KEY) { list = store.get(LIST_KEY, []); updateBadge(false); renderList(); }
  });
  setupNav();
  setupBubble();
  setupReveal();
  setupCounters();
  setupScrollEffects();
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  $$("[data-wa-link]").forEach(function (a) { a.href = waUrl(a.getAttribute("data-wa-link") || CFG.saludo); });

  // Abrir ficha desde la URL (?p=12)
  var pid = new URLSearchParams(location.search).get("p");
  if (pid && product(pid)) openProduct(pid, true);

  // API pública para home.js / catalogo.js / reclamo.js
  window.AP = {
    cfg: CFG, esc: esc, $: $, $$: $$, icon: icon, toast: toast, store: store,
    waUrl: waUrl, openWA: openWA,
    products: products, categories: categories, category: category, product: product,
    productImage: productImage, productCard: productCard, openProduct: openProduct, imgUrl: imgUrl,
    observeReveal: observeReveal
  };
})();
