import { TALLA_UNICA, TALLAS_HOMBRE, TALLAS_MUJER, validarCatalogo, type Producto } from './schema'

/**
 * FUENTE DE VERDAD DEL CATALOGO.
 *
 * Para anadir una prenda: anade un objeto a este array y deja sus fotos en
 * src/assets/productos/ con los nombres que declares. Las fotos deben ir en
 * ratio 3:4 vertical.
 *
 * El slug de la prenda y el nombre de sus fotos empiezan por la marca
 * (lacoste-..., tommy-hilfiger-...): asi se ordenan solos en la carpeta y la
 * URL ya dice de quien es la prenda. Si cambias el slug de una prenda
 * publicada, anade su redireccion en public/.htaccess.
 *
 * Cada color es una VARIANTE con sus propias fotos, su propia disponibilidad
 * y su propia pagina (/producto/<slug>/<color>), para que el enlace del
 * mensaje de WhatsApp lleve al color exacto que miraba el cliente.
 *
 * La marca tiene que existir en src/data/marcas.ts: es la que da la pagina a
 * la que enlaza la ficha.
 *
 * Si algo esta mal, el build falla con un mensaje que dice que producto y que
 * campo. No publica una ficha rota.
 */
const catalogo: unknown[] = [
  {
    slug: 'lacoste-classic-printed-crew-neck',
    nombre: 'Classic Printed Crew Neck',
    marca: 'Lacoste',
    categoria: 'hombre',
    tipo: 'buzo',
    precio: 320000,
    tallas: [...TALLAS_HOMBRE],
    descripcion:
      'Buzo Lacoste Classic Printed Crew Neck original en algodón, corte clásico y estampado Classic Logo al frente.',
    variantes: [
      {
        color: 'Verde',
        slug: 'verde',
        imagenes: [
          {
            archivo: 'lacoste-classic-printed-crew-neck-verde-frente.jpg',
            alt: 'Buzo Lacoste Classic Printed Crew Neck verde oscuro, vista frontal con el cocodrilo estampado y el texto Lacoste Paris',
          },
          {
            archivo: 'lacoste-classic-printed-crew-neck-verde-espalda.jpg',
            alt: 'Buzo Lacoste Classic Printed Crew Neck verde oscuro, vista de espalda lisa sin estampado',
          },
        ],
        disponible: true,
      },
    ],
    destacado: true,
  },

  {
    slug: 'tommy-hilfiger-classic-quarter-zip-sweater',
    nombre: 'Classic Quarter-Zip Sweater',
    marca: 'Tommy Hilfiger',
    categoria: 'hombre',
    tipo: 'buzo',
    precio: 345000,
    tallas: [...TALLAS_HOMBRE],
    descripcion:
      'Buzo Tommy Hilfiger de algodón, cuello alto acanalado con cremallera hasta el pecho y bandera bordada en el costado.',
    variantes: [
      {
        color: 'Beige',
        slug: 'beige',
        imagenes: [
          {
            archivo: 'tommy-hilfiger-classic-quarter-zip-sweater-beige-frente.jpg',
            alt: 'Buzo Tommy Hilfiger beige, vista frontal de la prenda sola con la cremallera abierta hasta el pecho y la bandera bordada a la derecha',
          },
          {
            archivo: 'tommy-hilfiger-classic-quarter-zip-sweater-beige-espalda.jpg',
            alt: 'Buzo Tommy Hilfiger beige, vista de espalda de la prenda sola, lisa, con la cinta a rayas asomando por el cuello',
          },
          {
            archivo: 'tommy-hilfiger-classic-quarter-zip-sweater-beige-modelo.jpg',
            alt: 'Buzo Tommy Hilfiger beige puesto, plano medio de un modelo que lo lleva con una camiseta blanca debajo y pantalón chino',
          },
        ],
        disponible: true,
      },
      {
        color: 'Borgoña',
        slug: 'borgona',
        // Mismo precio que el beige: lo hereda de la prenda.
        tallas: ['M'],
        imagenes: [
          {
            archivo: 'tommy-hilfiger-classic-quarter-zip-sweater-borgona-frente.jpg',
            alt: 'Buzo Tommy Hilfiger borgoña, vista frontal de la prenda sola con la cremallera abierta hasta el pecho y la bandera bordada a la derecha',
          },
          {
            archivo: 'tommy-hilfiger-classic-quarter-zip-sweater-borgona-espalda.jpg',
            alt: 'Buzo Tommy Hilfiger borgoña, vista de espalda de la prenda sola, lisa, con la cinta a rayas asomando por el cuello',
          },
        ],
        disponible: true,
      },
    ],
    destacado: true,
  },

  {
    slug: 'tommy-hilfiger-quarter-zip-sweater',
    nombre: 'Quarter-Zip Sweater',
    marca: 'Tommy Hilfiger',
    categoria: 'hombre',
    tipo: 'buzo',
    precio: 435000,
    tallas: [...TALLAS_HOMBRE],
    descripcion:
      'Buzo Tommy Hilfiger de punto texturizado en algodón, cuello alto con cremallera hasta el pecho y bandera bordada en el costado.',
    variantes: [
      {
        color: 'Azul marino',
        slug: 'azul-marino',
        imagenes: [
          {
            archivo: 'tommy-hilfiger-quarter-zip-sweater-azul-marino-frente.jpg',
            alt: 'Buzo Tommy Hilfiger azul marino, vista frontal de la prenda sola con la cremallera hasta el pecho y la bandera bordada a la derecha',
          },
          {
            archivo: 'tommy-hilfiger-quarter-zip-sweater-azul-marino-espalda.jpg',
            alt: 'Buzo Tommy Hilfiger azul marino, vista de espalda de la prenda sola, con el punto texturizado en los hombros y las mangas',
          },
        ],
        disponible: true,
      },
    ],
    destacado: true,
  },

  {
    slug: 'tommy-hilfiger-hooded-regatta-jacket',
    nombre: 'Water-Resistant Hooded Regatta Jacket',
    marca: 'Tommy Hilfiger',
    categoria: 'hombre',
    tipo: 'chaqueta',
    // En Sale: el precio de la hoja es el rebajado.
    precio: 435000,
    precioAnterior: 680000,
    tallas: [...TALLAS_HOMBRE],
    descripcion:
      'Chaqueta Tommy Hilfiger resistente al agua, cuello alto con la capucha guardada dentro, cremallera con tapeta, bolsillos laterales, bajo y puños elásticos, Hilfiger bordado en rojo en el pecho y la bandera en la manga.',
    variantes: [
      {
        color: 'Azul marino',
        slug: 'azul-marino',
        imagenes: [
          {
            archivo: 'tommy-hilfiger-hooded-regatta-jacket-azul-marino-frente.jpg',
            alt: 'Chaqueta Tommy Hilfiger azul marino, vista frontal de la prenda sola con el cuello alto cerrado, cremallera con tapeta, Hilfiger bordado en rojo en el pecho y la bandera en la manga',
          },
          {
            archivo: 'tommy-hilfiger-hooded-regatta-jacket-azul-marino-espalda.jpg',
            alt: 'Chaqueta Tommy Hilfiger azul marino, vista de espalda con Hilfiger bordado en rojo en el cuello alto, canesú y bajo elástico',
            // En el catalogo va la espalda: el Hilfiger rojo del cuello es lo
            // que la distingue de una chaqueta azul marino cualquiera.
            portada: true,
          },
        ],
        disponible: true,
      },
    ],
    destacado: true,
    // En las dos primeras filas de Destacados.
    arriba: true,
  },

  {
    slug: 'essentials-fleece-hoodie-ii',
    nombre: 'Fleece Hoodie II',
    marca: 'Essentials',
    categoria: 'hombre',
    tipo: 'hoodie',
    precio: 458000,
    tallas: [...TALLAS_HOMBRE],
    descripcion:
      'Hoodie Essentials de Fear of God en tejido fleece de algodón, corte oversize, capucha forrada y el logo Essentials Fear of God en el pecho y en la espalda.',
    variantes: [
      {
        color: 'Negro',
        slug: 'negro',
        imagenes: [
          {
            archivo: 'essentials-fleece-hoodie-ii-negro-frente.jpg',
            alt: 'Hoodie Essentials negro, vista frontal de la prenda sola con capucha, corte oversize y el logo Essentials Fear of God en pequeño sobre el pecho',
          },
          {
            archivo: 'essentials-fleece-hoodie-ii-negro-espalda.jpg',
            alt: 'Hoodie Essentials negro, vista de espalda con el logo Essentials Fear of God impreso en grande y en blanco entre los hombros',
            // Mismo criterio que el hoodie de Lacoste: en la rejilla va la
            // espalda, porque el logo grande distingue la prenda y el frente,
            // con el logo pequeno en el pecho, no.
            portada: true,
          },
        ],
        disponible: true,
      },
    ],
    destacado: true,
  },

  {
    slug: 'aime-leon-dore-unisphere-tee',
    nombre: 'Unisphere Tee',
    marca: 'Aimé Leon Dore',
    categoria: 'hombre',
    tipo: 'camiseta',
    precio: 382000,
    tallas: [...TALLAS_HOMBRE],
    descripcion:
      'Camiseta Aimé Leon Dore en algodón color crudo, cuello redondo acanalado y corte recto. Lleva el escudo Unisphere de Queens estampado en verde: pequeño sobre el pecho y en grande en la espalda, con la firma Aimé Leon Dore y la leyenda Queens, New York · The World’s Borough.',
    variantes: [
      {
        color: 'Pristine',
        slug: 'pristine',
        imagenes: [
          {
            archivo: 'aime-leon-dore-unisphere-tee-pristine-frente.jpg',
            alt: 'Camiseta Aimé Leon Dore color crudo, vista frontal de la prenda sola con el cuello redondo acanalado y el escudo Unisphere en verde, pequeño, sobre el pecho',
          },
          {
            archivo: 'aime-leon-dore-unisphere-tee-pristine-espalda.jpg',
            alt: 'Camiseta Aimé Leon Dore color crudo, vista de espalda con el globo Unisphere y los árboles de Flushing Meadows estampados en verde oscuro sobre la firma Aimé Leon Dore y la leyenda Queens, New York · The World’s Borough',
            // En la rejilla va la espalda: el escudo grande es lo que se
            // reconoce de lejos; el frente lo lleva pequeno.
            portada: true,
          },
        ],
        disponible: true,
      },
    ],
    destacado: true,
    editorsPick: true,
  },

  {
    slug: 'pleasures-twitch-studded-crewneck-t-shirt',
    nombre: 'Twitch Studded Crewneck T-Shirt',
    marca: 'Pleasures',
    categoria: 'hombre',
    tipo: 'camiseta',
    precio: 217000,
    tallas: ['M', 'L'],
    descripcion:
      'Camiseta Pleasures en algodón, cuello redondo acanalado y corte holgado. Cruza el pecho el logo Pleasures en letra gótica arqueada, aplicado en cuero sintético negro y tachonado con remaches plateados. En negro con lavado desgastado.',
    variantes: [
      {
        color: 'Negro',
        slug: 'negro',
        imagenes: [
          {
            archivo: 'pleasures-twitch-studded-crewneck-t-shirt-negro-frente.jpg',
            alt: 'Camiseta Pleasures negra desgastada, vista frontal de la prenda sola con el logo Pleasures en letra gótica arqueada, aplicado en cuero negro con remaches plateados, y la etiqueta roja en el cuello',
          },
        ],
        disponible: true,
      },
    ],
    destacado: true,
    editorsPick: true,
  },

  {
    slug: 'tommy-hilfiger-cable-knit-quarter-zip-sweater',
    nombre: 'Cable Knit Quarter-Zip Sweater',
    marca: 'Tommy Hilfiger',
    categoria: 'hombre',
    tipo: 'buzo',
    precio: 365000,
    tallas: [...TALLAS_HOMBRE],
    descripcion:
      'Buzo Tommy Hilfiger de punto trenzado en algodón, cuello alto con cremallera hasta el pecho, cinta tricolor en el cuello y bandera bordada en el costado.',
    variantes: [
      {
        color: 'Negro',
        slug: 'negro',
        imagenes: [
          {
            archivo: 'tommy-hilfiger-cable-knit-quarter-zip-sweater-negro-frente.jpg',
            alt: 'Buzo Tommy Hilfiger negro de punto trenzado, vista frontal de la prenda sola con la cremallera hasta el pecho y la bandera bordada a la derecha',
          },
          {
            archivo: 'tommy-hilfiger-cable-knit-quarter-zip-sweater-negro-espalda.jpg',
            alt: 'Buzo Tommy Hilfiger negro de punto trenzado, vista de espalda de la prenda sola con la cinta tricolor en el cuello',
          },
          {
            archivo: 'tommy-hilfiger-cable-knit-quarter-zip-sweater-negro-modelo.jpg',
            alt: 'Buzo Tommy Hilfiger negro puesto, plano medio de un modelo que lo lleva con camisa blanca debajo y jean azul',
          },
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
    descripcion:
      'Buzo de punto grueso Eme Studios en azul marino, cuello redondo acanalado y franja crema en pecho y mangas con EME tejido en burdeos al frente y STUDIOS en la espalda.',
    variantes: [
      {
        color: 'Azul marino',
        slug: 'azul-marino',
        imagenes: [
          {
            archivo: 'eme-studios-thrill-master-knit-sweater-azul-marino-frente.jpg',
            alt: 'Buzo de punto Eme Studios azul marino, vista frontal de la prenda sola con la franja crema y EME tejido en burdeos en el pecho',
          },
          {
            archivo: 'eme-studios-thrill-master-knit-sweater-azul-marino-espalda.jpg',
            alt: 'Buzo de punto Eme Studios azul marino, vista de espalda de la prenda sola con la franja crema y STUDIOS tejido en burdeos',
          },
        ],
        disponible: true,
      },
    ],
    destacado: true,
    editorsPick: true,
  },
  {
    slug: 'nude-project-marble-hoodie',
    nombre: 'Marble Hoodie',
    marca: 'Nude Project',
    categoria: 'hombre',
    tipo: 'hoodie',
    precio: 612000,
    tallas: [...TALLAS_HOMBRE],
    descripcion:
      'Hoodie oversize Nude Project en algodón afelpado, capucha con cordones y bolsillo canguro con cereza bordada tono sobre tono. En la espalda, NudeProject® en arco aplicado tono sobre tono con borde deshilachado.',
    variantes: [
      {
        color: 'Ivory',
        slug: 'ivory',
        imagenes: [
          {
            archivo: 'nude-project-marble-hoodie-ivory-frente.jpg',
            alt: 'Hoodie oversize Nude Project, vista frontal de la prenda sola con capucha, cordones y cereza bordada en el bolsillo canguro',
          },
          {
            archivo: 'nude-project-marble-hoodie-ivory-espalda.jpg',
            alt: 'Hoodie oversize Nude Project, vista de espalda de la prenda sola con NudeProject® en arco aplicado tono sobre tono',
            portada: true,
          },
        ],
        disponible: true,
      },
    ],
    destacado: true,
    editorsPick: true,
  },
  {
    slug: 'nude-project-wavy-knit-sweater',
    nombre: 'Wavy Knit Sweater',
    marca: 'Nude Project',
    categoria: 'hombre',
    tipo: 'buzo',
    precio: 719000,
    tallas: ['L'],
    descripcion:
      'Buzo de punto acanalado grueso Nude Project, cuello redondo y puños con ojal para el pulgar. Al frente, NUDE PROJECT y "by artists for artists" bordados en negro con una cereza roja; en la espalda, parche de la marca bajo el cuello.',
    variantes: [
      {
        color: 'Ivory',
        slug: 'ivory',
        imagenes: [
          {
            archivo: 'nude-project-wavy-knit-sweater-ivory-frente.jpg',
            alt: 'Buzo de punto acanalado Nude Project, vista frontal de la prenda sola con NUDE PROJECT y by artists for artists bordados en negro y una cereza roja',
          },
          {
            archivo: 'nude-project-wavy-knit-sweater-ivory-espalda.jpg',
            alt: 'Buzo de punto acanalado Nude Project, vista de espalda de la prenda sola con el parche Nude Project bajo el cuello',
          },
        ],
        disponible: true,
      },
    ],
    destacado: true,
    editorsPick: true,
  },
  {
    slug: 'nude-project-soho-tee',
    nombre: 'Soho Tee',
    marca: 'Nude Project',
    categoria: 'hombre',
    tipo: 'camiseta',
    precio: 396000,
    tallas: ['XS', 'S'],
    descripcion:
      'Camiseta negra Nude Project de corte oversize en algodón grueso y cuello redondo. Al frente, el logo Nude Project con una cereza roja bordado en pequeño; en la espalda, cuatro cerezas en rojo, naranja, amarillo y rosa con efecto desgastado bajo NUDE PROJECT en blanco.',
    variantes: [
      {
        color: 'Negro',
        slug: 'negro',
        imagenes: [
          {
            archivo: 'nude-project-soho-tee-negro-espalda.jpg',
            alt: 'Camiseta negra Nude Project, vista de espalda de la prenda sola con cuatro cerezas de colores desgastadas y NUDE PROJECT en blanco',
          },
          {
            archivo: 'nude-project-soho-tee-negro-frente.jpg',
            alt: 'Camiseta negra Nude Project, vista frontal de la prenda sola con el logo Nude Project y una cereza roja bordados en el pecho',
          },
        ],
        disponible: true,
      },
    ],
    destacado: true,
    editorsPick: true,
  },
  {
    slug: 'aime-leon-dore-yankees-washed-logo-tee',
    nombre: 'Yankees Washed Logo Tee',
    marca: 'Aimé Leon Dore',
    categoria: 'hombre',
    tipo: 'camiseta',
    precio: 466000,
    tallas: [...TALLAS_HOMBRE],
    descripcion:
      'Camiseta Aimé Leon Dore en algodón grueso con lavado envejecido, corte amplio y cuello redondo acanalado. Al frente, el logo NY de los New York Yankees tono sobre tono en el pecho; en la espalda, NEW YORK en arco, un ramo de rosas y la firma Aimé Leon Dore, todo en el mismo tono.',
    variantes: [
      {
        color: 'Laurel Wreath',
        slug: 'laurel-wreath',
        imagenes: [
          {
            archivo: 'aime-leon-dore-yankees-washed-logo-tee-laurel-wreath-frente.jpg',
            alt: 'Camiseta Aimé Leon Dore verde salvia lavada, vista frontal de la prenda sola con el logo NY de los Yankees tono sobre tono en el pecho',
          },
          {
            archivo: 'aime-leon-dore-yankees-washed-logo-tee-laurel-wreath-espalda.jpg',
            alt: 'Camiseta Aimé Leon Dore verde salvia lavada, vista de espalda de la prenda sola con NEW YORK en arco, un ramo de rosas y la firma Aimé Leon Dore tono sobre tono',
          },
        ],
        disponible: true,
      },
    ],
    destacado: true,
    editorsPick: true,
  },
]

export const productos: Producto[] = validarCatalogo(catalogo)
