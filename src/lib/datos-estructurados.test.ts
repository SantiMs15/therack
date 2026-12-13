import { describe, it, expect } from 'vitest'
import { validarCatalogo, type Producto, type Variante } from '../data/schema'
import { CONFIG, INSTAGRAM_URL, VENTA } from '../config'
import {
  fichaCategoria,
  fichaGrupo,
  fichaMarca,
  fichaMigas,
  fichaProducto,
  fichaTienda,
  serializar,
} from './datos-estructurados'

function catalogo(campos: Record<string, unknown> = {}): Producto {
  return validarCatalogo([
    {
      slug: 'chaqueta-puffer',
      nombre: 'Puffer Jacket',
      marca: 'Tommy Hilfiger',
      categoria: 'hombre',
      tipo: 'chaqueta',
      precio: 390_000,
      tallas: ['S'],
      descripcion: 'Chaqueta acolchada.',
      variantes: [
        { color: 'Negro', slug: 'negro', imagenes: ['x.jpg'], disponible: true },
      ],
      destacado: true,
      ...campos,
    },
  ])[0]!
}

const URL_FICHA = 'https://therackstore.shop/producto/chaqueta-puffer/negro/'
const FOTOS = ['https://therackstore.shop/_astro/x.webp']

function ficha(producto: Producto, variante?: Variante) {
  return fichaProducto({
    producto,
    variante: variante ?? producto.variantes[0]!,
    url: URL_FICHA,
    imagenes: FOTOS,
  })
}

