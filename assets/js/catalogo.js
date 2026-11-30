/**
 * AUTOPARTES PERÚ — Catálogo
 * Búsqueda, filtros por categoría y marca (sincronizados con la URL).
 *   catalogo.html?q=21121&cat=frenos&marca=Toyota
 */
(function () {
  "use strict";
  var AP = window.AP;
  if (!AP) return;
  var $ = AP.$, $$ = AP.$$, esc = AP.esc;

  var grid = $("#grid"), count = $("#count"), reset = $("#reset");
  var input = $("#q"), clearBtn = $("#qClear"), chips = $("#catChips"), brandSel = $("#brand");
  if (!grid) return;

  var params = new URLSearchParams(location.search);
  var state = {
    q: params.get("q") || "",
    cat: params.get("cat") || "todos",
    marca: params.get("marca") || "Todos"
  };
  if (state.cat !== "todos" && !AP.category(state.cat)) state.cat = "todos";

  /* ---------- Controles ---------- */
  chips.innerHTML =
    '<button class="chip" type="button" data-cat="todos">Todo</button>' +
    AP.categories().map(function (c) { return '<button class="chip" type="button" data-cat="' + c.id + '">' + esc(c.name) + "</button>"; }).join("");

  var brands = (typeof VEHICLE_BRANDS !== "undefined" ? VEHICLE_BRANDS : ["Todos"]).filter(function (b) { return b !== "Todos"; });
  brandSel.innerHTML = '<option value="Todos">Marca: todas</option>' +
    brands.map(function (b) { return '<option value="' + esc(b) + '">' + esc(b) + "</option>"; }).join("");
  if (brands.indexOf(state.marca) === -1) state.marca = "Todos";

  input.value = state.q;

  /* ---------- Búsqueda ---------- */
  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }
  function compact(s) { return norm(s).replace(/[\s\-_.\/]/g, ""); }

  function matches(p, q) {
    if (!q) return true;
    var hay = norm([p.name, p.partNumber, p.oemEquivalent, p.compatibility, p.partBrand, p.vehicleBrand, p.categoryLabel, p.description].join(" "));
    var codes = compact([p.partNumber, p.oemEquivalent].join(" "));
    var cq = compact(q);
    // Coincidencia por código (ignora guiones y espacios: "21121TY401" = "21121-TY401")
    if (cq.length >= 3 && codes.indexOf(cq) !== -1) return true;
    // Todas las palabras deben aparecer
    return norm(q).split(/\s+/).filter(Boolean).every(function (w) { return hay.indexOf(w) !== -1; });
  }

  function filtered() {
    return AP.products().filter(function (p) {
      if (state.cat !== "todos" && p.category !== state.cat) return false;
      if (state.marca !== "Todos" && p.vehicleBrand !== state.marca) return false;
      return matches(p, state.q.trim());
    });
  }

  /* ---------- Render ---------- */
  function syncUrl() {
    if (!history.replaceState) return;
    var u = new URL(location.href);
    ["q", "cat", "marca"].forEach(function (k) { u.searchParams.delete(k); });
    if (state.q.trim()) u.searchParams.set("q", state.q.trim());
    if (state.cat !== "todos") u.searchParams.set("cat", state.cat);
    if (state.marca !== "Todos") u.searchParams.set("marca", state.marca);
    history.replaceState(null, "", u);
  }

  function render() {
    var list = filtered();
    $$(".chip", chips).forEach(function (c) { c.setAttribute("aria-pressed", String(c.getAttribute("data-cat") === state.cat)); });
    brandSel.value = state.marca;
    clearBtn.hidden = !input.value;

    var active = state.q.trim() || state.cat !== "todos" || state.marca !== "Todos";
    reset.hidden = !active;

    var label = list.length === 1 ? "1 repuesto" : list.length + " repuestos";
    var ctx = [];
    if (state.cat !== "todos") ctx.push("en " + AP.category(state.cat).long.toLowerCase());
    if (state.marca !== "Todos") ctx.push("para " + state.marca);
    if (state.q.trim()) ctx.push((list.length === 1 ? "que coincide con «" : "que coinciden con «") + state.q.trim() + "»");
    count.innerHTML = "<strong>" + label + "</strong>" + (ctx.length ? " " + esc(ctx.join(" ")) : " disponibles para cotizar");

    if (!list.length) {
      var msg = "Hola " + AP.cfg.nombreComercial + ", busco este repuesto: " + (state.q.trim() || "(describe el repuesto)") +
        (state.marca !== "Todos" ? " para " + state.marca : "") + ".";
      grid.innerHTML =
        '<div class="empty">' + AP.icon("search") +
        "<h3>No está en la lista rápida</h3>" +
        "<p>Tenemos miles de códigos adicionales en almacén. Escríbenos con el N° de parte o tu VIN y te confirmamos disponibilidad.</p>" +
        '<a class="btn btn-wa" target="_blank" rel="noopener" href="' + esc(AP.waUrl(msg)) + '">' + AP.icon("wa") + "Consultar por WhatsApp</a></div>";
    } else {
      grid.innerHTML = list.map(AP.productCard).join("");
    }
    // Reanima la grilla (entrada escalonada) cada vez que cambian los resultados
    grid.classList.remove("in");
    if (AP.observeReveal) AP.observeReveal(grid.parentNode);
    syncUrl();
  }

  /* ---------- Eventos ---------- */
  var t;
  input.addEventListener("input", function () {
    clearTimeout(t);
    clearBtn.hidden = !input.value;
    t = setTimeout(function () { state.q = input.value; render(); }, 120);
  });
  input.form && input.form.addEventListener("submit", function (e) { e.preventDefault(); state.q = input.value; render(); input.blur(); });
  clearBtn.addEventListener("click", function () { input.value = ""; state.q = ""; render(); input.focus(); });
  chips.addEventListener("click", function (e) {
    var c = e.target.closest("[data-cat]"); if (!c) return;
    state.cat = c.getAttribute("data-cat"); render();
  });
  brandSel.addEventListener("change", function () { state.marca = brandSel.value; render(); });
  reset.addEventListener("click", function () {
    state = { q: "", cat: "todos", marca: "Todos" }; input.value = ""; render();
  });

  // Atajo: "/" enfoca el buscador
  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); input.focus(); }
  });

  render();
  // Desplazar la chip activa a la vista
  var act = $('.chip[aria-pressed="true"]', chips);
  if (act && act.scrollIntoView && state.cat !== "todos") act.scrollIntoView({ block: "nearest", inline: "center" });
  if (location.hash === "#buscar") setTimeout(function () { input.focus(); }, 100);
})();
