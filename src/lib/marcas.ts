/**
 * Lo que se deriva del archivo de marcas: titulos, descripciones, el texto de
 * los datos y la galeria de cada pagina.
 *
 * Solo corre en el BUILD, igual que catalogo.ts: importa el schema y con el
 * zod, que no tiene nada que hacer en el navegador.
 */
import type { ImageMetadata } from 'astro'
import { marcasDeProducto, type FichaMarca, type Marca, type Producto } from '../data/schema'
import { CONFIG, VENTA } from '../config'
import { capitalizar, enumerar, seVende, tarjetasEnOrden, tiposDe } from './catalogo'
import { slugMarca } from './filtros'
import { resumir } from './formato'

/**
 * Lo que mide como mucho una meta description antes de que el buscador la
 * corte. La propuesta de una marca mas su origen llenan casi todo el espacio.
 */
export const LIMITE_DESCRIPCION = 155

/** Lo que mide como mucho un titulo, sin el nombre de la tienda. */
const LIMITE_TITULO = 60

/** "Elche, España", o el pais a secas si la ficha no cuenta la ciudad. */
export function lugarDe(ficha: FichaMarca): string {
  return ficha.ciudad ? `${ficha.ciudad}, ${ficha.pais}` : ficha.pais
}

/**
 * El titulo de la ficha de una marca (/marca/<slug>/), sin el nombre de la
 * tienda: lo anade el layout si cabe.
 *
 * Es la pagina informativa: quien busca "<marca> historia" o "que es <marca>".
 * La busqueda de compra ("<marca> en Colombia") la atiende la pagina de
 * coleccion, y dos paginas con el mismo titulo se canibalizan. Con el nombre
 * con que se busca; de las variantes se queda la mas completa que cabe en 60.
 * Sin ficha no hay historia que anunciar y el titulo se queda en el archivo.
 */
export function tituloMarca(marca: Marca): string {
  if (!marca.ficha) return `${marca.nombre}: archivo de marcas`
  const nombre = nombreBusqueda(marca)
  const opciones = [
    `${nombre}: historia y por qué la trajimos a Colombia`,
    `${nombre}: historia y por qué la trajimos`,
    `${nombre}: historia de la marca`,
  ]
  return opciones.find((o) => o.length <= LIMITE_TITULO) ?? opciones[opciones.length - 1]!
}

/**
 * La meta description de la ficha de una marca (/marca/<slug>/).
 *
 * Informativa, sin "Compra": la meta de compra es la de la coleccion
 * (descripcionBuscador, en colecciones.ts). Con ficha parte de la propuesta y
 * anade el origen si cabe; antes que cortar una frase se prefiere no
 * anadirlo. Sin ficha, los tipos de prenda si hay, y una marca sin ficha ni
 * prendas no tiene nada que contar todavia, y lo dice.
 */
export function descripcionMarca(marca: Marca, prendas: readonly Producto[]): string {
  const tipos = tiposDe(prendas).map((t) => t.etiqueta.toLowerCase())
  const { ficha } = marca

  if (ficha) {
    const origen = ` Origen: ${lugarDe(ficha)}, ${ficha.fundacion}.`
    const conOrigen = ficha.propuesta + origen
    return conOrigen.length <= LIMITE_DESCRIPCION
      ? conOrigen
      : resumir(ficha.propuesta, LIMITE_DESCRIPCION)
  }

  const archivo = `en el archivo de marcas de ${CONFIG.nombre}.`
  if (tipos.length === 0) return `${marca.nombre} ${archivo}`
  return resumir(`${marca.nombre}: ${enumerar(tipos)} ${archivo}`, LIMITE_DESCRIPCION)
}

/** Una foto de la galeria, ya resuelta. */
export interface FotoGaleria {
  datos: ImageMetadata
  alt: string
}

/** Cuantas fotos lleva como mucho la galeria armada con las prendas. */
const MAXIMO_GALERIA = 5

/**
 * La galeria de la pagina de una marca.
 *
 * Si la marca declara la suya, esa. Si no, se arma con las fotos de sus
 * prendas, una por color en el orden del catalogo y despues una segunda
 * vuelta, hasta cinco. De cada color va primero la foto con modelo: la
 * galeria es la parte de la pagina que cuenta como se lleva la marca, y para
 * la prenda sola ya estan las tarjetas de abajo.
 *
 * Con menos de dos fotos no hay galeria -- una sola no tiene entre que
 * elegir --, salvo en una marca con ficha: ahi el hueco se llena con la foto
 * de reserva, para que la pagina no se desequilibre mientras llegan las de
 * campaña.
 */
