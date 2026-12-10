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
    precio: 386000,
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
    precio: 422000,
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
    slug: 'nude-project-beast-zip-up-hoodie',
    nombre: 'Beast Zip-up Hoodie',
    marca: 'Nude Project',
    categoria: 'hombre',
    tipo: 'hoodie',
    precio: 669000,
    // Ultima talla.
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
    ],
    destacado: true,
  },

  {
    slug: 'essentials-90s-crewneck-sweatshirt',
    nombre: "90's Crewneck Sweatshirt",
    marca: 'Essentials',
    categoria: 'hombre',
    tipo: 'buzo',
    precio: 447000,
    tallas: ['S', 'M', 'L', 'XL'],
    descripcion: 'Buzo Fear of God Essentials de cuello redondo en negro lavado, corte amplio.',
    variantes: [
      {
        color: 'Negro vintage',
        slug: 'negro-vintage',
        imagenes: [
          'essentials-90s-crewneck-sweatshirt-negro-vintage-frente.jpg',
          'essentials-90s-crewneck-sweatshirt-negro-vintage-espalda.jpg',
        ],
        disponible: true,
      },
    ],
    destacado: true,
  },

  {
    slug: 'market-studios-lasso-lockup-t-shirt',
    nombre: 'Lasso Lockup T-Shirt',
    marca: 'Market Studios',
    categoria: 'hombre',
    tipo: 'camiseta',
    precio: 201000,
    tallas: ['S', 'M', 'L', 'XL', 'XXL'],
    descripcion: 'Camiseta Market Studios en algodón, cuello redondo y gráfico Lasso Lockup.',
    variantes: [
      {
        // La hoja no trae el color: cambiarlo cuando lleguen las fotos.
        color: 'Por definir',
        slug: 'por-definir',
        imagenes: [
          'market-studios-lasso-lockup-t-shirt-por-definir-frente.jpg',
          'market-studios-lasso-lockup-t-shirt-por-definir-espalda.jpg',
        ],
        disponible: true,
      },
    ],
    destacado: true,
  },

  {
    slug: 'market-studios-cubism-beware-knit-sweater',
    nombre: 'Cubism Beware Knit Sweater',
    marca: 'Market Studios',
    categoria: 'hombre',
    tipo: 'sweater',
    precio: 355000,
    tallas: ['S', 'M', 'L', 'XL', 'XXL'],
    descripcion: 'Sweater tejido Market Studios con el diseño Cubism Beware.',
    variantes: [
      {
        // La hoja no trae el color: cambiarlo cuando lleguen las fotos.
        color: 'Por definir',
        slug: 'por-definir',
        imagenes: [
          'market-studios-cubism-beware-knit-sweater-por-definir-frente.jpg',
          'market-studios-cubism-beware-knit-sweater-por-definir-espalda.jpg',
        ],
        disponible: true,
      },
    ],
    destacado: true,
  },
]
