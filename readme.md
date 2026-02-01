SharyShop es la pagina web -- catalogo de manualidades de "Charito Sanabria", Emprendedora de manualidades como accesorios, bisuteria, pulseras miyuki, entre otros.

Objetivo
Crear un catálogo e-commerce profesional para SharyShop que replica la estructura y diseño de Tayrona Accesorios, especializado en venta de manualidades: pulseras Miyuki, accesorios, bisutería y otros.

Información de Negocio

Emprendedora: Charito Sanabria
Tienda: SharyShop
Productos principales: Pulseras Miyuki, accesorios, bisutería, manualidades
Tipo: E-commerce B2C con catálogo de productos

Frontend:
  - Next.js 14+ (React moderno)
  - TypeScript
  - Tailwind CSS (diseño)
  - ShadcnUI o Headless UI (componentes)

Backend:
  - Node.js + Express
  - PostgreSQL o MongoDB
  - Prisma ORM

Hosting:
  - Vercel (Frontend)
  - Railway o Render (Backend)
  - Cloudinary (imágenes de productos)

Herramientas:
  - Stripe o PayPal (pagos)
  - SendGrid (emails)


PARTE 3: ESTRUCTURA DE PÁGINAS
1. Homepage (Página Principal)

Header:
  - Logo "SharyShop" (izquierda)
  - Buscador centralizado
  - Iconos: Búsqueda, Cuenta, Favoritos, Carrito (derecha)
  - Redes sociales (Facebook, Instagram, TikTok) - esquina superior
  - Banner de envío gratis para compras > $X

Navegación Principal:
  - NEW ARRIVALS
  - BEST SELLERS
  - COLECCIONES
  - PULSERAS MIYUKI
  - ACCESORIOS
  - BISUTERÍA
  - CONTACTO

Hero Section:
  - Imagen de fondo de alta calidad (productos Miyuki)
  - Texto principal: "Colección [Nombre de colección]"
  - Descripción: "Pequeños cristales de distintos estilos y colores"
  - CTA Button: "Ver Colección"

Featured Products Grid:
  - 3-4 columnas (responsive)
  - Imágenes grandes
  - Nombre del producto
  - Precio
  - Opción de favoritos
  - Opción rápida de carrito


2. Página de Colección/Catálogo
Estructura
Sidebar (Izquierda - 20%):
  - Filtros:
    • Por tipo (Pulsera, Collar, Arete, Anillo)
    • Por género (Hombre, Mujer, Unisex)
    • Por tamaño (5mm, 6mm, 8mm)
    • Por precio (rango dinámico)
    • Por color/material
  - Botón "Limpiar filtros"

Main Content (Derecha - 80%):
  - Título: "Colección Miyuki"
  - Descripción corta del tipo de producto
  - Opciones de vista:
    • Grid view (1, 2, 3, 4 columnas)
    • List view
  - Ordenamiento:
    • Más vendidos
    • Precio: menor a mayor
    • Precio: mayor a menor
    • Nuevos
    • A-Z
    • Z-A
  
  - Grid de productos (3-4 columnas por defecto):
    • Imagen del producto (hover: zoom)
    • Nombre
    • Precio
    • Opciones de color (pequeños cuadrados de color)
    • Botón "Agregar a carrito" (amarillo destacado)
    • Icono de favoritos (corazón)
    • Badge "Oferta" si aplica

  - Paginación o "Cargar más"

3. Página de Producto (Detail)

Layout: 2 columnas (imagen izq, info derecha)

Galería de Imágenes (Izquierda):
  - Imagen grande principal
  - Zoom al pasar mouse
  - Thumbnails debajo para cambiar imagen
  - Botón de compartir en redes

Información del Producto (Derecha):
  - Nombre del producto
  - Rating de estrellas + número de reseñas
  - Precio
  - Stock disponible
  - Descripción detallada
  - Especificaciones (material, tamaño, colores)
  - Selector de variantes (color, tamaño)
  - Cantidad (selector +/-)
  - Botón "Agregar al carrito" (verde/amarillo)
  - Botón "Agregar a favoritos"
  - Botón "Compartir"
  - Información de envío
  - Garantía/Política de devolución