export function galeriaDeMarca(
  marca: Marca,
  prendas: readonly Producto[],
  resolver: (archivo: string, carpeta: 'productos' | 'marcas') => ImageMetadata,
  reserva: FotoGaleria
): FotoGaleria[] {
  if (marca.galeria) {
    return marca.galeria.map((foto) => ({ datos: resolver(foto.archivo, 'marcas'), alt: foto.alt }))
  }

  const colas = prendas.flatMap((producto) =>
    producto.variantes.map((variante) => {
      const fotos = [...variante.imagenes]
      const conModelo = fotos.findIndex((foto) => foto.archivo.includes('-modelo'))
      const portada = fotos.findIndex((foto) => foto.portada)
      const primera = conModelo !== -1 ? conModelo : Math.max(0, portada)
      return [fotos[primera]!, ...fotos.filter((_, i) => i !== primera)]
    })
  )

  const elegidas: FotoGaleria[] = []
  const vueltas = Math.max(0, ...colas.map((cola) => cola.length))
  for (let vuelta = 0; vuelta < vueltas && elegidas.length < MAXIMO_GALERIA; vuelta++) {
    for (const cola of colas) {
      const foto = cola[vuelta]
      if (!foto || elegidas.length >= MAXIMO_GALERIA) continue
      elegidas.push({ datos: resolver(foto.archivo, 'productos'), alt: foto.alt ?? marca.nombre })
    }
  }

  if (elegidas.length >= 2) return elegidas
  return marca.ficha ? Array.from({ length: MAXIMO_GALERIA }, () => reserva) : []
}

/** Como se busca la marca: "Polo Ralph Lauren", "Fear of God Essentials". */
export function nombreBusqueda(marca: Marca): string {
  return marca.ficha?.nombreBusqueda ?? marca.nombre
}

/**
 * La marca de una prenda escrita como se busca, para el titulo de su ficha.
 *
 * Solo cuando la prenda es de UNA marca: una colaboracion ya se nombra con
 * las dos ("Aimé Leon Dore × New Balance") y alargarla no cabe en 60
 * caracteres. Sin la marca en el archivo, el nombre tal cual.
 */
export function marcaBusquedaDe(producto: Producto, marcas: readonly Marca[]): string | undefined {
  const lista = marcasDeProducto(producto)
  if (lista.length !== 1) return lista.length ? lista.join(' × ') : undefined
  const marca = marcas.find((m) => m.slug === slugMarca(lista[0]))
  return marca ? nombreBusqueda(marca) : lista[0]
}

/**
 * El titulo de la rejilla en la pagina de una marca: "Buzos y chaquetas
 * Tommy Hilfiger". Es como se busca ("buzo tommy hilfiger"), y "Piezas
 * disponibles" no le decia al buscador que habia en la pagina.
 */
export function tituloPiezas(marca: Marca, prendas: readonly Producto[]): string {
  const tipos = tiposDe(prendas).map((t) => t.etiqueta.toLowerCase())
  if (tipos.length === 0) return `Piezas ${nombreBusqueda(marca)}`
  return `${capitalizar(enumerar(tipos))} ${nombreBusqueda(marca)}`
}

/**
 * "1 prenda" / "3 prendas". Un solo sitio para la ficha de marca, la
 * coleccion y sus preguntas: el conteo es de tarjetas y los textos tienen que
 * coincidir.
 */
export function textoPrendas(n: number): string {
  return `${n} ${n === 1 ? 'prenda' : 'prendas'}`
}

/**
 * Una pregunta de la pagina de marca, con su respuesta en texto plano. El
 * `enlace` va detras de la respuesta, como una frase mas: es el paso a la
 * coleccion, que es la pagina que atiende la compra.
 */
export interface PreguntaMarca {
  pregunta: string
  respuesta: string
  enlace?: { texto: string; ruta: string }
}

