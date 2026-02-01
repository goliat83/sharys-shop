# Copiar y pegar en tu terminal:

claude projects create --name sharyshop-ecommerce

# Luego usar los prompts de la PARTE 7 en orden:
claude ask "Prompt 1: Estructura Frontend Base"
claude ask "Prompt 2: Sistema de Carrito"
claude ask "Prompt 3: Página de Colección"
claude ask "Prompt 4: Página de Detalle"
claude ask "Prompt 5: Sistema de Filtros"
claude ask "Prompt 6: Backend API"
```

### **O usar un único prompt consolidado:**
```
basado en la tmplate tartu y en estas indicaciones  y el readme.md Generar un e-commerce completo para SharyShop (tienda de manualidades y
pulseras Miyuki) basado en Tayrona Accesorios con:

FRONTEND (Angular 17 + TypeScript + Tailwind):
- Homepage con hero y grid de productos
- Página de colecciones con filtros avanzados
- Página de detalle de producto
- Sistema de carrito (localStorage + CartService)
- Búsqueda funcional
- Responsive design
- Paleta: Verde oscuro (#1a472a)

BACKEND (Node.js + Express + MySQL):
- API REST con endpoints para productos, carrito, órdenes
- Validación de stock
- Autenticación JWT
- Modelos Prisma


Entregar código listo para producción con comentarios y documentación.

---


Prompt 1: Estructura Frontend Base
Crear una página web de e-commerce para SharyShop (catálogo de manualidades
y pulseras Miyuki) usando Angular 17 + TypeScript + Tailwind CSS.

Requisitos:
1. Homepage con hero section mostrando colecciones destacadas
2. Barra de navegación con: NEW ARRIVALS, BEST SELLERS, COLECCIONES,
   PULSERAS MIYUKI, ACCESORIOS, BISUTERÍA
3. Componente de búsqueda funcional
4. Grid de productos responsive (3-4 columnas)
5. Iconos en header: búsqueda, cuenta, favoritos, carrito
6. Footer con links y redes sociales (Facebook, Instagram, TikTok)
7. Paleta de colores: Verde oscuro (#1a472a) como principal
8. Responsive design (mobile-first)

Entregar:
- Estructura de componentes Angular
- Pages layout
- Tailwind configuration
- Interfaces TypeScript para productos
Prompt 2: Sistema de Carrito
Implementar sistema completo de carrito de compras para SharyShop con:

Requisitos:
1. Agregar/quitar productos del carrito
2. Actualizar cantidades
3. Validación de stock
4. Persistencia en localStorage
5. Cálculo automático de totales
6. Visualización en modal y página completa
7. Botón de checkout
8. Contador de items en el header

Usar:
- Angular services y RxJS
- TypeScript para type safety
- Tailwind CSS para estilos
- localStorage para persistencia

Entregar:
- CartService reutilizable
- Componentes CartModal y CartPage
- Estado global con BehaviorSubject
Prompt 3: Página de Colección
Crear página de colección/catálogo para SharyShop con:

Requisitos:
1. Sidebar con filtros:
   - Por tipo (Pulsera, Collar, Arete, Anillo)
   - Por género (Hombre, Mujer, Unisex)
   - Por tamaño (5mm, 6mm, 8mm)
   - Por precio (rango slider)
   - Limpiar filtros

2. Main content:
   - Grid responsivo de productos (3-4 columnas)
   - Opciones de vista (grid/list)
   - Ordenamiento (popular, precio, nuevo, A-Z)
   - Paginación
   - Contador de resultados

3. Interactividad:
   - Filtros combinables
   - URL parameters para compartir búsquedas
   - Transiciones suaves

Entregar:
- Página /collections/:slug
- Componentes Filters, ProductGrid, Pagination
- FilterService para manejo de filtros
Prompt 4: Página de Detalle de Producto
Crear página de detalle de producto para SharyShop con:

Requisitos:
1. Layout 2 columnas:
   - Galería de imágenes (izquierda)
   - Información del producto (derecha)

2. Galería:
   - Imagen principal con zoom
   - Thumbnails para cambiar imagen
   - Botón compartir en redes

3. Información:
   - Nombre, rating, precio
   - Stock disponible
   - Descripción detallada
   - Selector de variantes (color, tamaño)
   - Cantidad selector
   - "Agregar al carrito" y "Agregar a favoritos"
   - Detalles técnicos
   - Reseñas
   - Productos relacionados

Entregar:
- Página /products/:id
- Componentes ImageGallery, ProductInfo, RelatedProducts
- Interfaces TypeScript para producto
Prompt 5: Sistema de Filtros Avanzado
Implementar sistema de filtros avanzado para SharyShop:

Requisitos:
1. Filtros múltiples y combinables
2. Persistencia en URL (query parameters)
3. Validación de filtros
4. Reset de filtros
5. Contador de resultados
6. Performance optimizado (debouncing)
7. Integración con backend API

Usar:
- Angular Router
- URL search params
- Angular services y RxJS
- HttpClient + RxJS

Entregar:
- FilterService
- Componente FilterSidebar
- Utilidades para manejo de query params
Prompt 6: Backend API
Crear API REST para SharyShop usando Node.js + Express + MySQL:

Endpoints necesarios:
1. GET /api/products - listar todos los productos
2. GET /api/products/:id - detalle de producto
3. GET /api/categories - listar categorías
4. POST /api/cart - agregar al carrito (validar stock)
5. GET /api/cart/:userId - obtener carrito del usuario
6. DELETE /api/cart/:cartId/:productId - eliminar del carrito
7. POST /api/orders - crear orden
8. GET /api/orders/:userId - órdenes del usuario
9. GET /api/products/search?q=... - búsqueda

Usar:
- Express.js
- Prisma ORM
- MySQL
- Validación con Zod
- JWT para autenticación
- CORS configurado

Entregar:
- Estructura de rutas
- Controladores
- Modelos Prisma
- Middleware de autenticación
