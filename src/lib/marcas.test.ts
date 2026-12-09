import { describe, expect, it } from 'vitest'
import { marcas } from '../data/marcas'
import { productos } from '../data/productos'
import { deMarca } from './catalogo'
import { marcaBusquedaDe, nombreBusqueda, preguntasMarca, tituloPiezas } from './marcas'

const marca = (slug: string) => {
  const encontrada = marcas.find((m) => m.slug === slug)
  if (!encontrada) throw new Error(`No hay marca ${slug}`)
  return encontrada
}

describe('nombreBusqueda', () => {
  it('usa el nombre con que se busca si la ficha lo declara', () => {
    expect(nombreBusqueda(marca('ralph-lauren'))).toBe('Polo Ralph Lauren')
    expect(nombreBusqueda(marca('essentials'))).toBe('Fear of God Essentials')
  })

  it('sin nombre de busqueda, el nombre a secas', () => {
    expect(nombreBusqueda(marca('lacoste'))).toBe('Lacoste')
  })
})

describe('marcaBusquedaDe', () => {
  it('nombra la marca de una prenda como se busca', () => {
    const hoodie = productos.find((p) => p.marca === 'Essentials')!
    expect(marcaBusquedaDe(hoodie, marcas)).toBe('Fear of God Essentials')
  })

  it('una colaboracion se queda con las dos marcas tal cual', () => {
    const colab = { ...productos[0], marca: ['Aimé Leon Dore', 'New Balance'] }
    expect(marcaBusquedaDe(colab as (typeof productos)[number], marcas)).toBe(
      'Aimé Leon Dore × New Balance'
    )
  })
})

describe('tituloPiezas', () => {
  it('nombra los tipos de prenda y la marca', () => {
    const tommy = marca('tommy-hilfiger')
    expect(tituloPiezas(tommy, deMarca(productos, tommy.slug))).toBe(
      'Buzos y chaquetas Tommy Hilfiger'
    )
  })
})

describe('preguntasMarca', () => {
  it('pregunta con el nombre con que se busca y cuenta las piezas que hay', () => {
    const tommy = marca('tommy-hilfiger')
    const prendas = deMarca(productos, tommy.slug)
    const [donde, hay] = preguntasMarca(tommy, prendas)
    expect(donde!.pregunta).toBe('¿Dónde comprar Tommy Hilfiger original en Colombia?')
    expect(hay!.respuesta).toMatch(new RegExp(`^Sí: ${prendas.length} piezas de buzos y chaquetas`))
  })

  it('sin piezas lo dice, sin prometer cuando llegan', () => {
    const salomon = marca('salomon')
    const [, hay] = preguntasMarca(salomon, [])
    expect(hay!.respuesta).toMatch(/^Ahora mismo no hay piezas de Salomon/)
  })
})