/**
 * Las preguntas frecuentes de la pagina de una marca.
 *
 * Son las que se hace quien llega buscando "<marca> colombia": si es
 * original, si hay, cuanto tarda y como se paga. Las respuestas salen de la
 * config y del catalogo, no de un texto escrito por marca, asi que no pueden
 * quedarse diciendo un plazo o un stock que ya cambio.
 *
 * La rejilla de prendas va debajo en la ficha de marca, y la respuesta de
 * disponibilidad dice donde mirar. En la coleccion (rejilla arriba) esa
 * pregunta no sale: las prendas ya estan en la misma pagina, encima.
 *
 * Tambien es texto de verdad en una pagina que era casi todo fotos: Semrush
 * la marcaba por tener poco texto frente al codigo.
 *
 * Con `coleccion` (la ficha de una marca que la tiene), donde comprar y si hay
 * llevan a ella con un enlace: la compra es de la coleccion, y la ficha no
 * tiene que competir con ella por esa busqueda. La coleccion no lo pasa, para
 * no enlazarse a si misma.
 *
 * El conteo es de tarjetas (colores), el mismo que la cabecera de la
 * coleccion: en la misma pagina no pueden salir dos numeros.
 *
 * Si hay o no se decide con lo que se puede pedir (seVende, la misma regla
 * que decide si una marca tiene coleccion): una marca cuyas prendas tienen
 * todos los colores agotados responde que ahora no hay.
 */
export function preguntasMarca(
  marca: Marca,
  prendas: readonly Producto[],
  rejilla: 'arriba' | 'abajo' = 'abajo',
  coleccion?: { ruta: string }
): PreguntaMarca[] {
  const nombre = nombreBusqueda(marca)
  const hayEnVenta = prendas.some(seVende)
  const cuantas = textoPrendas(tarjetasEnOrden(prendas).length)
  const enlace = coleccion
    ? { texto: `Ver la colección de ${nombre}`, ruta: coleccion.ruta }
    : undefined
  const tipos = tiposDe(prendas).map((t) => t.etiqueta.toLowerCase())
  const { minimo, maximo } = VENTA.entrega
  const envio =
    VENTA.envio.costo === 0
      ? `El envío es gratis a cualquier ciudad de Colombia, de Bogotá y Medellín a Cali o Barranquilla, y tarda de ${minimo} a ${maximo} días.`
      : `Enviamos a cualquier ciudad de Colombia, de Bogotá y Medellín a Cali o Barranquilla, y el pedido tarda de ${minimo} a ${maximo} días.`

  const hay: PreguntaMarca = {
    pregunta: `¿Hay ${nombre} disponible ahora?`,
    respuesta: hayEnVenta
      ? `Sí: ${cuantas} de ${enumerar(tipos)}${coleccion ? '' : ', aquí abajo'}. ` +
        'Cada ficha dice los colores y las tallas que quedan.'
      : `Ahora mismo no hay piezas de ${marca.nombre} en la tienda. ` +
        `En Instagram (@${CONFIG.instagram}) anunciamos lo que va llegando.`,
    enlace: hayEnVenta ? enlace : undefined,
  }

  return [
    {
      pregunta: `¿Dónde comprar ${nombre} original en Colombia?`,
      respuesta:
        `En ${CONFIG.nombre}, online y con envío a todo el país. ` +
        `Las prendas de ${marca.nombre} son originales y llegan nuevas y con etiquetas.`,
      enlace,
    },
    ...(rejilla === 'abajo' ? [hay] : []),
    {
      pregunta: '¿Cuánto tarda el envío?',
      respuesta: envio,
    },
    {
      pregunta: '¿Cómo se pide y se paga?',
      respuesta:
        'Desde el botón de WhatsApp de cada prenda: eliges color y talla, y nos escribes con el pedido ya armado. ' +
        `El pago es por ${VENTA.pago.texto.toLowerCase()}.`,
    },
    {
      pregunta: '¿Se puede devolver?',
      respuesta:
        `Sí, hasta ${VENTA.devoluciones.dias} días después de recibir la prenda, sin usar y con sus etiquetas. ` +
        `Lo que está en rebaja es venta final, salvo el derecho de retracto (${VENTA.retracto.diasHabiles} días hábiles) y la garantía.`,
    },
  ]
}

/**
 * Comprueba que cada marca del catalogo esta en el archivo. Una prenda de una
 * marca que no esta enlazaria a una pagina que no existe.
 */
export function comprobarMarcas(productos: readonly Producto[], marcas: readonly Marca[]): void {
  const conocidas = new Set(marcas.map((m) => m.slug))
  for (const producto of productos) {
    for (const marca of marcasDeProducto(producto)) {
      if (!conocidas.has(slugMarca(marca))) {
        throw new Error(
          `Producto "${producto.slug}": la marca "${marca}" no esta en src/data/marcas.ts. ` +
            'Anadela alli (basta con el nombre) para que tenga pagina.'
        )
      }
    }
  }
}
