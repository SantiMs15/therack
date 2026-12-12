import { describe, expect, it } from 'vitest'
import { marcas } from '../data/marcas'
import { productos } from '../data/productos'
import { deMarca, tarjetasEnOrden } from './catalogo'
import { rutaColeccion, textoPrendas } from './colecciones'
import {
  descripcionMarca,
  lugarDe,
  marcaBusquedaDe,
  nombreBusqueda,
  preguntasMarca,
  tituloMarca,
  tituloPiezas,
} from './marcas'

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
    // Cuenta tarjetas (colores), como la cabecera de la coleccion
    const tarjetas = textoPrendas(tarjetasEnOrden(prendas).length)
    expect(hay!.respuesta).toMatch(new RegExp(`^Sí: ${tarjetas} de buzos y chaquetas`))
  })

  it('sin piezas lo dice, sin prometer cuando llegan', () => {
    const salomon = marca('salomon')
    const [, hay] = preguntasMarca(salomon, [])
    expect(hay!.respuesta).toMatch(/^Ahora mismo no hay piezas de Salomon/)
  })
})

describe('tituloMarca', () => {
  it('con ficha, la primera variante informativa que cabe en 60', () => {
    expect(tituloMarca(marca('nude-project'))).toBe(
      'Nude Project: historia y por qué la trajimos a Colombia'
    )
    expect(tituloMarca(marca('essentials'))).toBe(
      'Fear of God Essentials: historia y por qué la trajimos'
    )
  })

  it('sin ficha, el archivo de marcas', () => {
    const sinFicha = { nombre: 'Marca Nueva', slug: 'marca-nueva' } as ReturnType<typeof marca>
    expect(tituloMarca(sinFicha)).toBe('Marca Nueva: archivo de marcas')
  })

  it('nunca pasa de 60 caracteres', () => {
    for (const m of marcas) expect(tituloMarca(m).length).toBeLessThanOrEqual(60)
  })
})

describe('descripcionMarca', () => {
  it('con ficha es informativa: parte de la propuesta y no vende', () => {
    const nude = marca('nude-project')
    const d = descripcionMarca(nude, deMarca(productos, nude.slug))
    expect(d.startsWith(nude.ficha!.propuesta)).toBe(true)
    expect(d).not.toMatch(/Compra/)
    expect(d).not.toBe(nude.ficha!.descripcionBuscador)
    expect(d.length).toBeLessThanOrEqual(155)
    if (d.length > nude.ficha!.propuesta.length) {
      expect(d).toContain(`Origen: ${lugarDe(nude.ficha!)}, ${nude.ficha!.fundacion}.`)
    }
  })

  it('sin ficha ni prendas, la frase del archivo', () => {
    const sinFicha = { nombre: 'Marca Nueva', slug: 'marca-nueva' } as ReturnType<typeof marca>
    expect(descripcionMarca(sinFicha, [])).toMatch(/^Marca Nueva en el archivo de marcas de /)
  })

  it('ninguna marca pasa de 155', () => {
    for (const m of marcas) {
      expect(descripcionMarca(m, deMarca(productos, m.slug)).length).toBeLessThanOrEqual(155)
    }
  })
})

describe('preguntasMarca segun donde van las prendas', () => {
  it('con la rejilla arriba (la coleccion) no pregunta si hay; por defecto dice "aquí abajo"', () => {
    const tommy = marca('tommy-hilfiger')
    const prendas = deMarca(productos, tommy.slug)
    const arriba = preguntasMarca(tommy, prendas, 'arriba')
    expect(arriba.some((p) => p.pregunta.includes('disponible'))).toBe(false)
    expect(arriba).toHaveLength(preguntasMarca(tommy, prendas).length - 1)
    expect(preguntasMarca(tommy, prendas)[1]!.respuesta).toMatch(/aquí abajo/)
  })
})

describe('preguntasMarca con prendas sin colores disponibles', () => {
  it('si ningun color se puede pedir, responde que ahora no hay y no enlaza', () => {
    const nude = marca('nude-project')
    const agotadas = deMarca(productos, nude.slug).map((p) => ({
      ...p,
      variantes: p.variantes.map((v) => ({ ...v, disponible: false })),
    }))
    const [, hay] = preguntasMarca(nude, agotadas, 'abajo', { ruta: rutaColeccion(nude.slug) })
    expect(hay!.respuesta).toMatch(/Ahora mismo no hay/)
    expect(hay!.enlace).toBeUndefined()
  })
})

describe('preguntasMarca con coleccion', () => {
  const nude = marca('nude-project')
  const prendas = deMarca(productos, nude.slug)
  const ruta = rutaColeccion(nude.slug)

  it('donde comprar y disponibilidad enlazan a la coleccion con la marca en el texto', () => {
    const [donde, hay] = preguntasMarca(nude, prendas, 'abajo', { ruta })
    for (const p of [donde!, hay!]) {
      expect(p.enlace?.ruta).toBe(ruta)
      expect(p.enlace?.texto).toContain('Nude Project')
    }
    expect(hay!.respuesta).not.toMatch(/aquí abajo/)
  })

  it('sin coleccion no hay enlace (la propia coleccion no se enlaza a si misma)', () => {
    for (const p of preguntasMarca(nude, prendas, 'arriba')) expect(p.enlace).toBeUndefined()
  })
})
