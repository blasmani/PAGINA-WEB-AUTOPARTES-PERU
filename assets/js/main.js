/**
 * AUTOPARTES PERÚ - LÓGICA PRINCIPAL DE LA TIENDA
 * Catálogo Virtual de Repuestos Automotrices
 * Integración directa con WhatsApp: +51 973 060 599
 * Dominio: autopartes-peru.com
 */

// ==========================================
// CONFIGURACIÓN GLOBAL
// ==========================================
const CONFIG = {
  storeName: "Autopartes Perú",
  domain: "autopartes-peru.com",
  whatsappNumber: "51973060599", // Número de WhatsApp del cliente
  currency: "S/",
  defaultWhatsAppGreeting: "Hola Autopartes Perú, estoy en su tienda virtual y deseo consultar por repuestos."
};

// Estado del catálogo y filtros
let currentFilters = {
  searchQuery: "",
  category: "todos",
  brand: "Todos"
};

// Estado del Carrito / Lista de Cotización (almacenado en localStorage)
let quoteList = JSON.parse(localStorage.getItem("autopartes_quote_list")) || [];

// ==========================================
// INICIALIZACIÓN
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  renderCategoriesTabs();
  renderProducts();
  updateQuoteBadge();
  setupEventListeners();
  setupFaqAccordion();
});

// ==========================================
// HELPERS PARA WHATSAPP
// ==========================================
function buildWhatsAppUrl(messageText) {
  const encodedText = encodeURIComponent(messageText);
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodedText}`;
}

function openWhatsApp(messageText) {
  const url = buildWhatsAppUrl(messageText);
  window.open(url, "_blank");
}

// Genera el mensaje de WhatsApp para un producto individual
function getSingleProductMessage(product) {
  return `Hola Autopartes Perú, quiero comprar/cotizar esta pieza:

🔩 *Producto:* ${product.name}
🔢 *Número de parte:* ${product.partNumber}
🏷️ *Código OEM:* ${product.oemEquivalent || "Consultar"}
🚗 *Vehículo:* ${product.compatibility}
🏭 *Marca del Repuesto:* ${product.partBrand}

