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
    slug: 'aime-leon-dore-yankees-washed-logo-tee',
    nombre: 'Yankees Washed Logo Tee',
    marca: 'Aimé Leon Dore',
    categoria: 'hombre',
    tipo: 'camiseta',
    precio: 466000,
    tallas: [...TALLAS_HOMBRE],
    descripcion:
      'Camiseta Aimé Leon Dore en algodón con lavado envejecido y el logo de los New York Yankees al frente.',
    variantes: [
      {
        color: 'Laurel Wreath',
        slug: 'laurel-wreath',
        imagenes: [
          'aime-leon-dore-yankees-washed-logo-tee-laurel-wreath-frente.jpg',
          'aime-leon-dore-yankees-washed-logo-tee-laurel-wreath-espalda.jpg',
        ],
        disponible: true,
      },
      {
        color: 'Naval Academy',
        slug: 'naval-academy',
        imagenes: [
          'aime-leon-dore-yankees-washed-logo-tee-naval-academy-frente.jpg',
          'aime-leon-dore-yankees-washed-logo-tee-naval-academy-espalda.jpg',
        ],
        disponible: true,
      },
    ],
    destacado: true,
  },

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
    slug: 'eme-studios-thrill-master-knit-sweater',
    nombre: 'Thrill Navy Master Knit Sweater',
    marca: 'Eme Studios',
    categoria: 'hombre',
    tipo: 'buzo',
    precio: 396000,
    tallas: [...TALLAS_HOMBRE],
    descripcion: 'Buzo de punto Eme Studios en azul marino, cuello redondo y diseño Thrill tejido.',
    variantes: [
      {
        color: 'Azul marino',
        slug: 'azul-marino',
        imagenes: [
          'eme-studios-thrill-master-knit-sweater-azul-marino-frente.jpg',
          'eme-studios-thrill-master-knit-sweater-azul-marino-espalda.jpg',
        ],
        disponible: true,
      },
    ],
    destacado: true,
  },

  {
    slug: 'nude-project-marble-hoodie',
    nombre: 'Marble Hoodie',
    marca: 'Nude Project',
    categoria: 'hombre',
    tipo: 'hoodie',
    precio: 612000,
    tallas: [...TALLAS_HOMBRE],
    descripcion: 'Hoodie Nude Project en algodón, capucha, bolsillo canguro y estampado Marble.',
    variantes: [
      {
        color: 'Marfil',
        slug: 'marfil',
        imagenes: [
          'nude-project-marble-hoodie-marfil-frente.jpg',
          'nude-project-marble-hoodie-marfil-espalda.jpg',
        ],
        disponible: true,
      },
    ],
    destacado: true,
  },

  {
    slug: 'nude-project-wavy-knit-sweater',
    nombre: 'Wavy Knit Sweater',
    marca: 'Nude Project',
    categoria: 'hombre',
    tipo: 'buzo',
    precio: 719000,
    tallas: [...TALLAS_HOMBRE],
    descripcion: 'Buzo de punto Nude Project en color marfil con patrón ondulado tejido.',
    variantes: [
      {
        color: 'Marfil',
        slug: 'marfil',
        imagenes: [
          'nude-project-wavy-knit-sweater-marfil-frente.jpg',
          'nude-project-wavy-knit-sweater-marfil-espalda.jpg',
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

  {
    slug: 'nude-project-soho-tee',
    nombre: 'Soho Tee',
    marca: 'Nude Project',
    categoria: 'hombre',
    tipo: 'camiseta',
    precio: 396000,
    tallas: ['XS', 'S'],
    descripcion: 'Camiseta Nude Project en algodón, cuello redondo y gráfico Soho.',
    variantes: [
      {
        color: 'Negro',
        slug: 'negro',
        imagenes: [
          'nude-project-soho-tee-negro-frente.jpg',
          'nude-project-soho-tee-negro-espalda.jpg',
        ],
        disponible: true,
      },
    ],
    destacado: true,
  },
]
