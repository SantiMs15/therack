import { describe, expect, it } from 'vitest'
import { validarCatalogo, validarMarcas } from '../data/schema'
import { llmsTxt } from './llms'

const SITIO = 'https://therackstore.shop'

const productos = validarCatalogo([
  {
    slug: 'essentials-fleece-hoodie',
    nombre: 'Fleece Hoodie',
    marca: 'Essentials',
    categoria: 'hombre',
    tipo: 'hoodie',
    precio: 390_000,
    tallas: ['M'],
    descripcion: 'Hoodie de algodón.',
    destacado: false,
    variantes: [
      { color: 'Negro', slug: 'negro', imagenes: ['a.jpg'], disponible: true },
      { color: 'Gris', slug: 'gris', imagenes: ['b.jpg'], disponible: true, precio: 350_000 },
      { color: 'Azul', slug: 'azul', imagenes: ['c.jpg'], disponible: false },
    ],
  },
  {
    slug: 'lacoste-polo',
    nombre: 'Polo',
    marca: 'Lacoste',
    categoria: 'hombre',
    tipo: 'polo',
    precio: 300_000,
    tallas: ['M'],
    descripcion: 'Polo de piqué.',
    destacado: false,
    variantes: [{ color: 'Blanco', slug: 'blanco', imagenes: ['d.jpg'], disponible: false }],
  },
])

const marcas = validarMarcas([
  {
    nombre: 'Essentials',
    ficha: {
      nombreBusqueda: 'Fear of God Essentials',
      pais: 'Estados Unidos',
      fundacion: 2013,
      fundadores: ['Jerry Lorenzo'],
      propuesta: 'Los básicos de Fear of God.',
      texto: ['Texto.'],
    },
  },
  { nombre: 'Lacoste' },
  { nombre: 'Salomon' },
])

const texto = llmsTxt({ productos, marcas, sitio: SITIO })

describe('llmsTxt', () => {
  it('separa las marcas con prendas de las que hoy no tienen', () => {
    const [con, sin] = texto.split('## Archivo de marcas, sin prendas disponibles hoy')
    expect(con).toContain('## Marcas con prendas disponibles')
    expect(con).toContain('/coleccion/essentials/): Los básicos de Fear of God. Disponible hoy: hoodies.')
    expect(con).not.toContain('/marca/essentials/')
    expect(con).not.toContain('/marca/lacoste/')
    expect(sin).toContain('/marca/lacoste/')
    expect(texto).not.toContain('/marca/salomon/')
  })

  it('abre con el nombre como H1 y un resumen en cita, como pide llmstxt.org', () => {
    const [h1, vacia, resumen] = texto.split('\n')
    expect(h1).toBe('# The Rack store')
    expect(vacia).toBe('')
    expect(resumen).toMatch(/^> Tienda online de ropa de marca original en Colombia/)
  })

  it('lista solo las prendas que se pueden pedir, con su rango de precio y colores', () => {
    expect(texto).toContain(
      `- [Hoodie Fear of God Essentials Fleece](${SITIO}/producto/essentials-fleece-hoodie/negro/)`
    )
    expect(texto).toMatch(/350\.000 a \$\s?390\.000\. Colores negro y gris\./)
    expect(texto).not.toContain('lacoste-polo')
  })

  it('enlaza solo las marcas con pagina indexable', () => {
    expect(texto).toContain(`- [Fear of God Essentials](${SITIO}/coleccion/essentials/): Los básicos de Fear of God.`)
    expect(texto).toContain(`- [Lacoste](${SITIO}/marca/lacoste/)`)
    expect(texto).not.toContain('/marca/salomon/')
  })

  it('solo enlaza las categorias que tienen prendas', () => {
    expect(texto).toContain(`${SITIO}/catalogo/hombre/`)
    expect(texto).not.toContain('/catalogo/mujer/')
  })
})
