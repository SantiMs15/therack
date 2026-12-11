# Colección por marca Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Página `/coleccion/<slug>/` por marca con prendas en stock, enfocada en compra (prendas y filtros primero), y la ficha `/marca/<slug>/` reorientada a búsquedas informativas.

**Architecture:** Página Astro estática nueva que reutiliza `RejillaProductos` (filtros + orden en el navegador), `Migas`, `fichaCategoria`/`fichaMigas` y `preguntasMarca`. La lógica de títulos, metas y qué marcas tienen colección vive en `src/lib/colecciones.ts` con tests Vitest. El sitemap la recoge solo (filtra por `noindex`).

**Tech Stack:** Astro 5, TypeScript, Zod, Vitest.

**Spec:** `docs/superpowers/specs/2026-12-11-coleccion-marca-design.md`

## Global Constraints

- Colección solo para marcas con ≥1 prenda en `productos` (stock). Sin stock no se genera (404, fuera del sitemap).
- Títulos ≤ 60 caracteres sin el nombre de la tienda (el layout lo añade si cabe). Metas ≤ 155.
- Colección = transaccional ("Compra…", "en Colombia"); ficha de marca = informativa (sin "Compra").
- Usar `nombreBusqueda(marca)` en títulos y metas (Polo Ralph Lauren, Fear of God Essentials).
- Vocabulario colombiano; nada de escasez ("casi no se ve en Colombia" prohibido).
- Comentarios en el estilo del repo: español sin tildes, explican el porqué.

## Review Focus

- Prenda unisex (`tambienEn`): en la colección con filtro Género = Mujer debe aparecer igual que en `/catalogo/mujer/`. Test en Task 3 (atributo `data-genero` de la tarjeta unisex incluye ambos géneros o no se excluye).
- Colaboración (marca como array, ej. Aimé Leon Dore × New Balance): sale en la colección de las dos marcas que tengan entrada en el archivo. Test en Task 1 (`marcasConColeccion`).
- Marca con prendas pero sin ficha (Market Studios, Represent…): colección con título "<Marca> en Colombia: ropa original" y meta armada sin propuesta; ficha de marca con título de archivo. Test en Tasks 1 y 2.
- Desplegable de género en la colección NO debe navegar a `/catalogo/<genero>/` (perdería la marca). Verificación en Task 3.
- `nombreBusqueda` largo ("Fear of God Essentials") no debe pasar de 60 en ningún título. Test en Tasks 1 y 2.

---

### Task 1: Lógica de colecciones

**Files:**
- Create: `src/lib/colecciones.ts`
- Test: `src/lib/colecciones.test.ts`

**Interfaces:**
- Consumes: `nombreBusqueda(marca)`, `enumerar`, `tiposDe`, `deMarca` (existentes en `src/lib/marcas.ts` y `src/lib/catalogo.ts`), `VENTA` de `src/config`.
- Produces:
  - `marcasConColeccion(marcas: readonly Marca[], productos: readonly Producto[]): Marca[]`
  - `tituloColeccion(marca: Marca): string`
  - `descripcionColeccion(marca: Marca, prendas: readonly Producto[]): string`
  - `rutaColeccion(slug: string): string` → `/coleccion/${slug}/`

- [ ] **Step 1: Tests que fallan** en `src/lib/colecciones.test.ts`, con los datos reales (`marcas`, `productos`):
  - `marcasConColeccion` incluye `nude-project` y `tommy-hilfiger`, excluye `calvin-klein` y `new-era` (sin stock); una prenda colaboración cuenta para las dos marcas si ambas están en el archivo.
  - `tituloColeccion(nude-project)` === `'Nude Project en Colombia: ropa original'`; `tituloColeccion(essentials)` === `'Fear of God Essentials en Colombia: ropa original'`; para toda marca, `length <= 60`.
  - `descripcionColeccion` usa `ficha.descripcionBuscador` si existe (Eme Studios devuelve exactamente ese texto); si no, empieza por `Compra <nombreBusqueda> original en Colombia` y nombra los tipos; siempre `<= 155`.
  - `rutaColeccion('nude-project')` === `'/coleccion/nude-project/'`.