describe('fichaProducto', () => {
  it('declara un Product con nombre, color y fotos', () => {
    const f = ficha(catalogo()) as any
    expect(f['@context']).toBe('https://schema.org')
    expect(f['@type']).toBe('Product')
    expect(f.name).toBe('Puffer Jacket - Negro')
    expect(f.color).toBe('Negro')
    expect(f.image).toEqual(FOTOS)
  })

  it('el sku identifica la pieza, no el modelo', () => {
    // Dos colores del mismo producto son dos piezas distintas y no pueden
    // compartir identificador.
    const p = catalogo({
      variantes: [
        { color: 'Negro', slug: 'negro', imagenes: ['a.jpg'], disponible: true },
        { color: 'Verde', slug: 'verde', imagenes: ['b.jpg'], disponible: true },
      ],
    })
    const a = ficha(p, p.variantes[0]) as any
    const b = ficha(p, p.variantes[1]) as any
    expect(a.sku).toBe('chaqueta-puffer-negro')
    expect(b.sku).toBe('chaqueta-puffer-verde')
    expect(a.sku).not.toBe(b.sku)
  })

  it('declara el gtin solo si la ficha vende una unica talla', () => {
    const una = { talla: 'S', gtin: '4006381333931' }
    expect((ficha(catalogo({ tallas: [una] })) as any).gtin).toBe('4006381333931')
    expect(ficha(catalogo({ tallas: [una, 'M'] }))).not.toHaveProperty('gtin')
    expect(ficha(catalogo())).not.toHaveProperty('gtin')
  })

  it('declara la referencia del fabricante cuando la hay', () => {
    const p = catalogo({
      variantes: [{ color: 'Negro', slug: 'negro', imagenes: ['x.jpg'], disponible: true, mpn: 'A1' }],
    })
    expect((ficha(p) as any).mpn).toBe('A1')
    expect(ficha(catalogo())).not.toHaveProperty('mpn')
  })

  it('declara la marca cuando la hay', () => {
    expect((ficha(catalogo()) as any).brand)
      .toEqual({ '@type': 'Brand', name: 'Tommy Hilfiger' })
  })

  it('omite brand del todo cuando la prenda no tiene marca', () => {
    // `marca` es opcional en el catalogo. Un brand vacio o nulo es peor que
    // ninguno: Google lo lee como campo mal declarado.
    const f = ficha(catalogo({ marca: undefined })) as any
    expect('brand' in f).toBe(false)
  })

  it('size lista solo lo que se puede pedir', () => {
    const p = catalogo({ tallas: ['S', { talla: 'M', disponible: false }, 'L'] })
    expect((ficha(p) as any).size).toEqual(['S', 'L'])
  })

  describe('disponibilidad', () => {
    it('en stock cuando la variante esta y queda talla', () => {
      expect((ficha(catalogo()) as any).offers.availability)
        .toBe('https://schema.org/InStock')
    })

    it('agotado cuando la variante no esta', () => {
      const p = catalogo({
        variantes: [{ color: 'Negro', slug: 'negro', imagenes: ['x.jpg'], disponible: false }],
      })
      expect((ficha(p) as any).offers.availability)
        .toBe('https://schema.org/OutOfStock')
    })

    it('agotado cuando la variante esta pero no queda ninguna talla', () => {
      const p = catalogo({ tallas: [{ talla: 'S', disponible: false }] })
      expect((ficha(p) as any).offers.availability)
        .toBe('https://schema.org/OutOfStock')
    })
  })

  describe('oferta', () => {
    const o = () => (ficha(catalogo()) as any).offers

    it('lleva precio, moneda y la URL canonica de la ficha', () => {
      expect(o().price).toBe(390_000)
      expect(o().priceCurrency).toBe('COP')
      expect(o().url).toBe(URL_FICHA)
    })

    it('declara la ropa como nueva', () => {
      expect(o().itemCondition).toBe('https://schema.org/NewCondition')
    })

    it('declara envio gratis a Colombia', () => {
      expect(o().shippingDetails.shippingRate.value).toBe(0)
      expect(o().shippingDetails.shippingRate.currency).toBe('COP')
      expect(o().shippingDetails.shippingDestination.addressCountry).toBe('CO')
    })

    it('declara devolucion del dinero a 30 dias', () => {
      const d = o().hasMerchantReturnPolicy
      expect(d.merchantReturnDays).toBe(VENTA.devoluciones.dias)
      expect(d.returnPolicyCategory)
        .toBe('https://schema.org/MerchantReturnFiniteReturnWindow')
      expect(d.refundType).toBe('https://schema.org/FullRefund')
      expect(d.applicableCountry).toBe('CO')
    })

    it('enlaza la pagina de devoluciones', () => {
      expect(o().hasMerchantReturnPolicy.merchantReturnLink)
        .toBe('https://therackstore.shop/devoluciones/')
    })

    it('en el sale solo declara el retracto: es venta final, pero la ley sigue', () => {
      const rebajada = catalogo({ precio: 300_000, precioAnterior: 390_000 })
      const d = (ficha(rebajada) as any).offers.hasMerchantReturnPolicy
      expect(d.merchantReturnDays).toBe(7)
      expect(d.merchantReturnDays).toBeLessThan(VENTA.devoluciones.dias)
      expect(d.refundType).toBe('https://schema.org/FullRefund')
    })

    it('reparte el plazo en handlingTime y transitTime sin cambiar el total', () => {
      const { handlingTime: h, transitTime: t } = o().shippingDetails.deliveryTime
      expect(h.unitCode).toBe('DAY')
      expect(t.unitCode).toBe('DAY')
      expect(h.minValue).toBe(VENTA.preparacion.minimo)
      expect(h.maxValue).toBe(VENTA.preparacion.maximo)
      expect(h.minValue + t.minValue).toBe(VENTA.entrega.minimo)
      expect(h.maxValue + t.maxValue).toBe(VENTA.entrega.maximo)
      expect(h.minValue).toBeLessThanOrEqual(h.maxValue)
      expect(t.minValue).toBeLessThanOrEqual(t.maxValue)
    })

    it('declara el pago por transferencia con el vocabulario de GoodRelations', () => {
      expect(o().acceptedPaymentMethod).toBe(VENTA.pago.schema)
      expect(o().acceptedPaymentMethod).toMatch(/goodrelations/)
    })

    it('nombra a la tienda como vendedor', () => {
      expect(o().seller).toEqual({ '@type': 'Organization', name: CONFIG.nombre })
    })
  })

  it('no deja ningun campo en undefined: JSON.stringify los borraria en silencio', () => {
    const f = ficha(catalogo())
    expect(JSON.stringify(f)).not.toContain('undefined')
    const recorrer = (o: unknown): void => {
      if (o && typeof o === 'object') {
        for (const v of Object.values(o)) {
          expect(v).not.toBeUndefined()
          recorrer(v)
        }
      }
    }
    recorrer(f)
  })
})

