import { describe, it, expect } from 'vitest'
import { pendientes } from './pendientes'
import { productos } from './productos'
import { marcas } from './marcas'
import { marcasDeProducto, validarCatalogo } from './schema'
import { slugMarca } from '../lib/filtros'

describe('pendientes', () => {
  const validados = validarCatalogo(pendientes)

  it('cumplen el esquema del catalogo: se pueden mover a productos.ts tal cual', () => {
    expect(validados.length).toBe(pendientes.length)
  })

  it('no repiten el slug de una prenda publicada', () => {
    const publicados = new Set(productos.map((p) => p.slug))
    expect(validados.filter((p) => publicados.has(p.slug)).map((p) => p.slug)).toEqual([])
  })

  it('sus marcas existen en el archivo', () => {
    const archivo = new Set(marcas.map((m) => m.slug))
    const faltan = validados.flatMap(marcasDeProducto).filter((m) => !archivo.has(slugMarca(m)))
    expect(faltan).toEqual([])
  })

  it('las fotos empiezan por el slug de la prenda y el del color', () => {
    for (const p of validados) {
      for (const v of p.variantes) {
        for (const img of v.imagenes) {
          expect(img.archivo.startsWith(`${p.slug}-${v.slug}-`)).toBe(true)
        }
      }
    }
  })
})
