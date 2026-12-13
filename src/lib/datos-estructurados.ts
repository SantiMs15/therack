/**
 * La ficha en JSON-LD que se incrusta en cada pagina de producto.
 *
 * Es lo que deja que un resultado de busqueda muestre precio, disponibilidad
 * y envio en vez de solo texto. Vive aqui y no en el .astro para poder
 * probarlo: son datos que van a un tercero, no se ven en la pagina, y nadie
 * se entera de que estan mal hasta que Google los rechaza.
 *
 * Solo se declara lo que se sostiene. Un dato inventado en una ficha
 * estructurada es peor que la ausencia del dato.
 */
import {
  marcasDeProducto,
  precioAnteriorDe,
  precioDe,
  tallasDe,
  tallasDisponibles,
  type FichaMarca,
  type Producto,
  type Variante,
} from '../data/schema'
import { CONFIG, INSTAGRAM_URL, TRANSPORTE, VENTA } from '../config'

export interface DatosFicha {
  producto: Producto
  variante: Variante
  /** URL canonica de la ficha, absoluta y con barra final. */
  url: string
  /** Fotos de la variante, absolutas. */
  imagenes: string[]
}

/**
 * La politica de devoluciones, igual en cada ficha y en la de la tienda.
 *
 * Google la lee de las dos: en la tienda vale para todo el sitio, y en cada
 * oferta es lo que deja que el resultado diga "Devoluciones en 30 dias" junto
 * al precio. Escrita dos veces acabaria diciendo dos plazos distintos.
 *
 * Una prenda del sale es venta final, pero no "sin devolucion": el retracto
 * de la Ley 1480 sigue valiendo. Declarar MerchantReturnNotPermitted seria
 * prometer menos de lo que la ley da, asi que va el plazo del retracto.
 */
export function politicaDevoluciones({
  sitio,
  enRebaja = false,
}: {
  /** Cualquier URL absoluta del sitio: de ella sale el enlace a la politica. */
  sitio: string
  enRebaja?: boolean
}) {
  const dias = enRebaja ? diasCalendarioRetracto() : VENTA.devoluciones.dias
  return {
    '@type': 'MerchantReturnPolicy',
    applicableCountry: VENTA.pais,
    returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
    merchantReturnDays: dias,
    // Sin estos dos, Search Console marca la politica como incompleta. La
    // prenda vuelve por mensajeria y ese envio lo paga el cliente, que es lo
    // que dice /devoluciones.
    returnMethod: 'https://schema.org/ReturnByMail',
    returnFees: 'https://schema.org/ReturnFeesCustomerResponsibility',
    refundType: 'https://schema.org/FullRefund',
    merchantReturnLink: new URL('/devoluciones/', sitio).href,
  }
}

/**
 * El schema cuenta en dias calendario y el retracto en habiles. Cinco habiles
 * nunca son menos de siete calendario (un fin de semana en medio), asi que
 * siete es lo que se sostiene siempre sin prometer de mas.
 */
function diasCalendarioRetracto() {
  return VENTA.retracto.diasHabiles + 2
}

/**
 * La marca para el schema. En una colaboracion va solo la primera: Brand
 * admite un nombre, y la que firma primero es la que vende la prenda.
 */
function marcaSchema(producto: Producto) {
  const [primera] = marcasDeProducto(producto)
  return primera ? { brand: { '@type': 'Brand', name: primera } } : {}
}