¿Tienen disponibilidad en almacén y cuál es el precio para entrega inmediata?`;
}

// ==========================================
// RENDERIZADO DEL CATÁLOGO
// ==========================================
function renderCategoriesTabs() {
  const tabsContainer = document.getElementById("categoryTabs");
  if (!tabsContainer) return;

  tabsContainer.innerHTML = CATEGORIES.map(cat => `
    <button class="category-tab ${currentFilters.category === cat.id ? 'active' : ''}" 
            data-category="${cat.id}">
      <i class="${cat.icon}"></i>
      <span>${cat.name}</span>
    </button>
  `).join("");
}

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const countEl = document.getElementById("resultsCount");
  const activeFilterInfo = document.getElementById("activeFilterInfo");
  if (!grid) return;

  // Filtrado
  const filtered = PRODUCTS_DATA.filter(prod => {
    // Categoría
    if (currentFilters.category !== "todos" && prod.category !== currentFilters.category) {
      return false;
    }
    // Marca de auto
    if (currentFilters.brand !== "Todos" && prod.vehicleBrand !== currentFilters.brand) {
      return false;
    }
    // Búsqueda por texto (Nombre, SKU, OEM, compatibilidad)
    if (currentFilters.searchQuery.trim() !== "") {
      const q = currentFilters.searchQuery.toLowerCase();
      const matchName = prod.name.toLowerCase().includes(q);
      const matchPart = prod.partNumber.toLowerCase().includes(q);
      const matchOem = prod.oemEquivalent.toLowerCase().includes(q);
      const matchCompat = prod.compatibility.toLowerCase().includes(q);
      const matchBrand = prod.partBrand.toLowerCase().includes(q);
      if (!matchName && !matchPart && !matchOem && !matchCompat && !matchBrand) {
        return false;
      }
    }
    return true;
  });

  // Contador de resultados
  if (countEl) {
    countEl.textContent = `${filtered.length} repuesto${filtered.length === 1 ? '' : 's'} disponible${filtered.length === 1 ? '' : 's'}`;
  }

  // Info de filtro activo
  if (activeFilterInfo) {
    let filterTexts = [];
    if (currentFilters.category !== "todos") {
      const catObj = CATEGORIES.find(c => c.id === currentFilters.category);
      if (catObj) filterTexts.push(`Categoría: ${catObj.name}`);
    }
    if (currentFilters.brand !== "Todos") {
      filterTexts.push(`Vehículo: ${currentFilters.brand}`);
    }
    if (currentFilters.searchQuery.trim() !== "") {
      filterTexts.push(`Búsqueda: "${currentFilters.searchQuery}"`);
    }

    if (filterTexts.length > 0) {
      activeFilterInfo.innerHTML = `
        <span>Filtros activos:</span>
        ${filterTexts.map(t => `<span class="active-filter-badge">${t}</span>`).join("")}
        <button class="btn-reset-filters" id="btnResetFilters">
          <i class="fa-solid fa-xmark"></i> Limpiar
        </button>
      `;
      document.getElementById("btnResetFilters")?.addEventListener("click", resetAllFilters);
    } else {
      activeFilterInfo.innerHTML = "";
    }
  }

  // Si no hay productos
  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="catalog-empty">
        <i class="fa-solid fa-wrench"></i>
        <h3>No encontramos ese repuesto en el catálogo</h3>
        <p>No te preocupes, contamos con más de 10,000 números de parte en almacén central. Escríbenos directamente a WhatsApp con el repuesto o código que buscas y te lo cotizamos al instante.</p>
        <button class="btn-primary-wa" onclick="openWhatsApp('Hola Autopartes Perú, estoy buscando un repuesto que no vi en la web. Mi consulta es: ${encodeURIComponent(currentFilters.searchQuery || 'repuestos')}')">
          <i class="fa-brands fa-whatsapp"></i> Consultar por WhatsApp
        </button>
      </div>
    `;
    return;
  }

  // Renderizar tarjetas
  grid.innerHTML = filtered.map(prod => `
    <article class="product-card" data-id="${prod.id}">
      <div class="product-image-container">
        <div class="product-badges">
          <span class="badge-stock">
            <i class="fa-solid fa-circle-check"></i> Stock Disponible
          </span>
          <span class="badge-brand">${prod.vehicleBrand}</span>
        </div>

        <img src="${prod.image}" 
             alt="${prod.name}" 
             class="product-image" 
             loading="lazy"
             onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=700&q=80';" />

        <button class="btn-quick-view" onclick="openProductModal(${prod.id})" title="Ver ficha técnica">
          <i class="fa-solid fa-eye"></i>
        </button>
      </div>

      <div class="product-body">
        <div class="product-meta">
          <span class="product-category-name">${prod.categoryLabel}</span>
        </div>

        <div class="part-number-badge" title="Número de Parte">
          <i class="fa-solid fa-barcode"></i> N° Parte: ${prod.partNumber}
        </div>

        <h3 class="product-title" title="${prod.name}">
          ${prod.name}
        </h3>

        <div class="product-compatibility" title="Compatibilidad">
          <i class="fa-solid fa-car-side"></i>
          <span>${prod.compatibility}</span>
        </div>

        <div class="product-origin">
          <i class="fa-solid fa-shield-halved"></i>
          <span>${prod.partBrand}</span>
        </div>

        <div class="quote-notice">
          <i class="fa-solid fa-tag"></i> Cotización inmediata por WhatsApp
        </div>

        <div class="product-actions">
          <button class="btn-card-wa" onclick="quoteSingleProduct(${prod.id})">
            <i class="fa-brands fa-whatsapp"></i> Cotizar por WhatsApp
          </button>
          
          <div class="card-action-subrow">
            <button class="btn-card-details" onclick="openProductModal(${prod.id})">
              <i class="fa-solid fa-circle-info"></i> Ficha Técnica
            </button>
            <button class="btn-card-add" onclick="addToQuoteList(${prod.id})">
              <i class="fa-solid fa-plus"></i> Añadir a Lista
            </button>
          </div>
        </div>
      </div>
    </article>
  `).join("");
}

// ==========================================
// COTIZACIÓN INDIVIDUAL & MODAL
// ==========================================
function quoteSingleProduct(productId) {
  const prod = PRODUCTS_DATA.find(p => p.id === productId);
  if (!prod) return;
  const msg = getSingleProductMessage(prod);
  openWhatsApp(msg);
}