Sección Inferior:
  - Detalles técnicos (tabla)
  - Reseñas de clientes
  - Productos relacionados (carousel)

4. Carrito de Compras
Vista en modal/lateral:
  - Título "Tu carrito"
  - Subtotal calculado automáticamente
  - Resumen de envío gratis (si aplica)
  - Total
  - Botón "Ir al checkout" (destacado)
  - Botón "Continuar comprando"

Vista full page (si se expande):
  - Lista completa de items
  - Cantidad editable por producto
  - Opción de eliminar item
  - Resumen de costos
  - Código de descuento
  - Botón checkout


5. Página de Checkout

Pasos:
  1. Información de envío
     - Nombre, dirección, teléfono
     - Opciones de envío (estándar, express)
  
  2. Método de pago
     - Tarjeta de crédito
     - PayPal
     - Transferencia bancaria (opcional)
  
  3. Revisión de orden
     - Resumen de productos
     - Total final
     - Términos y condiciones
  
  4. Confirmación
     - Número de orden
     - Email de confirmación

PARTE 4: DISEÑO UI/UX (Basado en Tayrona)
Principal:
  - Color corporativo principal: Verde oscuro #1a472a (similar a Tayrona)
  - Alternativa moderna: Púrpura #6B21A8 (similar a Milbby)
  - Blanco: #FFFFFF
  - Gris claro: #F3F4F6
  - Gris oscuro: #374151

Acentos:
  - CTA primary: Verde/Púrpura
  - Warning/Descuento: Amarillo #FCD34D
  - Error: Rojo #EF4444
  - Success: Verde #10B981


Tipografía
Fuentes recomendadas:
  - Headings: Inter, Poppins (moderna, limpia)
  - Body: Inter, Roboto (legible, profesional)
  - Tamaños:
    • H1: 48px (hero)
    • H2: 36px (títulos sección)
    • H3: 24px (subtítulos)
    • Body: 16px (texto normal)
    • Small: 14px (descripciones)

Componentes Clave


    Botones:
  - Primary (verde/púrpura): "Agregar al carrito", "Ir a checkout"
  - Secondary (outline): "Ver más"
  - Tertiary (ghost): "Limpiar filtros"
  - Size: Large (40px), Medium (36px), Small (32px)

Cards de Producto:
  - Sombra sutil en hover
  - Transición suave (300ms)
  - Overlay en imagen al hover

Inputs:
  - Border redondeado (8px)
  - Focus state visible
  - Label flotante (opcional)

Modales:
  - Background oscuro (50% opacity)
  - Animación de entrada suave
  - Botón de cerrar visible



PARTE 5: FUNCIONALIDADES CRÍTICAS
Carrito de Compras

 Agregar/quitar productos
 Actualizar cantidades
 Persistencia en localStorage
 Cálculo automático de totales
 Validación de stock

Sistema de Filtros

 Filtros combinables (múltiples selecciones)
 URL parameters para compartir búsquedas filtradas
 Contador de resultados
 Opción de limpiar filtros

Búsqueda

 Búsqueda por nombre de producto
 Búsqueda por marca/tipo
 Autocompletado con sugerencias
 Resultados en tiempo real

Gestión de Usuarios

 Registro/Login
 Perfil de usuario
 Historial de órdenes
 Dirección guardada
 Favoritos/Wishlist

Catálogo Dinámico

 Admin panel para agregar productos
 Upload de imágenes
 Gestión de categorías
 Inventario/Stock
 Precios y descuentos

Optimización

 Imágenes optimizadas (WebP, lazy loading)
 Caché de productos
 Mobile responsive
 Accesibilidad (WCAG 2.1)
 SEO (meta tags, sitemap, etc.)




 