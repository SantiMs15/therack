/**
 * La pagina de coleccion de cada marca (/coleccion/<slug>/): la que vende,
 * con las prendas primero. La de historia sigue en /marca/<slug>/.
 *
 * Aqui solo viven los textos y la regla de cuando existe; la pagina los
 * pinta. Corre en el BUILD, igual que marcas.ts.
 */
import { marcasDeProducto, type Marca, type Producto } from '../data/schema'
import { VENTA } from '../config'
import { enumerar, seVende, tiposDe } from './catalogo'
import { slugMarca } from './filtros'
import { resumir } from './formato'
import { LIMITE_DESCRIPCION, nombreBusqueda } from './marcas'

/**
 * Las marcas que tienen coleccion: las que tienen al menos una prenda en
 * stock, con la misma regla que llms.txt (seVende: algun color disponible).
 * Una coleccion vacia seria una pagina sin nada que comprar, y sin stock la
 * marca se queda solo con su pagina de historia.
 *
 * Una colaboracion cuenta para cada una de sus marcas.
 */
export function marcasConColeccion(
  marcas: readonly Marca[],
  productos: readonly Producto[]
): Marca[] {
  const conStock = new Set(
    productos.filter(seVende).flatMap((p) => marcasDeProducto(p).map(slugMarca))
  )
  return marcas.filter((marca) => conStock.has(marca.slug))
}

/**
 * El titulo de la coleccion, sin el nombre de la tienda: lo anade el layout
 * si cabe en 60. "ropa original" es lo que busca quien compra: la duda
 * habitual con marcas extranjeras es si son de verdad.
 */
export function tituloColeccion(marca: Marca): string {
  return `${nombreBusqueda(marca)} en Colombia: ropa original`
}

/**
 * La meta description de la coleccion. Es de compra ("Compra ... en
 * Colombia"), a diferencia de la de la pagina de marca, que cuenta la
 * historia.
 *
 * Si la ficha trae una descripcion pensada para el buscador, esa manda. Si no,
 * se arma con los tipos de prenda y el envio, de la mas completa a la mas
 * escueta: se queda la primera que cabe, y el envio es lo primero en caer.
 * "Envío gratis" solo si la config lo sostiene, con la misma condicion que la
 * cabecera de la coleccion: con envio pagado se dice solo que llega a todo el
 * pais.
 */
export function descripcionColeccion(marca: Marca, prendas: readonly Producto[]): string {
  if (marca.ficha?.descripcionBuscador && prendas.length > 0) return marca.ficha.descripcionBuscador

  const nombre = nombreBusqueda(marca)
  const tipos = tiposDe(prendas).map((t) => t.etiqueta.toLowerCase())
  const compra = `Compra ${nombre} original en Colombia`
  const inicio = tipos.length ? `${compra}: ${enumerar(tipos)}.` : `${compra}.`
  const envio = VENTA.envio.costo === 0 ? 'Envío gratis' : 'Envío'
  const largo = ` ${envio} a toda Colombia en ${VENTA.entrega.minimo} a ${VENTA.entrega.maximo} días.`
  const corto = ` ${envio} a toda Colombia.`

  const opciones = [inicio + largo, inicio + corto, inicio]
  return opciones.find((o) => o.length <= LIMITE_DESCRIPCION) ?? resumir(inicio, LIMITE_DESCRIPCION)
}

/** La ruta de la coleccion de una marca, con la barra final del sitio. */
export function rutaColeccion(slug: string): string {
  return `/coleccion/${slug}/`
}

// Vive en marcas.ts (las preguntas la usan y marcas.ts no puede importar de
// aqui sin un ciclo); se reexporta para que las paginas sigan igual.
export { textoPrendas } from './marcas'

