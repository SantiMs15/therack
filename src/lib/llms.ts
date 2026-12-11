/**
 * /llms.txt: el sitio contado para los buscadores con IA (llmstxt.org).
 *
 * Un Markdown corto en la raiz: quien es la tienda, como se compra y enlaces
 * a lo que vale la pena leer. Se arma desde los mismos datos que pintan las
 * paginas -- catalogo, archivo de marcas y condiciones de venta --, asi que
 * una prenda nueva o una rebaja llegan aqui con el siguiente build, sin una
 * segunda lista que mantener a mano.
 *
 * Solo enlaza lo que se puede indexar: una marca sin ficha ni prendas pide
 * noindex en su pagina, y aqui tampoco sale.
 */
import { CONFIG, INSTAGRAM_URL, VENTA } from '../config'
import {
  ETIQUETAS_CATEGORIA,
  ETIQUETAS_TIPO_UNA,
  precioDe,
  type Categoria,
  type Marca,
  type Producto,
} from '../data/schema'
import { deMarca, enumerar, prendasDeCategoria, tiposDe } from './catalogo'
import { formatearPrecio, parrafos, resumir } from './formato'
import { rutaColeccion } from './colecciones'
import { marcaBusquedaDe, nombreBusqueda } from './marcas'

interface Entrada {
  productos: readonly Producto[]
  marcas: readonly Marca[]
  sitio: URL | string
}

const CATEGORIAS = Object.keys(ETIQUETAS_CATEGORIA) as Categoria[]

/** Una linea de lista en el formato de llmstxt.org: `- [nombre](url): nota`. */
function enlace(nombre: string, url: string, nota?: string): string {
  return `- [${nombre}](${url})${nota ? `: ${nota}` : ''}`
}

/** "Buzo Tommy Hilfiger Quarter-Zip Sweater": tipo, marca como se busca y modelo. */
function nombrePrenda(producto: Producto, marcas: readonly Marca[]): string {
  const tipo = ETIQUETAS_TIPO_UNA[producto.tipo]
  const marca = marcaBusquedaDe(producto, marcas)
  const modelo = producto.nombre
    .split(' ')
    .filter((palabra) => palabra.toLowerCase() !== tipo.toLowerCase())
    .join(' ')
  const tipoDelante = marca?.toLowerCase().startsWith(tipo.toLowerCase() + ' ') ? '' : tipo
  return [tipoDelante, marca, modelo].filter(Boolean).join(' ')
}

/**
 * Los precios de una prenda: uno si todos los colores cuestan lo mismo, el
 * rango si no. Solo de los colores que se pueden pedir.
 */
function precioPrenda(producto: Producto): string {
  const precios = producto.variantes.filter((v) => v.disponible).map((v) => precioDe(producto, v))
  const minimo = Math.min(...precios)
  const maximo = Math.max(...precios)
  return minimo === maximo
    ? formatearPrecio(minimo)
    : `${formatearPrecio(minimo)} a ${formatearPrecio(maximo)}`
}

export function llmsTxt({ productos, marcas, sitio }: Entrada): string {
  const url = (ruta: string) => new URL(ruta, sitio).href
  const enVenta = productos.filter((p) => p.variantes.some((v) => v.disponible))
  // Separadas: la propuesta de una marca habla de todo lo que hace, y un
  // buscador con IA recomendaba aqui tenis que la tienda no tiene.
  const conPrendas = marcas.filter((m) => deMarca(enVenta, m.slug).length > 0)
  const sinPrendas = marcas.filter(
    (m) => !conPrendas.includes(m) && (m.ficha || deMarca(productos, m.slug).length > 0)
  )

  const envio =
    VENTA.envio.costo === 0
      ? `Envío gratis a toda Colombia, en ${VENTA.entrega.minimo} a ${VENTA.entrega.maximo} días.`
      : `Envío a toda Colombia en ${VENTA.entrega.minimo} a ${VENTA.entrega.maximo} días.`

  const lineas: string[] = [
    `# ${CONFIG.nombre}`,
    '',
    `> Tienda online de ropa de marca original en Colombia, con base en ${CONFIG.ciudad}. ` +
      'Trae ropa de marcas extranjeras: original, nueva y con etiquetas. ' +
      envio,
    '',
    '## Cómo se compra',
    '',
    '- Solo online: no hay tienda física.',
    `- El pedido se hace por WhatsApp (${CONFIG.telefono}) desde el botón de cada prenda, o por Instagram (@${CONFIG.instagram}).`,
    `- Pago: ${VENTA.pago.texto.toLowerCase()}.`,
    `- Precios en pesos colombianos (${VENTA.moneda}).`,
    `- Devoluciones con reembolso hasta ${VENTA.devoluciones.dias} días después de recibir la prenda. ` +
      `Lo que está en rebaja es venta final, salvo el derecho de retracto (${VENTA.retracto.diasHabiles} días hábiles) y la garantía.`,
    '',
    '## Secciones',
    '',
    enlace('Prendas', url('/'), 'el catálogo completo'),
    enlace('Editor’s Picks', url('/editors-picks/'), 'la selección de la casa'),
    ...CATEGORIAS.filter((c) => prendasDeCategoria(productos, c).length > 0).map((c) =>
      enlace(ETIQUETAS_CATEGORIA[c], url(`/catalogo/${c}/`))
    ),
    enlace('Archivo de marcas', url('/marca/'), 'de dónde viene cada marca y por qué la trajimos'),
    enlace('Quiénes somos, envíos y pagos', url('/tienda/')),
    enlace('Política de devoluciones', url('/devoluciones/')),
    '',
    '## Prendas disponibles',
    '',
    ...enVenta.map((producto) => {
      const colores = producto.variantes.filter((v) => v.disponible)
      const nota = [
        precioPrenda(producto),
        `${colores.length > 1 ? 'Colores' : 'Color'} ${enumerar(colores.map((v) => v.color.toLowerCase()))}`,
        resumir(parrafos(producto.descripcion)[0]!, 140),
      ].join('. ')
      return enlace(
        nombrePrenda(producto, marcas),
        url(`/producto/${producto.slug}/${colores[0]!.slug}/`),
        nota
      )
    }),
    '',
    '## Marcas con prendas disponibles',
    '',
    ...conPrendas.map((marca) => {
      const tipos = tiposDe(deMarca(enVenta, marca.slug)).map((t) => t.etiqueta.toLowerCase())
      // A la coleccion, no a la historia: es la pagina donde se compra, y
      // estas marcas tienen prendas. El archivo de abajo si va a /marca/.
      return enlace(
        nombreBusqueda(marca),
        url(rutaColeccion(marca.slug)),
        [marca.ficha?.propuesta, `Disponible hoy: ${enumerar(tipos)}.`].filter(Boolean).join(' ')
      )
    }),
    '',
    ...(sinPrendas.length
      ? [
          '## Archivo de marcas, sin prendas disponibles hoy',
          '',
          ...sinPrendas.map((marca) =>
            enlace(nombreBusqueda(marca), url(`/marca/${marca.slug}/`), marca.ficha?.propuesta)
          ),
          '',
        ]
      : []),
    '## Optional',
    '',
    enlace('Instagram', INSTAGRAM_URL),
    enlace('Sitemap', url('/sitemap-index.xml')),
    '',
  ]
  return lineas.join('\n')
}