function openProductModal(productId) {
  const prod = PRODUCTS_DATA.find(p => p.id === productId);
  if (!prod) return;

  const modal = document.getElementById("productModal");
  const modalContent = document.getElementById("modalContent");
  if (!modal || !modalContent) return;

  let specsRows = "";
  if (prod.specs) {
    for (const [key, value] of Object.entries(prod.specs)) {
      specsRows += `
        <tr>
          <td>${key}:</td>
          <td><strong>${value}</strong></td>
        </tr>
      `;
    }
  }

  modalContent.innerHTML = `
    <div class="modal-grid">
      <div class="modal-image-wrapper">
        <img src="${prod.image}" alt="${prod.name}" class="modal-image" 
             onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=700&q=80';" />
      </div>
      <div class="modal-info-col">
        <div class="modal-badge-group">
          <span class="badge-stock"><i class="fa-solid fa-circle-check"></i> ${prod.stock}</span>
          <span class="badge-brand">${prod.vehicleBrand}</span>
          <span class="badge-brand" style="background:#0284C7">${prod.origin}</span>
        </div>

        <h2 class="modal-title">${prod.name}</h2>

        <div class="modal-part-box">
          <div class="modal-part-item">
            <span>N° de Parte Fabricante:</span>
            <strong>${prod.partNumber}</strong>
          </div>
          <div class="modal-part-item">
            <span>Código OEM Reemplazo:</span>
            <strong>${prod.oemEquivalent || "Directo OEM"}</strong>
          </div>
        </div>

        <p class="modal-desc">${prod.description}</p>

        <table class="modal-specs-table">
          <tbody>
            <tr>
              <td>Vehículo Compatible:</td>
              <td><strong>${prod.compatibility}</strong></td>
            </tr>
            <tr>
              <td>Marca del Repuesto:</td>
              <td><strong>${prod.partBrand}</strong></td>
            </tr>
            <tr>
              <td>Estado:</td>
              <td><strong>${prod.condition}</strong></td>
            </tr>
            ${specsRows}
          </tbody>
        </table>

        <div class="modal-actions">
          <button class="btn-card-wa" style="flex:1; padding:0.9rem;" onclick="quoteSingleProduct(${prod.id})">
            <i class="fa-brands fa-whatsapp"></i> Cotizar este Repuesto por WhatsApp
          </button>
          <button class="btn-outline-catalog" style="color:var(--color-primary); border-color:var(--color-border);" onclick="addToQuoteList(${prod.id})">
            <i class="fa-solid fa-plus"></i> Añadir
          </button>
        </div>
      </div>
    </div>
  `;

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeProductModal() {
  const modal = document.getElementById("productModal");
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
}

// ==========================================
// LISTA DE COTIZACIÓN MÚLTIPLE (CARRITO)
// ==========================================
function addToQuoteList(productId) {
  const prod = PRODUCTS_DATA.find(p => p.id === productId);
  if (!prod) return;

  const existing = quoteList.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    quoteList.push({
      id: prod.id,
      name: prod.name,
      partNumber: prod.partNumber,
      brand: prod.vehicleBrand,
      image: prod.image,
      qty: 1
    });
  }

  saveQuoteList();
  updateQuoteBadge();
  showToast(`✅ "${prod.name}" añadido a tu lista de cotización`);
}

function removeFromQuoteList(productId) {
  quoteList = quoteList.filter(item => item.id !== productId);
  saveQuoteList();
  updateQuoteBadge();
  renderQuoteDrawer();
}

function changeItemQty(productId, delta) {
  const item = quoteList.find(p => p.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    removeFromQuoteList(productId);
    return;
  }
  saveQuoteList();
  renderQuoteDrawer();
}

function clearQuoteList() {
  quoteList = [];
  saveQuoteList();
  updateQuoteBadge();
  renderQuoteDrawer();
}

function saveQuoteList() {
  localStorage.setItem("autopartes_quote_list", JSON.stringify(quoteList));
}

function updateQuoteBadge() {
  const totalItems = quoteList.reduce((acc, curr) => acc + curr.qty, 0);
  const badge = document.getElementById("quoteCartCount");
  if (badge) {
    badge.textContent = totalItems;
    badge.classList.add("bounce");
    setTimeout(() => badge.classList.remove("bounce"), 300);
  }
}

function openQuoteDrawer() {
  renderQuoteDrawer();
  const drawer = document.getElementById("quoteDrawer");
  const overlay = document.getElementById("drawerOverlay");
  if (drawer && overlay) {
    drawer.classList.add("active");
    overlay.classList.add("active");
    document.body.style.overflow = "hidden";
  }
}

function closeQuoteDrawer() {
  const drawer = document.getElementById("quoteDrawer");
  const overlay = document.getElementById("drawerOverlay");
  if (drawer && overlay) {
    drawer.classList.remove("active");
    overlay.classList.remove("active");
    document.body.style.overflow = "";
  }
}

