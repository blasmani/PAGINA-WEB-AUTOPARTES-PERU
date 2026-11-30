/**
 * AUTOPARTES PERÚ — Página de inicio
 * Estante "Lo más cotizado", buscador del hero y formulario VIN.
 */
(function () {
  "use strict";
  var AP = window.AP;
  if (!AP) return;
  var $ = AP.$, $$ = AP.$$;

  /* ---------- Estante de destacados ---------- */
  var shelf = $("#shelf");
  if (shelf) {
    var featured = AP.products().filter(function (p) { return p.featured; });
    if (featured.length < 4) featured = AP.products().slice(0, 8);
    shelf.innerHTML = featured.map(AP.productCard).join("");

    var prev = $("#shelfPrev"), next = $("#shelfNext");
    var step = function () { var c = shelf.firstElementChild; return c ? c.getBoundingClientRect().width + 20 : 300; };
    var sync = function () {
      var max = shelf.scrollWidth - shelf.clientWidth - 2;
      if (prev) prev.disabled = shelf.scrollLeft <= 2;
      if (next) next.disabled = shelf.scrollLeft >= max;
    };
    if (prev) prev.addEventListener("click", function () { shelf.scrollBy({ left: -step() * 2, behavior: "smooth" }); });
    if (next) next.addEventListener("click", function () { shelf.scrollBy({ left: step() * 2, behavior: "smooth" }); });
    shelf.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    sync();
  }

  /* ---------- Conteo por categoría en el bento ---------- */
  $$("[data-cat-count]").forEach(function (el) {
    var id = el.getAttribute("data-cat-count");
    var n = AP.products().filter(function (p) { return id === "all" || p.category === id; }).length;
    if (n) el.textContent = n;
  });

  /* ---------- Buscador del hero → catálogo ---------- */
  var hs = $("#heroSearch");
  if (hs) {
    hs.addEventListener("submit", function (e) {
      e.preventDefault();
      var q = $("input", hs).value.trim();
      location.href = "catalogo.html" + (q ? "?q=" + encodeURIComponent(q) : "") + "#resultados";
    });
  }

  /* ---------- Formulario VIN → WhatsApp ---------- */
  var form = $("#vinForm");
  if (!form) return;
  var vin = $("#vinCode"), meter = $("#vinMeter"), state = $("#vinState");
  // VIN: 17 caracteres, letras y números, sin I, O ni Q
  var VIN_RE = /^[A-HJ-NPR-Z0-9]{17}$/;

  function updateMeter() {
    var v = vin.value.toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (v !== vin.value) {
      var pos = vin.selectionStart;
      vin.value = v;
      try { vin.setSelectionRange(pos, pos); } catch (e) { /* sin selección */ }
    }
    meter.textContent = v.length + " / 17";
    if (!v.length) { state.textContent = "Letras y números, sin I, O ni Q"; state.className = ""; }
    else if (/[IOQ]/.test(v)) { state.textContent = "El VIN no usa las letras I, O ni Q"; state.className = ""; }
    else if (v.length === 17) { state.textContent = "Formato válido"; state.className = "ok"; }
    else { state.textContent = "Faltan " + (17 - v.length) + " caracteres"; state.className = ""; }
  }
  vin.addEventListener("input", updateMeter);
  updateMeter();

  function setInvalid(input, bad) {
    var f = input.closest(".field");
    if (f) f.classList.toggle("invalid", bad);
    input.setAttribute("aria-invalid", bad ? "true" : "false");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var fields = {
      marca: $("#vinBrand"), modelo: $("#vinModel"), anio: $("#vinYear"),
      ciudad: $("#vinCity"), vin: vin, repuestos: $("#vinParts")
    };
    var firstBad = null;
    Object.keys(fields).forEach(function (k) {
      var el = fields[k], val = el.value.trim(), bad = !val;
      if (k === "vin" && val) bad = !VIN_RE.test(val.toUpperCase());
      if (k === "anio" && val) { var y = Number(val); bad = !(y >= 1960 && y <= new Date().getFullYear() + 1); }
      setInvalid(el, bad);
      if (bad && !firstBad) firstBad = el;
    });
    if (firstBad) { firstBad.focus(); return; }

    var msg =
      "Hola " + AP.cfg.nombreComercial + ", deseo cotizar repuestos con mi VIN.\n\n" +
      "Vehículo: " + fields.marca.value.trim() + " " + fields.modelo.value.trim() + " " + fields.anio.value.trim() + "\n" +
      "VIN: " + vin.value.trim().toUpperCase() + "\n" +
      "Ciudad: " + fields.ciudad.value.trim() + "\n" +
      "Repuestos: " + fields.repuestos.value.trim();
    AP.openWA(msg);
  });

  $$("input, textarea", form).forEach(function (el) {
    el.addEventListener("input", function () { if (el.closest(".field.invalid") && el.value.trim()) setInvalid(el, false); });
  });
})();