describe('serializar', () => {
  it('devuelve JSON valido', () => {
    expect(JSON.parse(serializar(ficha(catalogo())))).toMatchObject({ '@type': 'Product' })
  })

  it('escapa el < para que un dato no pueda cerrar el <script>', () => {
    const p = catalogo({ descripcion: 'Rota la etiqueta </script><img onerror=x>' })
    const texto = serializar(ficha(p))
    expect(texto).not.toContain('</script>')
    expect(texto).toContain('\\u003c/script')
    // Y el dato sigue siendo el mismo al leerlo de vuelta.
    expect(JSON.parse(texto).description).toContain('</script>')
  })
})

describe('fichaTienda', () => {
  const t = () =>
    fichaTienda({
      url: 'https://therackstore.shop/',
      logo: 'https://therackstore.shop/og.png',
    }) as any

  it('es OnlineStore, no LocalBusiness: no hay local que poner en un mapa', () => {
    expect(t()['@type']).toBe('OnlineStore')
  })

  it('no declara ninguna direccion fisica', () => {
    const texto = JSON.stringify(t())
    expect(texto).not.toContain('address')
    expect(texto).not.toContain('geo')
    expect(texto).not.toContain('openingHours')
  })

  it('enlaza el Instagram, que es donde vive la tienda', () => {
    expect(t().sameAs).toContain(INSTAGRAM_URL)
  })

  it('declara Colombia como zona de venta', () => {
    expect(t().areaServed).toEqual({ '@type': 'Country', name: 'Colombia' })
  })

  it('no usa paymentAccepted, que no existe en OnlineStore', () => {
    expect(t()).not.toHaveProperty('paymentAccepted')
  })

  it('da el telefono como punto de contacto', () => {
    expect(t().contactPoint.telephone).toBe(CONFIG.telefono)
  })
})

describe('fichaMigas', () => {
  const SITIO = 'https://therackstore.shop'
  const CAMINO = [
    { nombre: 'Inicio', ruta: '/' },
    { nombre: 'Hombre', ruta: '/catalogo/hombre/' },
    { nombre: 'Puffer Jacket' },
  ]
  const migas = (camino = CAMINO) => fichaMigas(camino, SITIO) as any

  it('declara un BreadcrumbList con un escalon por miga', () => {
    const f = migas()
    expect(f['@context']).toBe('https://schema.org')
    expect(f['@type']).toBe('BreadcrumbList')
    expect(f.itemListElement).toHaveLength(3)
  })

  it('numera desde uno y en orden', () => {
    const f = migas()
    expect(f.itemListElement.map((e: any) => e.position)).toEqual([1, 2, 3])
    expect(f.itemListElement.map((e: any) => e.name)).toEqual([
      'Inicio',
      'Hombre',
      'Puffer Jacket',
    ])
  })

  it('absolutiza la ruta contra el sitio: el schema no admite relativas', () => {
    const f = migas()
    expect(f.itemListElement[0].item).toBe('https://therackstore.shop/')
    expect(f.itemListElement[1].item).toBe('https://therackstore.shop/catalogo/hombre/')
  })

  it('el ultimo escalon va sin item: es la pagina donde ya se esta', () => {
    expect(migas().itemListElement[2]).not.toHaveProperty('item')
  })

  it('un camino de un solo escalon sigue siendo una lista valida', () => {
    expect(migas([{ nombre: 'Inicio' }]).itemListElement).toEqual([
      { '@type': 'ListItem', position: 1, name: 'Inicio' },
    ])
  })
})