/** Un color de una prenda, sin @context: va suelto o dentro de un grupo. */
function productoVariante({ producto, variante, url, imagenes }: DatosFicha) {
  // Agotado es tanto la variante marcada como tal como la que se quedo sin
  // ninguna talla pedible: por fuera es lo mismo, no se puede comprar.
  const tallas = tallasDisponibles(producto, variante)
  const hayStock = variante.disponible && tallas.length > 0
  // El codigo de barras es de UNA talla, y este Product las junta todas: solo
  // se sostiene si hay una sola. El resto va en el feed, que separa por talla.
  const todas = tallasDe(producto, variante)
  const gtin = todas.length === 1 ? todas[0]!.gtin : undefined

  return {
    '@type': 'Product',
    name: `${producto.nombre} - ${variante.color}`,
    description: producto.descripcion,
    image: imagenes,
    color: variante.color,
    size: tallas.map((t) => t.talla),
    // Google pide un identificador unico por producto. No hay codigos
    // internos, asi que sirve el par slug+color: identifica una pieza
    // concreta, es unico por construccion y no cambia con el tiempo.
    sku: `${producto.slug}-${variante.slug}`,
    ...(gtin ? { gtin } : {}),
    ...(variante.mpn ? { mpn: variante.mpn } : {}),
    ...marcaSchema(producto),
    offers: {
      '@type': 'Offer',
      url,
      priceCurrency: VENTA.moneda,
      price: precioDe(producto, variante),
      availability: hayStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      itemCondition: VENTA.condicion,
      seller: { '@type': 'Organization', name: CONFIG.nombre },
      acceptedPaymentMethod: VENTA.pago.schema,
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingRate: {
          '@type': 'MonetaryAmount',
          value: VENTA.envio.costo,
          currency: VENTA.moneda,
        },
        shippingDestination: {
          '@type': 'DefinedRegion',
          addressCountry: VENTA.pais,
        },
        // Google suma handlingTime + transitTime para dar el total, asi que
        // el transporte es lo que queda tras la preparacion (ver TRANSPORTE).
        deliveryTime: {
          '@type': 'ShippingDeliveryTime',
          handlingTime: {
            '@type': 'QuantitativeValue',
            minValue: VENTA.preparacion.minimo,
            maxValue: VENTA.preparacion.maximo,
            unitCode: 'DAY',
          },
          transitTime: {
            '@type': 'QuantitativeValue',
            minValue: TRANSPORTE.minimo,
            maxValue: TRANSPORTE.maximo,
            unitCode: 'DAY',
          },
        },
      },
      hasMerchantReturnPolicy: politicaDevoluciones({
        sitio: url,
        enRebaja: precioAnteriorDe(producto, variante) !== undefined,
      }),
    },
  }
}

export function fichaProducto(datos: DatosFicha) {
  return { '@context': 'https://schema.org', ...productoVariante(datos) }
}

/**
 * Los otros colores de un grupo, en corto: nombre, foto, color, precio y si
 * se puede pedir, con la URL de su pagina.
 *
 * La foto es obligatoria en cuanto hay oferta: con precio, el Product cuenta
 * como ficha de comercio (Merchant listing) y sin `image` sale como error.
 *
 * Google acepta un color de otra pagina con solo la URL, pero otros lectores
 * (Semrush, entre ellos) toman cada Product por separado y lo marcan como
 * incompleto sin `name` ni `offers`. Con esto pasa en los dos. La ficha
 * entera -- fotos, tallas, envio, devoluciones -- sigue estando solo en la
 * pagina de cada color.
 */
function resumenVariante(
  producto: Producto,
  variante: Variante,
  url: string,
  imagenes: readonly string[]
) {
  const hayStock = variante.disponible && tallasDisponibles(producto, variante).length > 0
  return {
    '@type': 'Product',
    name: `${producto.nombre} - ${variante.color}`,
    url,
    image: imagenes,
    color: variante.color,
    sku: `${producto.slug}-${variante.slug}`,
    inProductGroupWithID: producto.slug,
    offers: {
      '@type': 'Offer',
      url,
      priceCurrency: VENTA.moneda,
      price: precioDe(producto, variante),
      availability: hayStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    },
  }
}