function renderQuoteDrawer() {
  const container = document.getElementById("quoteDrawerItems");
  const footerBtn = document.getElementById("btnSendAllWa");
  if (!container) return;

  if (quoteList.length === 0) {
    container.innerHTML = `
      <div class="drawer-empty">
        <i class="fa-solid fa-basket-shopping"></i>
        <h4>Tu lista de cotización está vacía</h4>
        <p>Navega por nuestro catálogo y añade los repuestos que necesitas para cotizarlos todos juntos en un solo mensaje de WhatsApp.</p>
      </div>
    `;
    if (footerBtn) footerBtn.style.display = "none";
    return;
  }

  if (footerBtn) footerBtn.style.display = "flex";

  container.innerHTML = `
    <div class="quote-items-list">
      ${quoteList.map(item => `
        <div class="quote-item-card">
          <img src="${item.image}" alt="${item.name}" class="quote-item-img" 
               onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=700&q=80';" />
          <div class="quote-item-details">
            <h5 class="quote-item-title">${item.name}</h5>
            <div class="quote-item-sku">N° Parte: ${item.partNumber}</div>
            <div class="quote-item-qty">
              <button class="btn-qty" onclick="changeItemQty(${item.id}, -1)">-</button>
              <span class="qty-val">${item.qty}</span>
              <button class="btn-qty" onclick="changeItemQty(${item.id}, 1)">+</button>
            </div>
          </div>
          <button class="btn-remove-item" onclick="removeFromQuoteList(${item.id})" title="Eliminar">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      `).join("")}
    </div>
  `;
}

function sendAllQuoteToWhatsApp() {
  if (quoteList.length === 0) return;

  let message = `Hola Autopartes Perú, deseo cotizar la siguiente lista de repuestos:\n\n`;
  quoteList.forEach((item, index) => {
    message += `${index + 1}) *${item.name}*\n   • N° de Parte: ${item.partNumber}\n   • Cantidad: ${item.qty} unidad(es)\n\n`;
  });
  message += `¿Tienen disponibilidad en almacén Lima y cuánto es el total con despacho a mi ciudad?`;

  openWhatsApp(message);
}