- [ ] **Step 2: Correr** `npx vitest run src/lib/colecciones.test.ts` → FAIL (módulo no existe).
- [ ] **Step 3: Implementar** en `src/lib/colecciones.ts`. `descripcionColeccion` sigue el patrón de `descripcionMarca` actual (opciones de larga a corta, se queda la primera que cabe), con inicio `Compra ${nombre} original en Colombia:` + tipos + cierre de envío.
- [ ] **Step 4: Correr** el test → PASS.
- [ ] **Step 5: Commit** `feat(coleccion): logica de titulos y marcas con coleccion`.

### Task 2: Ficha de marca informativa

**Files:**
- Modify: `src/lib/marcas.ts` (`tituloMarca`, `descripcionMarca`, `preguntasMarca`)
- Modify: `src/data/schema.ts` (comentario de `descripcionBuscador`: ahora es la meta de la colección)
- Test: `src/lib/marcas.test.ts`

**Interfaces:**
- Produces: `tituloMarca(marca: Marca): string`, `descripcionMarca(marca: Marca, prendas: readonly Producto[]): string` (mismas firmas), `preguntasMarca(marca, prendas, rejilla: 'arriba' | 'abajo' = 'abajo')`.

- [ ] **Step 1: Tests que fallan:**
  - Con ficha: `tituloMarca` es la primera que cabe en 60 de `${n}: historia y por qué la trajimos a Colombia`, `${n}: historia y por qué la trajimos`, `${n}: historia de la marca` (n = `nombreBusqueda`). Nude Project → la primera; Fear of God Essentials → la segunda.
  - Sin ficha: `${marca.nombre}: archivo de marcas`.
  - `descripcionMarca` con ficha no contiene "Compra" ni devuelve `descripcionBuscador`; empieza por `ficha.propuesta` y añade `Origen: ${lugarDe(ficha)}, ${ficha.fundacion}.` si cabe en 155.
  - `preguntasMarca(..., 'arriba')` dice "aquí arriba" en la respuesta de disponibilidad; por defecto "aquí abajo".
- [ ] **Step 2: Correr** `npx vitest run src/lib/marcas.test.ts` → FAIL.
- [ ] **Step 3: Implementar** los cambios. Sin ficha ni prendas se mantiene la frase actual de `descripcionMarca` (`… en el archivo de marcas de …`).
- [ ] **Step 4: Correr** toda la suite `npx vitest run` → PASS (ajustar tests de llms/otros que dependan del título viejo solo si fallan por eso).
- [ ] **Step 5: Commit** `feat(marca): ficha de marca con titulo y meta informativos`.

### Task 3: Rejilla con género que filtra

**Files:**
- Modify: `src/components/RejillaProductos.astro`

**Interfaces:**
- Produces: prop nueva `generoFiltra?: boolean` (default `false`). Con `true`, el desplegable de género usa `generosDe(productos)` (las de la página, no el catálogo) **sin `href`**, y `FiltrosProductos` no recibe `hrefTodos` que navegue: el género filtra en el navegador como el tipo.

- [ ] **Step 1:** Leer `Desplegable.astro` (`navega = Boolean(hrefTodos)`) y `FiltrosProductos.astro`; pasar `hrefTodos` solo cuando el género navega (añadir prop `generoNavega` a `FiltrosProductos`, default `true`).
- [ ] **Step 2:** Comprobar cómo se pinta `data-genero` en una prenda con `tambienEn` y que `pasa()` la deja pasar con filtro Mujer; si no, la tarjeta unisex debe llevar los dos géneros (lista separada por espacios, igual que `data-marca`) y el script de filtros comprobar pertenencia. Añadir test en `src/lib/filtros.test.ts` (o el existente que cubra `pasa`) para tarjeta con `genero` múltiple si cambia el tipo.
- [ ] **Step 3: Verificar** `npm run build` sin errores y que `/catalogo/hombre/` sigue navegando (HTML del desplegable de género con enlaces).
- [ ] **Step 4: Commit** `feat(rejilla): genero que filtra en paginas de coleccion`.

### Task 4: Página de colección

**Files:**
- Create: `src/pages/coleccion/[slug].astro`

