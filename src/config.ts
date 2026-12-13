/**
 * Datos del negocio. PENDIENTE: reemplazar los marcados antes de publicar.
 */
export const CONFIG = {
  nombre: 'The Rack store',
  telefono: '+57 305 439 9454',
  instagram: 'therack.st',
  // El dominio vive en astro.config.mjs (campo `site`).
  //
  // No hay direccion: la tienda es solo online. Cuando abra un local hay que
  // anadirla aqui, ponerla en el pie y en /tienda, y cambiar el schema de
  // OnlineStore a LocalBusiness, que es lo que la mete en el mapa.
  ciudad: 'Bogotá',
  horarios: 'Lunes a sábado, 10:00 - 19:00', // PENDIENTE: confirmar
} as const

/**
 * Las marcas que se nombran primero cuando un texto no da para todas: la
 * descripcion de la portada y la de cada categoria. Van en el orden en que
 * se quieren leer. Las que no estan aqui siguen detras, por orden alfabetico.
 */
export const MARCAS_PRIMERO = [
  'Eme Studios',
  'Lacoste',
  'Tommy Hilfiger',
  'Aimé Leon Dore',
  'Essentials',
] as const

/**
 * Condiciones de venta. Viven aqui y no en cada prenda porque son de la
 * tienda entera: cambiarlas es cambiar este bloque, no diez fichas.
 *
 * Van a la ficha estructurada de cada producto, que es lo que deja que un
 * resultado de busqueda muestre "Envio gratis" al lado del precio. Declarar
 * aqui algo que luego no se cumple se paga caro, asi que solo esta lo que se
 * sostiene.
 */
export const VENTA = {
  /** ISO 3166-1 alpha-2. */
  pais: 'CO',
  moneda: 'COP',
  /** Toda la ropa es nueva; no hay piezas de segunda. */
  condicion: 'https://schema.org/NewCondition',
  /** Costo del envio en COP. Cero es envio gratis. */
  envio: { costo: 0 },
  /** Dias que tarda en llegar, de minimo a maximo. */
  entrega: { minimo: 10, maximo: 15 },
  /**
   * Parte del plazo de entrega que es preparar el pedido antes de despacharlo.
   * Google pide handlingTime y suma preparacion + transporte, asi que el
   * transporte es lo que queda: el total sigue siendo `entrega`.
   */
  preparacion: { minimo: 0, maximo: 1 },
  /**
   * Devolucion con reembolso del dinero, en dias calendario desde que llega
   * la prenda. No aplica a lo rebajado: ahi la venta es final.
   */
  devoluciones: { dias: 30 },
  /**
   * Derecho de retracto de la Ley 1480 (art. 47) para ventas a distancia:
   * cinco dias habiles desde la entrega, tambien en rebaja. Es ley, no una
   * decision de la tienda: no se puede bajar.
   */
  retracto: { diasHabiles: 5 },
  /**
   * Como se paga. El identificador es el de GoodRelations, que es el
   * vocabulario que schema.org usa para metodos de pago; el texto es para
   * las personas.
   */
  pago: {
    texto: 'Transferencia bancaria',
    schema: 'http://purl.org/goodrelations/v1#ByBankTransferInAdvance',
  },
} as const

/**
 * Dias de transporte: el plazo total menos la preparacion, extremo con
 * extremo, para que preparacion + transporte den justo `VENTA.entrega`.
 */
export const TRANSPORTE = {
  minimo: VENTA.entrega.minimo - VENTA.preparacion.minimo,
  maximo: VENTA.entrega.maximo - VENTA.preparacion.maximo,
} as const

/**
 * La forma exacta con la que responde Instagram: con www y con barra final.
 * Sin ellas hay una redireccion en cada clic, y en el `sameAs` del schema
 * conviene dar la URL definitiva del perfil, no una que rebota.
 */
export const INSTAGRAM_URL = `https://www.instagram.com/${CONFIG.instagram}/`