/**
 * La ficha de una prenda con varios colores.
 *
 * Con un Product suelto por pagina, Google veia dos prendas casi iguales
 * compitiendo entre si. El grupo le dice que son colores de la misma: el
 * color de esta pagina va completo, y los otros solo con su URL, que es como
 * Google documenta los grupos repartidos en varias paginas -- cada una
 * declara entera su variante y enlaza las demas.
 */
export function fichaGrupo(
  datos: DatosFicha & {
    /** URL absoluta de cada color, en el orden del catalogo. */
    urlDe: (variante: Variante) => string
    /** URLs absolutas de las fotos de cada color: basta con la de portada. */
    imagenesDe: (variante: Variante) => readonly string[]
  }
) {
  const { producto, variante, urlDe, imagenesDe } = datos
  return {
    '@context': 'https://schema.org',
    '@type': 'ProductGroup',
    name: producto.nombre,
    description: producto.descripcion,
    productGroupID: producto.slug,
    variesBy: ['https://schema.org/color'],
    ...marcaSchema(producto),
    hasVariant: producto.variantes.map((v) =>
      v.slug === variante.slug
        ? { ...productoVariante(datos), inProductGroupWithID: producto.slug }
        : resumenVariante(producto, v, urlDe(v), imagenesDe(v))
    ),
  }
}

/**
 * Serializa la ficha para meterla en un <script>.
 *
 * Escapar el `<` corta cualquier "</script>" que llegara dentro de un dato y
 * cerrara la etiqueta antes de tiempo. Hoy el catalogo es de confianza, pero
 * esto no depende de que siga siendolo.
 */
export function serializar(ficha: unknown): string {
  return JSON.stringify(ficha).replace(/</g, '\\u003c')
}

/**
 * La ficha de una pagina de catalogo.
 *
 * Dice dos cosas que el HTML solo no deja claras: que esta pagina es un
 * LISTADO y no un articulo, y cuales son las fichas que lista. Sin esto,
 * /catalogo/hombre es para un buscador una pagina con un titulo y un monton
 * de enlaces, indistinguible de un blog.
 *
 * Cada entrada es solo la URL de su ficha, que es el formato que Google pide
 * cuando cada elemento tiene pagina propia: los datos de la prenda ya estan
 * alli, en su Product, y repetirlos aqui solo abre la puerta a que las dos
 * copias digan cosas distintas.
 *
 * El ORDEN importa: tiene que ser el mismo que se ve al entrar. Por eso las
 * tarjetas llegan ya ordenadas desde `tarjetasEnOrden`, la misma funcion que
 * usa la rejilla.
 */
export function fichaCategoria({
  nombre,
  descripcion,
  url,
  urls,
}: {
  nombre: string
  descripcion: string
  /** Canonica de la pagina de catalogo, absoluta. */
  url: string
  /** Fichas que lista, absolutas y en el orden en que se ven. */
  urls: readonly string[]
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: nombre,
    description: descripcion,
    url,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: urls.length,
      itemListElement: urls.map((u, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: u,
      })),
    },
  }
}

/** Un escalon del camino. El ultimo no lleva ruta: ya se esta ahi. */
export interface Miga {
  nombre: string
  /**
   * Ruta del sitio, con barra final. RELATIVA a proposito: es lo que va en el
   * href que se pinta, y una absoluta ahi mandaria al dominio de produccion
   * desde el servidor de desarrollo. La absoluta que pide el schema la arma
   * `fichaMigas`, que es quien sabe cual es el sitio.
   */
  ruta?: string
  /**
   * Hermanos del escalon, que se pintan a su lado: las otras marcas de una
   * colaboracion. Solo se ven -- el JSON-LD es una cadena y lleva solo el
   * primero --, pero sin ellos la segunda marca no tendria enlace en la ficha.
   */
  junto?: { nombre: string; ruta: string }[]
}

