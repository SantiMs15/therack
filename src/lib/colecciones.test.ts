import { afterEach, describe, expect, it } from 'vitest'
import { VENTA } from '../config'
import { marcas } from '../data/marcas'
import { productos } from '../data/productos'
import { deMarca } from './catalogo'
import {
  descripcionColeccion,
  marcasConColeccion,
  rutaColeccion,
  textoPrendas,
  tituloColeccion,
} from './colecciones'
import { nombreBusqueda } from './marcas'

const marca = (slug: string) => {
  const encontrada = marcas.find((m) => m.slug === slug)
  if (!encontrada) throw new Error(`No hay marca ${slug}`)
  return encontrada
}

describe('marcasConColeccion', () => {
  const slugs = marcasConColeccion(marcas, productos).map((m) => m.slug)

  it('incluye las marcas con stock', () => {
    expect(slugs).toContain('nude-project')
    expect(slugs).toContain('tommy-hilfiger')
  })

  it('excluye las marcas sin stock', () => {
    expect(slugs).not.toContain('calvin-klein')
    expect(slugs).not.toContain('new-era')
  })

  it('una prenda de colaboracion cuenta para las dos marcas', () => {
    const colab = { ...productos[0], marca: ['Lacoste', 'Eme Studios'] } as (typeof productos)[number]
    const lista = marcasConColeccion(marcas, [colab]).map((m) => m.slug)
    expect(lista).toEqual(expect.arrayContaining(['lacoste', 'eme-studios']))
  })

  it('una prenda con todos los colores agotados no abre coleccion', () => {
    const base = productos[0]!
    const agotada = {
      ...base,
      marca: 'Lacoste',
      variantes: base.variantes.map((v) => ({ ...v, disponible: false })),
    } as (typeof productos)[number]
    expect(marcasConColeccion(marcas, [agotada]).map((m) => m.slug)).not.toContain('lacoste')
  })
})

describe('tituloColeccion', () => {
  it('nombra la marca como se busca y que es original', () => {
    expect(tituloColeccion(marca('nude-project'))).toBe('Nude Project en Colombia: ropa original')
    expect(tituloColeccion(marca('essentials'))).toBe(
      'Fear of God Essentials en Colombia: ropa original'
    )
  })

  it('cabe en 60 caracteres para toda marca', () => {
    for (const m of marcas) expect(tituloColeccion(m).length).toBeLessThanOrEqual(60)
  })
})

describe('descripcionColeccion', () => {
  it('usa la descripcion del buscador si la ficha la tiene', () => {
    const eme = marca('eme-studios')
    expect(descripcionColeccion(eme, deMarca(productos, eme.slug))).toBe(
      eme.ficha!.descripcionBuscador
    )
  })

  it('sin ella, es transaccional y nombra los tipos', () => {
    const tommy = marca('tommy-hilfiger')
    const texto = descripcionColeccion({ ...tommy, ficha: undefined }, deMarca(productos, tommy.slug))
    expect(texto.startsWith(`Compra ${nombreBusqueda(tommy)} original en Colombia`)).toBe(true)
    expect(texto.toLowerCase()).toMatch(/buzos|camisetas|chaquetas|polos|pantalones|gorras/)
  })

  describe('con envio pagado', () => {
    const envio = VENTA.envio as { costo: number }
    const original = envio.costo
    afterEach(() => {
      envio.costo = original
    })

    it('no promete envio gratis', () => {
      envio.costo = 15_000
      const tommy = marca('tommy-hilfiger')
      const texto = descripcionColeccion({ ...tommy, ficha: undefined }, deMarca(productos, tommy.slug))
      expect(texto).not.toMatch(/gratis/i)
      expect(texto.length).toBeLessThanOrEqual(155)
    })
  })

  it('cabe en 155 caracteres para toda marca con coleccion', () => {
    for (const m of marcasConColeccion(marcas, productos)) {
      expect(descripcionColeccion(m, deMarca(productos, m.slug)).length).toBeLessThanOrEqual(155)
    }
  })
})

describe('rutaColeccion', () => {
  it('es /coleccion/<slug>/', () => {
    expect(rutaColeccion('nude-project')).toBe('/coleccion/nude-project/')
  })
})

describe('textoPrendas', () => {
  it('va en singular con una y en plural con las demas', () => {
    expect(textoPrendas(1)).toBe('1 prenda')
    expect(textoPrendas(3)).toBe('3 prendas')
  })
})
