import { TALLA_UNICA, TALLAS_HOMBRE } from './schema'

/**
 * PRENDAS EN ESPERA DE FOTOS.
 *
 * Ya estan en la hoja de precios e inventario, pero todavia no tienen fotos,
 * asi que NO se publican: nada de este archivo entra en el catalogo. El test
 * de pendientes.test.ts las valida contra el mismo esquema que productos.ts,
 * para que el dia que lleguen las fotos baste con moverlas.
 *
 * Para publicar una:
 *   1. Deja sus fotos en src/assets/productos/ con los nombres declarados
 *      aqui (marca-producto-color-vista.jpg, ratio 3:4 vertical).
 *   2. Escribe el `alt` de cada foto mirandola: describe LA FOTO.
 *   3. Afina la descripcion con lo que se vea en las fotos.
 *   4. Mueve el objeto a productos.ts.
 *
 * Precios: el "Precio calculado" de la hoja, porque el "Precio publicado"
 * todavia esta vacio. Confirmar antes de publicar.
 * Tallas: las de la hoja; donde la hoja no dice, toda la escala de hombre.
 */
export const pendientes: unknown[] = [
  {
    slug: 'aime-leon-dore-unisphere-hat',
    nombre: 'Unisphere Hat',
    marca: 'Aimé Leon Dore',
    categoria: 'accesorios',
    tipo: 'gorra',
    precio: 380000,
    tallas: [TALLA_UNICA],
    descripcion: 'Gorra Aimé Leon Dore con el logo Unisphere bordado al frente y correa ajustable atrás.',
    variantes: [
      {
        // La hoja no trae el color: cambiarlo cuando lleguen las fotos.
        color: 'Por definir',
        slug: 'por-definir',
        imagenes: [
          'aime-leon-dore-unisphere-hat-por-definir-frente.jpg',
          'aime-leon-dore-unisphere-hat-por-definir-lado.jpg',
        ],
        disponible: true,
      },
    ],
    destacado: true,
  },

  {
    slug: 'aime-leon-dore-new-era-yankees-ballpark-hat',
    nombre: 'Yankees Ballpark Hat',
    marca: ['Aimé Leon Dore', 'New Era'],
    categoria: 'accesorios',
    tipo: 'gorra',
    precio: 414000,
    tallas: [TALLA_UNICA],
    descripcion: 'Gorra Aimé Leon Dore × New Era con el logo de los New York Yankees bordado al frente.',
    variantes: [
      {
        // La hoja no trae el color: cambiarlo cuando lleguen las fotos.
        color: 'Por definir',
        slug: 'por-definir',
        imagenes: [
          'aime-leon-dore-new-era-yankees-ballpark-hat-por-definir-frente.jpg',
          'aime-leon-dore-new-era-yankees-ballpark-hat-por-definir-lado.jpg',
        ],
        disponible: true,
      },
    ],
    destacado: true,
  },

  {
    slug: 'market-studios-western-conference-t-shirt',
    nombre: 'Western Conference T-Shirt',
    marca: 'Market Studios',
    categoria: 'hombre',
    tipo: 'camiseta',
    precio: 217000,
    tallas: ['S', 'M', 'L', 'XL'],
    descripcion: 'Camiseta Market Studios en algodón, cuello redondo y gráfico Western Conference.',
    variantes: [
      {
        color: 'Pirate Black',
        slug: 'pirate-black',
        imagenes: [
          'market-studios-western-conference-t-shirt-pirate-black-frente.jpg',
          'market-studios-western-conference-t-shirt-pirate-black-espalda.jpg',
        ],
        disponible: true,
      },
    ],
    destacado: true,
  },

  {
    slug: 'nude-project-beast-zip-up-hoodie',
    nombre: 'Beast Zip-up Hoodie',
    marca: 'Nude Project',
    categoria: 'hombre',
    tipo: 'hoodie',
    precio: 665000,
    // Ultima talla en los dos colores.
    tallas: ['XS'],
    descripcion: 'Hoodie Nude Project con cremallera completa, capucha y gráfico Beast.',
    variantes: [
      {
        color: 'Negro',
        slug: 'negro',
        imagenes: [
          'nude-project-beast-zip-up-hoodie-negro-frente.jpg',
          'nude-project-beast-zip-up-hoodie-negro-espalda.jpg',
        ],
        disponible: true,
      },
      {
        color: 'Ceniza',
        slug: 'ceniza',
        imagenes: [
          'nude-project-beast-zip-up-hoodie-ceniza-frente.jpg',
          'nude-project-beast-zip-up-hoodie-ceniza-espalda.jpg',
        ],
        disponible: true,
      },
    ],
    destacado: true,
  },
]