/**
 * El camino hasta la pagina, en JSON-LD.
 *
 * Es lo que cambia la linea gris de un resultado de busqueda: en vez de la
 * URL cruda, "therackstore.shop > Hombre > Classic Printed Crew Neck". Se
 * lee mejor y dice donde cae la pagina dentro de la tienda antes de entrar.
 *
 * El ultimo escalon va sin `item` a proposito: es la pagina donde ya se esta,
 * y es asi como Google documenta que se marca el final del camino.
 *
 * La lista la arma quien pinta la pagina, no este modulo: las mismas migas
 * alimentan el rastro que se ve y este JSON, y tenerlas en un solo sitio es
 * lo que evita que digan cosas distintas.
 */
export function fichaMigas(migas: readonly Miga[], sitio: string | URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: migas.map((miga, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: miga.nombre,
      ...(miga.ruta ? { item: new URL(miga.ruta, sitio).href } : {}),
    })),
  }
}

/**
 * La ficha de la tienda, para la portada.
 *
 * `OnlineStore` y no `LocalBusiness`: no hay local, y declarar un negocio
 * fisico sin direccion ni horario de puerta es pedirle a Google que la ponga
 * en un mapa donde no esta. El dia que abra un local, este es el tipo que
 * hay que cambiar.
 */
export function fichaTienda({ url, logo }: { url: string; logo: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'OnlineStore',
    name: CONFIG.nombre,
    url,
    logo,
    image: logo,
    // Enlaza el sitio con el perfil de Instagram, que es donde esta la
    // actividad de la tienda: es lo que deja a un buscador entender que son
    // el mismo negocio.
    sameAs: [INSTAGRAM_URL],
    hasMerchantReturnPolicy: politicaDevoluciones({ sitio: url }),
    areaServed: { '@type': 'Country', name: 'Colombia' },
    // Sin paymentAccepted: es de LocalBusiness y no existe en OnlineStore,
    // asi que los validadores lo marcan. El medio de pago ya va en cada
    // Offer, como acceptedPaymentMethod.
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: CONFIG.telefono,
      availableLanguage: 'Spanish',
    },
  }
}

/**
 * El sitio, para la portada.
 *
 * Es de donde Google saca el nombre que pinta encima de cada resultado. Sin
 * el, adivinaba a partir del dominio y salia "therackstore". Los
 * `alternateName` son las formas en que la gente escribe la tienda.
 */
export function fichaSitio({ url }: { url: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: CONFIG.nombre,
    alternateName: ['The Rack', 'therackstore'],
    url,
  }
}

/**
 * La ficha de la pagina de una marca: un listado (CollectionPage) que trata
 * SOBRE una marca (about: Brand).
 *
 * El Brand lleva lo que la ficha cuenta en la pagina -- fundacion,
 * fundadores, origen --, salido de los mismos datos que pintan el texto. Las
 * prendas van como en las paginas de catalogo: solo sus URLs, en el orden en
 * que se ven. Sin prendas no hay ItemList: un listado vacio no lista nada.
 */
export function fichaMarca({
  nombre,
  ficha,
  url,
  imagen,
  lugar,
  urls,
}: {
  nombre: string
  ficha: FichaMarca
  url: string
  /** Foto de portada, absoluta. */
  imagen: string
  /** "Elche, España": el mismo texto que se lee en la pagina. */
  lugar: string
  urls: readonly string[]
}) {
  const fundadores = ficha.fundadores.map((n) => ({ '@type': 'Person', name: n }))
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: nombre,
    description: ficha.propuesta,
    url,
    about: {
      '@type': 'Brand',
      name: nombre,
      description: ficha.propuesta,
      foundingDate: String(ficha.fundacion),
      founder: fundadores.length === 1 ? fundadores[0] : fundadores,
      foundingLocation: { '@type': 'Place', name: lugar },
      image: imagen,
    },
    ...(urls.length
      ? {
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: urls.length,
            itemListElement: urls.map((u, i) => ({ '@type': 'ListItem', position: i + 1, url: u })),
          },
        }
      : {}),
  }
}
