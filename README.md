# Querido Niño Dios ✶

Carta de Navidad 2026 con la lista de regalos. Primero aparece un sobre que se abre con el scroll, luego una carta que se escribe sola y después cada regalo con foto, talla, color, precio y link a la tienda.

## Editar la carta

Todo el contenido está en **`src/data.js`**:

- `letter`: el texto de la carta, la despedida, la firma y la P. D.
- `chapters`: las secciones (pijamas, ropa, proteína, perfume, accesorios).
- `gifts`: cada regalo, con talla, color, precio, nota escrita a mano y link.

Las fotos están en `public/img/` en formato WebP (`nombre.webp` y `nombre-sm.webp`).

## Probarla en local

```bash
npm install
```

```bash
npm run dev
```

## Publicarla en Vercel

1. Entra a [vercel.com/new](https://vercel.com/new) e importa este repositorio de GitHub.
2. Vercel detecta Vite solo: `npm run build` y la carpeta `dist`. Dale **Deploy**.
3. Cada `git push` vuelve a publicar la carta automáticamente.

La imagen de vista previa para WhatsApp (`public/og.jpg`) toma el dominio de Vercel sola durante el build. Para un dominio propio, define la variable `SITE_URL` (por ejemplo `https://carta.midominio.com`) en el proyecto de Vercel.

## Hecha con

Vite, GSAP (ScrollTrigger, SplitText, DrawSVG) y Lenis para el scroll suave. Fuentes: Fraunces, Caveat y Mrs Saint Delafield, servidas desde el mismo sitio.