// ==========================================
// TOAST NOTIFICATIONS
// ==========================================
function showToast(text) {
  let toast = document.getElementById("toastNotification");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toastNotification";
    toast.className = "toast-box";
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${text}</span>`;
  toast.classList.add("active");
  setTimeout(() => {
    toast.classList.remove("active");
  }, 2800);
}

// ==========================================
// EVENT LISTENERS & FILTROS
// ==========================================
function setupEventListeners() {
  // Búsqueda en Cabecera
  const headerSearch = document.getElementById("headerSearchInput");
  const clearHeaderSearch = document.getElementById("clearHeaderSearch");
  if (headerSearch) {
    headerSearch.addEventListener("input", (e) => {
      const val = e.target.value;
      currentFilters.searchQuery = val;
      if (clearHeaderSearch) {
        clearHeaderSearch.classList.toggle("active", val.length > 0);
      }
      // Sincronizar con el input del catálogo
      const catalogSearch = document.getElementById("catalogSearchInput");
      if (catalogSearch) catalogSearch.value = val;
      renderProducts();
    });

    clearHeaderSearch?.addEventListener("click", () => {
      headerSearch.value = "";
      currentFilters.searchQuery = "";
      clearHeaderSearch.classList.remove("active");
      const catalogSearch = document.getElementById("catalogSearchInput");
      if (catalogSearch) catalogSearch.value = "";
      renderProducts();
    });
  }

  // Búsqueda en el Catálogo
  const catalogSearch = document.getElementById("catalogSearchInput");
  if (catalogSearch) {
    catalogSearch.addEventListener("input", (e) => {
      const val = e.target.value;
      currentFilters.searchQuery = val;
      if (headerSearch) headerSearch.value = val;
      renderProducts();
    });
  }

  // Filtro de Marcas
  const brandPills = document.querySelectorAll(".brand-pill");
  brandPills.forEach(pill => {
    pill.addEventListener("click", () => {
      brandPills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      currentFilters.brand = pill.getAttribute("data-brand") || "Todos";
      renderProducts();
    });
  });

  // Filtro de Categorías (Delegación de eventos)
  const tabsContainer = document.getElementById("categoryTabs");
  if (tabsContainer) {
    tabsContainer.addEventListener("click", (e) => {
      const btn = e.target.closest(".category-tab");
      if (!btn) return;
      document.querySelectorAll(".category-tab").forEach(t => t.classList.remove("active"));
      btn.classList.add("active");
      currentFilters.category = btn.getAttribute("data-category") || "todos";
      renderProducts();
    });
  }

  // Clic en tarjetas de categorías de la sección superior
  const categoryCards = document.querySelectorAll(".category-card");
  categoryCards.forEach(card => {
    card.addEventListener("click", () => {
      const catId = card.getAttribute("data-category");
      if (!catId) return;
      currentFilters.category = catId;
      renderCategoriesTabs();
      renderProducts();
      // Scroll suave a catálogo
      document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  // Buscador Rápido del Hero (Vehicle Finder)
  const heroFinderForm = document.getElementById("heroFinderForm");
  if (heroFinderForm) {
    heroFinderForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const brandVal = document.getElementById("finderBrand")?.value || "Todos";
      const catVal = document.getElementById("finderCategory")?.value || "todos";
      const queryVal = document.getElementById("finderQuery")?.value || "";

      currentFilters.brand = brandVal;
      currentFilters.category = catVal;
      currentFilters.searchQuery = queryVal;

      // Actualizar píldoras de marca
      brandPills.forEach(p => {
        p.classList.toggle("active", p.getAttribute("data-brand") === brandVal);
      });

      renderCategoriesTabs();
      renderProducts();

      document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
    });
  }

  // Formulario Cotiza con tu VIN / Chasis
  const vinForm = document.getElementById("vinQuoteForm");
  if (vinForm) {
    vinForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const brand = document.getElementById("vinBrand")?.value || "";
      const model = document.getElementById("vinModel")?.value || "";
      const year = document.getElementById("vinYear")?.value || "";
      const vinNumber = document.getElementById("vinCode")?.value || "";
      const partsNeeded = document.getElementById("vinParts")?.value || "";
      const city = document.getElementById("vinCity")?.value || "Lima";

      const message = `Hola Autopartes Perú, deseo cotizar repuestos con mi N° de VIN / Chasis:

🚗 *Vehículo:* ${brand} ${model} (Año: ${year})
🔑 *N° de Chasis / VIN:* ${vinNumber}
📍 *Destino:* ${city}
🔩 *Repuestos que necesito:*
${partsNeeded}

Por favor verifiquen con su sistema si tienen stock exacto compatible con mi número de chasis. ¡Gracias!`;

      openWhatsApp(message);
    });
  }

  // Botón Carrito de Cotización en Header
  document.getElementById("btnOpenQuoteCart")?.addEventListener("click", openQuoteDrawer);
  document.getElementById("btnCloseDrawer")?.addEventListener("click", closeQuoteDrawer);
  document.getElementById("drawerOverlay")?.addEventListener("click", closeQuoteDrawer);
  document.getElementById("btnSendAllWa")?.addEventListener("click", sendAllQuoteToWhatsApp);
  document.getElementById("btnClearCart")?.addEventListener("click", clearQuoteList);

  // Modal Cerrar
  document.getElementById("btnCloseModal")?.addEventListener("click", closeProductModal);
  document.getElementById("productModal")?.addEventListener("click", (e) => {
    if (e.target.id === "productModal") closeProductModal();
  });

  // Menú Móvil
  const btnToggle = document.getElementById("btnMobileToggle");
  const navMenu = document.getElementById("navMenu");
  if (btnToggle && navMenu) {
    btnToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });

    document.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
      });
    });
  }

  // Cerrar Popup flotante de WhatsApp
  document.getElementById("closeWaPopup")?.addEventListener("click", (e) => {
    e.stopPropagation();
    const popup = document.getElementById("waFloatingPopup");
    if (popup) popup.style.display = "none";
  });
}

function resetAllFilters() {
  currentFilters = {
    searchQuery: "",
    category: "todos",
    brand: "Todos"
  };

  const headerSearch = document.getElementById("headerSearchInput");
  if (headerSearch) headerSearch.value = "";
  const catalogSearch = document.getElementById("catalogSearchInput");
  if (catalogSearch) catalogSearch.value = "";

  document.querySelectorAll(".brand-pill").forEach(p => {
    p.classList.toggle("active", p.getAttribute("data-brand") === "Todos");
  });

  renderCategoriesTabs();
  renderProducts();
}

// ==========================================
// FAQ ACCORDION
// ==========================================
function setupFaqAccordion() {
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(item => {
    const questionBtn = item.querySelector(".faq-question");
    questionBtn?.addEventListener("click", () => {
      const isActive = item.classList.contains("active");
      // Cerrar los demás
      faqItems.forEach(other => other.classList.remove("active"));
      if (!isActive) {
        item.classList.add("active");
      }
    });
  });
}