describe('fichaCategoria', () => {
  const URLS = [
    'https://therackstore.shop/producto/a/negro/',
    'https://therackstore.shop/producto/b/verde/',
    'https://therackstore.shop/producto/c/crudo/',
  ]
  const cat = (urls: readonly string[] = URLS) =>
    fichaCategoria({
      nombre: 'Hombre',
      descripcion: 'Ropa de hombre de Lacoste y Tommy Hilfiger.',
      url: 'https://therackstore.shop/catalogo/hombre/',
      urls,
    }) as any

  it('declara un CollectionPage que envuelve un ItemList', () => {
    const f = cat()
    expect(f['@context']).toBe('https://schema.org')
    expect(f['@type']).toBe('CollectionPage')
    expect(f.name).toBe('Hombre')
    expect(f.url).toBe('https://therackstore.shop/catalogo/hombre/')
    expect(f.mainEntity['@type']).toBe('ItemList')
  })

  it('cuenta las fichas que lista', () => {
    expect(cat().mainEntity.numberOfItems).toBe(3)
    expect(cat([URLS[0]!]).mainEntity.numberOfItems).toBe(1)
  })

  it('numera desde uno y CONSERVA el orden recibido: es el que se ve', () => {
    const f = cat()
    expect(f.mainEntity.itemListElement).toEqual([
      { '@type': 'ListItem', position: 1, url: URLS[0] },
      { '@type': 'ListItem', position: 2, url: URLS[1] },
      { '@type': 'ListItem', position: 3, url: URLS[2] },
    ])
  })

  it('una categoria vacia da una lista vacia, no una ficha rota', () => {
    const f = cat([])
    expect(f.mainEntity.numberOfItems).toBe(0)
    expect(f.mainEntity.itemListElement).toEqual([])
  })
})

describe('fichaGrupo', () => {
  const producto = catalogo({
    variantes: [
      { color: 'Negro', slug: 'negro', imagenes: ['x.jpg'], disponible: true },
      { color: 'Beige', slug: 'beige', imagenes: ['y.jpg'], disponible: false, precio: 350_000 },
    ],
  })
  const grupo = fichaGrupo({
    producto,
    variante: producto.variantes[0]!,
    url: URL_FICHA,
    imagenes: FOTOS,
    urlDe: (v) => `https://therackstore.shop/producto/chaqueta-puffer/${v.slug}/`,
    imagenesDe: (v) => [`https://therackstore.shop/_astro/${v.slug}.webp`],
  })
  const [actual, otro] = grupo.hasVariant as Record<string, any>[]

  it('el color de la pagina va entero', () => {
    expect(actual!.name).toBe('Puffer Jacket - Negro')
    expect(actual!.offers.shippingDetails).toBeDefined()
  })

  it('los otros colores llevan nombre y oferta, para que ningun Product quede incompleto', () => {
    expect(otro).toMatchObject({
      '@type': 'Product',
      name: 'Puffer Jacket - Beige',
      url: 'https://therackstore.shop/producto/chaqueta-puffer/beige/',
      inProductGroupWithID: 'chaqueta-puffer',
      image: ['https://therackstore.shop/_astro/beige.webp'],
      offers: {
        '@type': 'Offer',
        price: 350_000,
        priceCurrency: VENTA.moneda,
        availability: 'https://schema.org/OutOfStock',
      },
    })
  })
})

describe('fichaMarca', () => {
  const base = {
    nombre: 'Nude Project',
    ficha: {
      pais: 'España',
      fundacion: 2018,
      fundadores: ['Bruno Casanovas', 'Alex Benlloch'],
      propuesta: 'Ropa de calle de Valencia.',
      texto: ['Un parrafo.'],
    },
    url: 'https://therackstore.shop/marca/nude-project/',
    imagen: 'https://therackstore.shop/_astro/portada.jpg',
    lugar: 'España',
  }

  it('con prendas declara el ItemList', () => {
    const d = fichaMarca({ ...base, urls: ['https://therackstore.shop/producto/a/negro/'] })
    expect(d.mainEntity).toMatchObject({ '@type': 'ItemList', numberOfItems: 1 })
  })

  it('sin URLs (la coleccion es duena del listado) se queda con el Brand y sin ItemList', () => {
    const d = fichaMarca({ ...base, urls: [] })
    expect(d).not.toHaveProperty('mainEntity')
    expect(d.about).toMatchObject({ '@type': 'Brand', name: 'Nude Project', foundingDate: '2018' })
  })
})
