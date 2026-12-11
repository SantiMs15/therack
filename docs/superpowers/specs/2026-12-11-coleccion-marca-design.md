# Colección por marca — diseño

Aprobado por el usuario el 2026-12-11.

## Por qué

Quien ya conoce la marca y busca "nude project colombia" quiere ver la oferta y comprar, no leer la historia primero. Hoy `/marca/<slug>/` empieza por la ficha (curaduría) y las prendas quedan abajo. Referencia: dropstore.com.co/collections/nude-project (productos y filtros primero, texto de marca y FAQ al final).

## Objetivos

- Página de colección por marca enfocada en conversión, indexable, que gane las búsquedas transaccionales ("<marca> colombia", "sudadera <marca>").
- La ficha de marca (`/marca/`) se queda para curaduría, dar a conocer la marca y búsquedas informativas.

## No-objetivos

- Filtros de talla, color o precio (hasta que una marca pase de ~12 prendas).
- Tocar el feed de Merchant o el archivo `/marca/`.

## Anti-objetivos

- Que las dos páginas compitan por la misma búsqueda (canibalización).
- Una colección vacía indexada.

## Enfoques considerados

1. **Repartir búsquedas (elegido):** colección = compra, ficha = informativa. Costo aceptado: las impresiones de "eme studios colombia" migran de la ficha a la colección.
2. Colección noindex solo para tráfico propio: sin riesgo, pero no aparece al buscar la marca, que es el objetivo.
3. Reordenar `/marca/` con prendas primero: descartado porque el usuario quiere conservar la ficha como página de curaduría.

## Diseño

**`/coleccion/<slug>/`** — solo se genera para marcas con al menos una prenda en stock.

- Migas: Inicio › <Marca>. La coleccion cuelga de la tienda, no del archivo de marcas (dos objetivos distintos).
- H1 "<Marca> en Colombia"; línea "N prendas · Original con etiquetas · Envío gratis".
- Filtros y orden del catálogo (`FiltrosProductos`): tipo, género, orden. Sin desplegable de marca.
- Rejilla de prendas en stock; debajo "Agotadas por ahora".
- 2–3 líneas de la marca (propuesta) + enlace "Conoce la historia de <Marca>" → `/marca/<slug>/`.
- FAQ de compra: originalidad, envío, tallas, devoluciones (con `VENTA`/`CONFIG`).
- Título "<nombreBusqueda> en Colombia: ropa original" (el layout añade la tienda si cabe). Meta transaccional: usa `ficha.descripcionBuscador` si existe, si no se arma ("Compra <marca> original en Colombia: <tipos>. Envío gratis…").
- JSON-LD: CollectionPage + ItemList + BreadcrumbList.

**`/marca/<slug>/`** — cambios pequeños:

- Título informativo: "<Marca>: historia y por qué la trajimos a Colombia" (o variante que quepa en 60).
- Meta informativa basada en `ficha.propuesta`, sin "Compra…". `descripcionBuscador` pasa a ser de la colección.
- Botón arriba "Ver la colección (N prendas)" si hay colección.
- La rejilla se queda.

**Enlaces:** en la ficha de producto, "Más de <marca>" → colección (si existe). Sitemap y llms.txt incluyen las colecciones. Menú sin cambios.

## Decisiones del builder

- Nombre de componentes y reparto en `src/lib/`.
- Texto exacto de FAQ y títulos dentro de las reglas de arriba (vocabulario colombiano, sin escasez, nombre original en marcas nicho).