**Interfaces:**
- Consumes: Task 1 (`marcasConColeccion`, `tituloColeccion`, `descripcionColeccion`, `rutaColeccion`), Task 2 (`preguntasMarca(..., 'arriba')`), Task 3 (`generoFiltra`), `deMarca`, `fichaCategoria`, `fichaMigas`, `serializar`, `Migas`, `comprobarMarcas`.

Contenido, en este orden (spec):
1. `Migas`: Inicio › Archivo de marcas (`/marca/`) › `<Marca>` (sin enlace) + JSON-LD BreadcrumbList.
2. `<h1>`: `${marca.nombre} en Colombia`; debajo `N prendas · Original con etiquetas · Envío gratis` (N = tarjetas de `tarjetasEnOrden(prendas)`, "prenda" en singular si 1; "Envío gratis" solo si `VENTA.envio.costo === 0`).
3. `<RejillaProductos productos={prendas} ordenable generoFiltra marcaPagina={marca.nombre} />`.
4. Si hay agotadas: `<h2>Agotadas por ahora</h2>` + rejilla sin filtros.
5. Bloque de marca: `ficha.propuesta` (si hay ficha) + enlace `Conoce la historia de ${marca.nombre}` → `/marca/<slug>/`.
6. FAQ: `preguntasMarca(marca, prendas, 'arriba')`, mismo marcado que en `/marca/[slug].astro`.
7. JSON-LD `fichaCategoria({ nombre: h1, descripcion, url: canonical, urls })`.
8. `Layout` con `titulo={tituloColeccion(marca)}`, `descripcion={descripcionColeccion(marca, prendas)}`, imagen para compartir = portada de la marca si tiene, si no la primera foto de la rejilla (mismo `getImage` 1200x630 que la ficha de marca).

- [ ] **Step 1: Implementar** la página. Estilos: reutilizar clases de `/catalogo/` y de la sección de preguntas de `/marca/`; cabecera compacta (sin portada a todo el ancho).
- [ ] **Step 2: Verificar** `npm run build`; existen `dist/coleccion/nude-project/index.html` y `dist/coleccion/tommy-hilfiger/index.html`; NO existe `dist/coleccion/calvin-klein/`; `<title>` = "Nude Project en Colombia: ropa original | The Rack store" (o sin tienda si no cabe); `dist/sitemap-0.xml` contiene `/coleccion/nude-project/`.
- [ ] **Step 3: Verificar** en `npm run preview` (abrir `/coleccion/nude-project/`): prendas visibles sin hacer scroll en escritorio, filtro Prenda y Género filtran sin cambiar de URL de página.
- [ ] **Step 4: Commit** `feat(coleccion): pagina de coleccion por marca`.

### Task 5: Enlaces hacia la colección

**Files:**
- Modify: `src/pages/marca/[slug].astro` (botón arriba)
- Modify: `src/pages/producto/[slug]/[color].astro:212-215` (miga/enlace de marca)
- Modify: `src/lib/llms.ts` (+ `src/lib/llms.test.ts`)

**Interfaces:**
- Consumes: Task 1 (`marcasConColeccion`, `rutaColeccion`).

- [ ] **Step 1: Test que falla** en `llms.test.ts`: en "Marcas con prendas disponibles" el enlace de cada marca va a `/coleccion/<slug>/`; el de "Archivo de marcas, sin prendas" sigue a `/marca/<slug>/`.
- [ ] **Step 2: Correr** → FAIL. **Step 3:** cambiar `llms.ts`. **Step 4:** → PASS.
- [ ] **Step 5:** Ficha de marca: si la marca tiene colección, enlace-botón `Ver la colección (N prendas)` bajo la propuesta (encima de "Por qué trajimos…").
- [ ] **Step 6:** Ficha de producto: `marcasConPagina` apunta a `rutaColeccion(slug)` si esa marca tiene colección, si no a `/marca/<slug>/` (decisión del builder anotada en la spec: es el "Más de <marca>" de la spec, vía migas).
- [ ] **Step 7: Verificar** `npx vitest run` y `npm run build` OK; en `dist/producto/nude-project-soho-tee/*/index.html` la miga de marca enlaza `/coleccion/nude-project/`.
- [ ] **Step 8: Commit** `feat(coleccion): enlaces desde marca, producto y llms.txt`.
