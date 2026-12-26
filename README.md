# Monte Carlo — Heladería artesanal (demo comercial)

Experiencia digital mobile-first para heladería: link principal estilo Linktree, carta interactiva,
formatos y precios, promociones y pedidos por WhatsApp con carrito.

> **Demo comercial.** Sin base de datos, backend ni autenticación. Todo funciona en el navegador con datos
> de ejemplo; el carrito se guarda en `localStorage`. Precios, contacto y fotos son ilustrativos.

## Stack
Next.js (App Router) · React · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide.

## Qué editar
Todo lo editable está en **`data/config.ts`**:

| Qué | Dónde |
| --- | --- |
| Nombre, frase, logo, WhatsApp, Instagram, dirección, horarios | `business` |
| Costo de envío, envío gratis, demoras | `delivery` |
| **Todos los precios** | `PRICES` |
| Límite de gustos por formato (1/4 = 2, 1/2 = 3, 1 kg = 4…) | `FLAVOR_LIMITS` |
| Gustos (nombre, descripción, categoría, foto) | `flavors` |
| Formatos / presentaciones | `presentations` |
| Promociones (y categorías permitidas) | `promotions` |

- **WhatsApp:** `business.whatsapp` es un placeholder. Reemplazar por el número real, solo dígitos con código de país (ej. `5491123456789`).
- **Logo:** reemplazar `public/logo.svg` y `app/icon.svg` (favicon) por el logo real.
- **Fotos:** cada `image` acepta un ID de Unsplash o una ruta local (`/fotos/dulce-de-leche.jpg` dentro de `public/`).
- **Aviso de demo:** `business.showDemoNotice = false` lo oculta.

## Estructura
```
app/        layout (SEO, Open Graph, fuentes), página e ícono
sections/   Link principal, Carta, Delivery/Formatos, Promociones, Nosotros
components/ Carrito, selector de gustos, header, toasts, splash, etc.
data/       config.ts — archivo central
hooks/      estado del carrito (useStore) y utilidades de UI
lib/        tipos, formato de precios, lógica de pedido y mensaje de WhatsApp
styles/     estilos globales y tema
```

## Desarrollo
```bash
npm install
npm run dev
```
