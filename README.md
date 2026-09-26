# 🚗 AUTOPARTES PERÚ (autopartes-peru.com)

Tienda virtual y catálogo web profesional de autopartes y repuestos automotrices para el mercado peruano. Diseñada específicamente para funcionar al 100% en **GitHub Pages** (código estático HTML5, CSS3, JavaScript puro sin dependencias de compilación ni bases de datos complejas) con conexión directa a **WhatsApp (+51 973 060 599)** para cotizaciones inmediatas sin pasarelas de pago.

---

## 🌟 Características Principales del Sitio

1. **Catálogo de Repuestos sin Precios:**
   - Cumple con el estándar de comercialización de autopartes en Perú (como RTG Repuestos e IPS Autopartes), donde los repuestos se cotizan directamente según disponibilidad de marcas y compatibilidad OEM.
2. **Botón de WhatsApp en Cada Producto:**
   - Cada tarjeta de producto cuenta con el botón **"Cotizar por WhatsApp"**, el cual abre automáticamente una conversación con tu número (+51 973 060 599) con un mensaje precargado que incluye:
     - Nombre del repuesto
     - Número de parte (SKU, por ejemplo `21121-TY401`)
     - Código OEM
     - Vehículo compatible
     - Marca del fabricante
3. **Botón Flotante de WhatsApp (Inferior Derecha):**
   - Siempre visible en la esquina inferior derecha con animación de pulso y ventana emergente de asistencia para consultas rápidas.
4. **Lista de Cotización Múltiple (Carrito de Cotización):**
   - El cliente puede añadir 2, 3 o más repuestos a su lista y presionar **"Enviar Lista Completa a WhatsApp"** para cotizar todo su pedido en un solo mensaje estructurado.
5. **Cotización con N° de VIN / Chasis:**
   - Sección con formulario interactivo para que clientes o mecánicos ingresen el N° de Chasis (17 caracteres de la Tarjeta de Propiedad) y envíen la consulta de compatibilidad por WhatsApp.
6. **Buscador y Filtros en Tiempo Real:**
   - Búsqueda instantánea por número de parte (ejem: `21121`), nombre de repuesto, modelo de auto o categoría.
   - Píldoras de filtro por marcas de vehículos (Toyota, Nissan, Hyundai, Kia, Chevrolet, Suzuki, Mitsubishi).
   - Filtro por categorías (Frenos, Suspensión, Motor, Embrague, Eléctrico, Filtros, Carrocería).
7. **Identidad Visual y Logotipo Automotriz:**
   - Logo vectorial SVG profesional (`assets/images/logo.svg`) con escudo de velocidad, engranaje y tipografía industrial de alta resolución.
   - Paleta de colores automotriz: Azul medianoche / grafito (`#0F172A`), rojo deportivo (`#E63946`) y verde oficial de WhatsApp (`#25D366`).
8. **Compatibilidad con GitHub Pages:**
   - Incluye archivo `CNAME` configurado para `autopartes-peru.com`.

---

## 📁 Estructura del Proyecto

```text
├── index.html               # Página web principal completa
├── CNAME                    # Archivo de dominio personalizado para GitHub Pages (autopartes-peru.com)
├── README.md                # Esta guía de uso y configuración
└── assets/
    ├── css/
    │   └── styles.css       # Estilos visuales modernos y responsive (móvil y PC)
    ├── js/
    │   ├── products.js      # Base de datos de repuestos (24 piezas iniciales)
    │   └── main.js          # Lógica interactiva, filtros, carrito y WhatsApp
    └── images/
        ├── logo.svg         # Logotipo principal vectorial de Autopartes Perú
        └── favicon.svg      # Ícono para la pestaña del navegador
```

---

## 🚀 Cómo Subir la Página a GitHub Pages

Sigue estos sencillos pasos para publicar tu página gratis en GitHub Pages:

### Paso 1: Crear un repositorio en GitHub
1. Ingresa a tu cuenta de [GitHub](https://github.com) y crea un nuevo repositorio público (por ejemplo, con el nombre `autopartes-peru`).
2. No marques la casilla "Add a README file" (ya lo tenemos creado aquí).

### Paso 2: Subir los archivos desde tu computadora
Abre una terminal (PowerShell o Git Bash) en la carpeta del proyecto y ejecuta:

```bash
git init
git add .
git commit -m "Lanzamiento tienda virtual Autopartes Perú"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/autopartes-peru.git
git push -u origin main
```
*(Reemplaza `TU_USUARIO` por tu nombre de usuario en GitHub).*

### Paso 3: Activar GitHub Pages en el repositorio
1. En GitHub, ve a la pestaña **Settings** (Configuración) de tu repositorio.
2. En el menú lateral izquierdo, haz clic en **Pages**.
3. En la sección **Build and deployment > Branch**:
   - Selecciona la rama: `main`
   - Carpeta: `/ (root)`
   - Haz clic en **Save** (Guardar).
4. En unos minutos, tu página estará activa en `https://TU_USUARIO.github.io/autopartes-peru/`.

---

## 🌐 Cómo Conectar tu Dominio `autopartes-peru.com`

Dado que ya creamos el archivo `CNAME` con el contenido `autopartes-peru.com`, solo debes configurar los registros DNS en el panel donde compraste tu dominio (GoDaddy, Namecheap, DonWeb, Hostinger, etc.):

### Registros DNS a agregar en tu proveedor de dominio:

1. **4 Registros de tipo `A` (para el dominio principal `autopartes-peru.com`):**
   - Nombre / Host: `@` (o déjalo en blanco según tu registrador)
   - Valor / Dirección IP:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`

2. **1 Registro de tipo `CNAME` (para la versión con `www`):**
   - Nombre / Host: `www`
   - Valor / Destino: `TU_USUARIO.github.io.` *(con punto al final o sin él según el panel)*

3. **Activar HTTPS en GitHub:**
   - En **Settings > Pages** de tu repositorio en GitHub, verifica que en **Custom domain** aparezca `autopartes-peru.com`.
   - Marca la casilla **"Enforce HTTPS"** (para que tenga certificado SSL y candado verde de seguridad gratuito).

---

## ✏️ Cómo Cambiar los Datos Ficticios por los Reales

Puedes abrir los archivos con cualquier editor de texto o código (VS Code, Bloc de notas, etc.):

### 1. Dirección, Teléfono Fijo, Correo, Horarios y RUC:
Abre el archivo [index.html](file:///c:/Users/HP/Downloads/pagina%20web%20nuevo/index.html) y busca la sección del pie de página (Línea ~360 en adelante):
- **Dirección física:** Cambia `Av. Iquitos 1420, La Victoria, Lima - Perú` por tu dirección real.
- **Teléfono central:** Cambia `(01) 424-8900` por tu número fijo o déjalo solo con WhatsApp.
- **RUC:** Cambia `20601234567` por el RUC de tu empresa o negocio.
- **Correo:** Cambia `ventas@autopartes-peru.com` por tu correo corporativo real.
- **Horario:** Modifica el horario de atención según corresponda.

> *Nota:* En el código HTML dejamos etiquetas visuales `<span class="ficticio-badge">Dato Ficticio</span>` para que los ubiques con facilidad. Cuando pongas tus datos reales, puedes borrar esas pequeñas etiquetas.

### 2. Número de WhatsApp:
Tu número de WhatsApp (`+51 973 060 599` / `51973060599`) ya se encuentra configurado en todos los botones y enlaces del sitio:
- Si en el futuro deseas cambiar de número, solo debes editar la variable `whatsappNumber` en la línea 13 del archivo [assets/js/main.js](file:///c:/Users/HP/Downloads/pagina%20web%20nuevo/assets/js/main.js).

### 3. Agregar o Modificar Productos y Repuestos:
Abre el archivo [assets/js/products.js](file:///c:/Users/HP/Downloads/pagina%20web%20nuevo/assets/js/products.js). Cada producto tiene esta estructura simple:

```javascript
{
  id: 1,
  name: "Pastillas de Freno Delanteras Cerámica Premium",
  partNumber: "21121-TY401",                   // Tu número de parte o SKU
  oemEquivalent: "04465-0K260",                // Código de fabricante original
  category: "frenos",                          // frenos, suspension, motor, embrague, electrico, filtros, iluminacion
  categoryLabel: "Sistema de Frenos",
  vehicleBrand: "Toyota",                      // Toyota, Nissan, Hyundai, Kia, Chevrolet, Suzuki, Mitsubishi...
  compatibility: "Toyota Hilux (2012 - 2023)",
  partBrand: "Akebono (Made in Japan)",
  origin: "Japón",
  condition: "Nuevo / 100% Original Sellado",
  stock: "Disponible en Almacén Lima",
  image: "https://tudominio.com/foto.jpg",     // Enlace de la foto o ruta local
  description: "Descripción detallada del repuesto...",
  specs: {
    "Posición": "Delantera",
    "Material": "Cerámico"
  }
}
```
Puedes copiar y pegar este bloque para añadir cuantos repuestos desees; la página los listará y filtrará automáticamente sin necesidad de tocar el HTML.
