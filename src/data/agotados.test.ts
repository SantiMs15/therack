import { describe, it, expect } from 'vitest'
import { agotados } from './agotados'
import { pendientes } from './pendientes'
import { productos } from './productos'
import { marcas } from './marcas'
import { marcasDeProducto, validarCatalogo } from './schema'
import { slugMarca } from '../lib/filtros'

describe('agotados', () => {
  it('todas sus variantes estan agotadas: aqui no va nada que se pueda pedir', () => {
    const pedibles = agotados.flatMap((p) =>
      p.variantes.filter((v) => v.disponible).map((v) => `${p.slug}/${v.slug}`)
    )
    expect(pedibles).toEqual([])
  })

  it('no repiten el slug de una prenda publicada ni de una pendiente', () => {
    const otros = new Set([
      ...productos.map((p) => p.slug),
      ...validarCatalogo(pendientes).map((p) => p.slug),
    ])
    expect(agotados.filter((p) => otros.has(p.slug)).map((p) => p.slug)).toEqual([])
  })

  it('sus marcas existen en el archivo', () => {
    const archivo = new Set(marcas.map((m) => m.slug))
    const faltan = agotados.flatMap(marcasDeProducto).filter((m) => !archivo.has(slugMarca(m)))
    expect(faltan).toEqual([])
  })
})
