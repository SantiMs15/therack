import { TALLA_UNICA, TALLAS_HOMBRE, TALLAS_MUJER, validarCatalogo, type Producto } from './schema'

/**
 * PRENDAS AGOTADAS QUE PUEDEN VOLVER.
 *
 * Salieron de la hoja de inventario, pero la marca puede volver a traerse.
 * En vez de borrar la ficha (y mandar la URL a la pagina de la marca con un
 * 301), la ficha sigue publicada como AGOTADA:
 *
 *   - Google Merchant lee la web y el feed: ve `OutOfStock` / `out_of_stock`
 *     y deja de anunciarla, en vez de seguir mostrandola activa con la copia
 *     vieja que tenia de antes del 301.
 *   - La URL conserva lo que ya tenia ganado en el buscador.
 *   - El dia que vuelva, basta con mover el objeto a productos.ts y poner
 *     `disponible: true`.
 *
 * Donde se ven: su ficha (/producto/<slug>/<color>), la rejilla "Agotadas"
 * al final de la pagina de su marca y el feed de Merchant. NO entran en la
 * portada, el catalogo, Editor's Picks ni llms.txt: ahi solo va lo que se
 * puede pedir.
 *
 * Toda variante de aqui tiene que ir con `disponible: false`; el test lo
 * comprueba.
 */
const catalogo: unknown[] = [
  {
    slug: 'karl-lagerfeld-fleece-logo-zip-sweater',
    nombre: 'Fleece Logo Zip Sweater',
    tituloBuscador: 'Buzo Karl Lagerfeld hombre de medio cierre',
    marca: 'Karl Lagerfeld',
    categoria: 'hombre',
    tipo: 'buzo',
    // En Sale: el precio de la hoja es el rebajado.
    precio: 305000,
    precioAnterior: 750000,
    tallas: [...TALLAS_HOMBRE],
    descripcion:
      'Buzo Karl Lagerfeld en fleece de algodón, cuello alto con media cremallera, costura horizontal en el pecho, puños y bajo acanalados y el logo Karl Lagerfeld Paris en blanco en el pecho.',
    variantes: [
      {
        color: 'Negro',
        slug: 'negro',
        imagenes: [
          {
            archivo: 'karl-lagerfeld-fleece-logo-zip-sweater-negro-frente.jpg',
            alt: 'Buzo Karl Lagerfeld negro, vista frontal de la prenda sola con cuello alto, media cremallera y el logo Karl Lagerfeld Paris en blanco en el pecho',
          },
          {
            archivo: 'karl-lagerfeld-fleece-logo-zip-sweater-negro-espalda.jpg',
            alt: 'Buzo Karl Lagerfeld negro, vista de espalda de la prenda sola, lisa, con el cuello alto y los puños acanalados',
          },
        ],
        disponible: false,
      },
    ],
    destacado: true,
  },

  {
    slug: 'karl-lagerfeld-floating-chest-karl-graphic-tee',
    nombre: 'Floating Chest Karl Graphic Tee',
    tituloBuscador: 'Camiseta Karl Lagerfeld hombre figura Karl',
    marca: 'Karl Lagerfeld',
    categoria: 'hombre',
    tipo: 'camiseta',
    // En Sale: el precio de la hoja es el rebajado.
    precio: 230000,
    precioAnterior: 319900,
    tallas: [...TALLAS_HOMBRE],
    descripcion:
      'Camiseta Karl Lagerfeld en algodón, cuello redondo, manga corta y la figura de Karl con gafas oscuras estampada en pequeño sobre el pecho.',
    variantes: [
      {
        color: 'Negro',
        slug: 'negro',
        imagenes: [
          {
            archivo: 'karl-lagerfeld-floating-chest-karl-graphic-tee-negro-frente.jpg',
            alt: 'Camiseta Karl Lagerfeld negra, vista frontal de la prenda sola con la figura de Karl con gafas oscuras estampada en el pecho',
          },
          {
            archivo: 'karl-lagerfeld-floating-chest-karl-graphic-tee-negro-espalda.jpg',
            alt: 'Camiseta Karl Lagerfeld negra, vista de espalda de la prenda sola, lisa',
          },
        ],
        disponible: false,
      },
    ],
    destacado: true,
    // En las dos primeras filas de Destacados.
    arriba: true,
  },

  {
    slug: 'karl-lagerfeld-monogram-figure-hoodie',
    nombre: 'Karl Monogram Figure Hoodie',
    marca: 'Karl Lagerfeld',
    categoria: 'hombre',
    tipo: 'hoodie',
    // En Sale: el precio de la hoja es el rebajado.
    precio: 325000,
    precioAnterior: 719900,
    tallas: [...TALLAS_HOMBRE],
    descripcion:
      'Hoodie Karl Lagerfeld en felpa de algodón, capucha con cordones, bolsillo canguro y la figura de Karl rellena del monograma en blanco y gris al frente, con Karl Lagerfeld Paris debajo.',
    variantes: [
      {
        color: 'Negro',
        slug: 'negro',
        imagenes: [
          {
            archivo: 'karl-lagerfeld-monogram-figure-hoodie-negro-frente.jpg',
            alt: 'Hoodie Karl Lagerfeld negro, vista frontal de la prenda sola con capucha de cordones, bolsillo canguro y la figura de Karl con monograma blanco y gris en el pecho',
          },
          {
            archivo: 'karl-lagerfeld-monogram-figure-hoodie-negro-modelo.jpg',
            alt: 'Hoodie Karl Lagerfeld negro puesto, plano medio de un modelo que lo lleva con jeans azules y una mano en el bolsillo',
          },
        ],
        disponible: false,
      },
    ],
    destacado: true,
  },

  {
    slug: 'karl-lagerfeld-fleece-karl-armor-hoodie',
    nombre: 'Fleece Karl Armor Hoodie',
    tituloBuscador: 'Hoodie Karl Lagerfeld Karl con armadura',
    marca: 'Karl Lagerfeld',
    categoria: 'hombre',
    tipo: 'hoodie',
    // En Sale: el precio de la hoja es el rebajado.
    precio: 315000,
    precioAnterior: 719900,
    tallas: [...TALLAS_HOMBRE],
    descripcion:
      'Hoodie Karl Lagerfeld en fleece de algodón, capucha con cordones, bolsillo canguro y Karl vestido de caballero con armadura, escudo y espada estampado en blanco al frente, con Karl Lagerfeld Paris debajo.',
    variantes: [
      {
        color: 'Negro',
        slug: 'negro',
        imagenes: [
          {
            archivo: 'karl-lagerfeld-fleece-karl-armor-hoodie-negro-frente.jpg',
            alt: 'Hoodie Karl Lagerfeld negro, vista frontal de la prenda sola con capucha de cordones, bolsillo canguro y Karl con armadura de caballero, escudo y espada estampado en blanco en el pecho',
          },
          {
            archivo: 'karl-lagerfeld-fleece-karl-armor-hoodie-negro-espalda.jpg',
            alt: 'Hoodie Karl Lagerfeld negro, vista de espalda de la prenda sola, lisa, con la capucha',
          },
        ],
        disponible: false,
      },
    ],
    destacado: true,
  },

  {
    slug: 'karl-lagerfeld-adele-small-bucket-handbag',
    nombre: 'Adele Small Bucket Handbag',
    tituloBuscador: 'Bolso Karl Lagerfeld Adele tipo bucket',
    marca: 'Karl Lagerfeld',
    categoria: 'accesorios',
    tambienEn: ['mujer'],
    tipo: 'bolso',
    // En Sale: el precio de la hoja es el rebajado.
    precio: 450000,
    precioAnterior: 760000,
    tallas: [TALLA_UNICA],
    descripcion:
      'Bolso tipo bucket Karl Lagerfeld en negro, cierre de cordón, asa corta y correa larga ajustable con el logo Karl Lagerfeld Paris, apliques metálicos de corazones, flores y la firma Karl, y forro estampado con bolsillo interior.',
    variantes: [
      {
        color: 'Negro',
        slug: 'negro',
        imagenes: [
          {
            archivo: 'karl-lagerfeld-adele-small-bucket-handbag-negro-frente.jpg',
            alt: 'Bolso bucket Karl Lagerfeld negro, vista frontal con cierre de cordón, apliques plateados de corazones y la firma Karl y correa con el logo en blanco y negro',
          },
          {
            archivo: 'karl-lagerfeld-adele-small-bucket-handbag-negro-modelo.jpg',
            alt: 'Modelo de cuerpo entero con el bolso Karl Lagerfeld negro cruzado con la correa del logo, top y pantalón blancos',
          },
          {
            archivo: 'karl-lagerfeld-adele-small-bucket-handbag-negro-interior.jpg',
            alt: 'Bolso Karl Lagerfeld negro abierto visto desde arriba, con el forro gris estampado con la silueta de Karl y un bolsillo para tarjetas',
          },
        ],
        disponible: false,
      },
    ],
    destacado: true,
    // En las dos primeras filas de Destacados.
    arriba: true,
  },

  {
    slug: 'karl-lagerfeld-maybelle-crossbody',
    nombre: 'Maybelle Crossbody',
    tituloBuscador: 'Bolso Karl Lagerfeld Maybelle cruzado',
    marca: 'Karl Lagerfeld',
    categoria: 'accesorios',
    tambienEn: ['mujer'],
    tipo: 'bolso',
    precio: 370000,
    tallas: [TALLA_UNICA],
    descripcion:
      'Bolso cruzado Karl Lagerfeld en negro, cubierto de pedrería con la firma Karl en cristales blancos, dos compartimentos con cremallera, forro estampado y correa ajustable con el logo Karl Lagerfeld Paris.',
    variantes: [
      {
        color: 'Negro',
        slug: 'negro',
        imagenes: [
          {
            archivo: 'karl-lagerfeld-maybelle-crossbody-negro-frente.jpg',
            alt: 'Bolso cruzado Karl Lagerfeld negro, vista frontal cubierta de pedrería con la firma Karl en cristales blancos y el logo arriba',
          },
          {
            archivo: 'karl-lagerfeld-maybelle-crossbody-negro-interior.jpg',
            alt: 'Bolso Karl Lagerfeld negro abierto visto desde arriba, con dos compartimentos con cremallera, forro estampado y la correa con el logo',
          },
        ],
        disponible: false,
      },
    ],
    destacado: true,
  },

  {
    slug: 'karl-lagerfeld-maybelle-small-crossbody-handbag',
    nombre: 'Maybelle Small Crossbody Handbag',
    tituloBuscador: 'Bolso Karl Lagerfeld Maybelle pequeño',
    marca: 'Karl Lagerfeld',
    categoria: 'accesorios',
    tambienEn: ['mujer'],
    tipo: 'bolso',
    precio: 400000,
    tallas: [TALLA_UNICA],
    descripcion:
      'Bolso cruzado pequeño Karl Lagerfeld en negro, con las caras de Karl y su gata Choupette bordadas en pedrería, logo Karl Lagerfeld Paris metálico, dos compartimentos con cremallera, forro estampado y correa ajustable.',
    variantes: [
      {
        color: 'Negro',
        slug: 'negro',
        imagenes: [
          {
            archivo: 'karl-lagerfeld-maybelle-small-crossbody-handbag-negro-frente.jpg',
            alt: 'Bolso cruzado Karl Lagerfeld negro, vista frontal con las caras de Karl y Choupette en pedrería y el logo metálico arriba',
          },
          {
            archivo: 'karl-lagerfeld-maybelle-small-crossbody-handbag-negro-interior.jpg',
            alt: 'Bolso Karl Lagerfeld negro abierto visto desde arriba, con dos compartimentos de cremallera plateada y forro estampado',
          },
        ],
        disponible: false,
      },
    ],
    destacado: true,
  },

  {
    slug: 'karl-lagerfeld-khloe-logo-backpack',
    nombre: 'Khloe Logo Backpack',
    tituloBuscador: 'Morral Karl Lagerfeld Khloe con logo',
    marca: 'Karl Lagerfeld',
    categoria: 'accesorios',
    tambienEn: ['mujer'],
    tipo: 'morral',
    precio: 532000,
    tallas: [TALLA_UNICA],
    descripcion:
      'Morral Karl Lagerfeld en negro con acabado granulado, herrajes dorados, bolsillo frontal con el nombre Karl Lagerfeld en relieve y apliques de Karl, Choupette y la torre Eiffel, asa superior y tiras ajustables con el logo tejido.',
    variantes: [
      {
        color: 'Negro',
        slug: 'negro',
        imagenes: [
          {
            archivo: 'karl-lagerfeld-khloe-logo-backpack-negro-frente.jpg',
            alt: 'Morral Karl Lagerfeld negro, vista frontal con el logo dorado arriba y el bolsillo con Karl Lagerfeld en relieve y los apliques de Karl y Choupette',
          },
          {
            archivo: 'karl-lagerfeld-khloe-logo-backpack-negro-lado.jpg',
            alt: 'Morral Karl Lagerfeld negro, vista de tres cuartos con las cremalleras doradas y una tira con el logo tejido',
          },
          {
            archivo: 'karl-lagerfeld-khloe-logo-backpack-negro-espalda.jpg',
            alt: 'Morral Karl Lagerfeld negro, vista de espalda con las dos tiras ajustables tejidas con el logo Karl Lagerfeld Paris y hebillas doradas',
          },
          {
            archivo: 'karl-lagerfeld-khloe-logo-backpack-negro-interior.jpg',
            alt: 'Morral Karl Lagerfeld negro abierto visto desde arriba, con forro negro, bolsillo interior con cremallera y etiqueta de la marca',
          },
        ],
        disponible: false,
      },
    ],
    destacado: true,
  },

  {
    slug: 'karl-lagerfeld-khloe-monogram-backpack',
    nombre: 'Khloe Monogram Backpack',
    tituloBuscador: 'Morral Karl Lagerfeld Khloe monograma',
    marca: 'Karl Lagerfeld',
    categoria: 'accesorios',
    tambienEn: ['mujer'],
    tipo: 'morral',
    precio: 532000,
    tallas: [TALLA_UNICA],
    descripcion:
      'Morral Karl Lagerfeld con el monograma de la L en gris y negro, ribetes negros, herrajes plateados, bolsillo frontal con los apliques de Karl y Choupette, asa superior y tiras ajustables con el logo tejido.',
    variantes: [
      {
        color: 'Gris',
        slug: 'gris',
        imagenes: [
          {
            archivo: 'karl-lagerfeld-khloe-monogram-backpack-gris-frente.jpg',
            alt: 'Morral Karl Lagerfeld con monograma gris y negro, vista frontal con el logo plateado arriba y los apliques de Karl y Choupette en el bolsillo',
          },
          {
            archivo: 'karl-lagerfeld-khloe-monogram-backpack-gris-lado.jpg',
            alt: 'Morral Karl Lagerfeld con monograma gris y negro, vista de tres cuartos con las cremalleras y una tira con el logo tejido',
          },
          {
            archivo: 'karl-lagerfeld-khloe-monogram-backpack-gris-espalda.jpg',
            alt: 'Morral Karl Lagerfeld con monograma gris y negro, vista de espalda con las tiras ajustables tejidas con el logo y hebillas plateadas',
          },
          {
            archivo: 'karl-lagerfeld-khloe-monogram-backpack-gris-interior.jpg',
            alt: 'Morral Karl Lagerfeld con monograma abierto visto desde arriba, con forro negro, bolsillos interiores y etiqueta de la marca',
          },
        ],
        disponible: false,
      },
    ],
    destacado: true,
  },

  {
    slug: 'karl-lagerfeld-logo-zip-up-polo-top',
    nombre: 'Logo Zip Up Polo Top',
    tituloBuscador: 'Polo Karl Lagerfeld mujer con cremallera',
    marca: 'Karl Lagerfeld',
    categoria: 'mujer',
    tipo: 'polo',
    precio: 270000,
    tallas: TALLAS_MUJER.map((talla) => ({ talla, disponible: talla !== 'XXL' })),
    descripcion:
      'Polo Karl Lagerfeld de mujer en punto acanalado blanco, cuello camisero con cremallera hasta el pecho, logo Karl Lagerfeld Paris bordado en negro y franjas laterales a rayas con el nombre Karl.',
    variantes: [
      {
        color: 'Blanco',
        slug: 'blanco',
        imagenes: [
          {
            archivo: 'karl-lagerfeld-logo-zip-up-polo-top-blanco-frente.jpg',
            alt: 'Polo Karl Lagerfeld blanco, vista frontal de la prenda sola con cremallera negra hasta el pecho, logo bordado y franjas laterales a rayas',
          },
          {
            archivo: 'karl-lagerfeld-logo-zip-up-polo-top-blanco-espalda.jpg',
            alt: 'Polo Karl Lagerfeld blanco, vista de espalda lisa con las franjas laterales a rayas y el nombre Karl',
          },
          {
            archivo: 'karl-lagerfeld-logo-zip-up-polo-top-blanco-modelo.jpg',
            alt: 'Polo Karl Lagerfeld blanco puesto, plano medio de una modelo que lo lleva con pantalón negro',
          },
        ],
        disponible: false,
      },
    ],
    destacado: true,
  },

  {
    slug: 'karl-lagerfeld-choupette-crewneck-sweatshirt',
    nombre: 'Choupette Crewneck Sweatshirt',
    tituloBuscador: 'Buzo Karl Lagerfeld mujer gata Choupette',
    marca: 'Karl Lagerfeld',
    categoria: 'mujer',
    tipo: 'buzo',
    precio: 319000,
    // Una sola pieza: la ficha la avisa como ultima talla.
    tallas: ['XS'],
    descripcion:
      'Buzo Karl Lagerfeld de mujer en felpa de algodón, corte amplio con hombros caídos, cuello redondo acanalado con pico y Choupette con gafas oscuras estampada en grande sobre el logo Karl Lagerfeld Paris.',
    variantes: [
      {
        color: 'Negro',
        slug: 'negro',
        imagenes: [
          {
            archivo: 'karl-lagerfeld-choupette-crewneck-sweatshirt-negro-frente.jpg',
            alt: 'Buzo Karl Lagerfeld negro, vista frontal de la prenda sola con Choupette con gafas oscuras estampada en el pecho y el logo Karl Lagerfeld Paris',
          },
          {
            archivo: 'karl-lagerfeld-choupette-crewneck-sweatshirt-negro-espalda.jpg',
            alt: 'Buzo Karl Lagerfeld negro, vista de espalda lisa de la prenda sola',
          },
          {
            archivo: 'karl-lagerfeld-choupette-crewneck-sweatshirt-negro-modelo.jpg',
            alt: 'Buzo Karl Lagerfeld negro con Choupette puesto, plano medio de una modelo que lo lleva con jean azul',
          },
        ],
        disponible: false,
      },
    ],
    destacado: true,
  },

  {
    slug: 'lacoste-intarsia-wool-sweater',
    nombre: 'Intarsia Branded Wool Sweater',
    tituloBuscador: 'Suéter Lacoste de lana con logo',
    marca: 'Lacoste',
    categoria: 'hombre',
    tipo: 'buzo',
    precio: 483000,
    tallas: [...TALLAS_HOMBRE],
    descripcion:
      'Buzo Lacoste en lana, cuello redondo acanalado, mangas raglán y el nombre Lacoste Paris tejido en intarsia sobre el pecho.',
    variantes: [
      {
        color: 'Crudo',
        slug: 'crudo',
        imagenes: [
          {
            archivo: 'lacoste-intarsia-wool-sweater-crudo-frente.jpg',
            alt: 'Buzo Lacoste de lana color crudo, vista frontal con el nombre Lacoste tejido en azul y verde y la palabra Paris en rosa debajo',
          },
          {
            archivo: 'lacoste-intarsia-wool-sweater-crudo-espalda.jpg',
            alt: 'Buzo Lacoste de lana color crudo, vista de espalda lisa, con las costuras raglán y el bajo acanalado a la vista',
          },
        ],
        disponible: false,
      },
    ],
    destacado: true,
  },

  {
    slug: 'lacoste-multi-print-fleece-hoodie',
    nombre: 'Multi Print Fleece Hoodie',
    tituloBuscador: 'Buzo Lacoste con capota estampado',
    marca: 'Lacoste',
    categoria: 'hombre',
    tipo: 'hoodie',
    precio: 405000,
    tallas: [...TALLAS_HOMBRE],
    descripcion:
      'Hoodie Lacoste en tejido fleece, capucha ajustable, bolsillo canguro y estampado Jeu Set et Match en pecho y espalda.',
    variantes: [
      {
        color: 'Negro',
        slug: 'negro',
        imagenes: [
          {
            archivo: 'lacoste-multi-print-fleece-hoodie-negro-frente.jpg',
            alt: 'Hoodie Lacoste Multi Print Fleece negro, vista frontal con capucha, bolsillo canguro y el logo Jeu Set et Match bordado en el pecho',
          },
          {
            archivo: 'lacoste-multi-print-fleece-hoodie-negro-espalda.jpg',
            alt: 'Hoodie Lacoste Multi Print Fleece negro, vista de espalda con el estampado grande Lacoste Jeu Set et Match y el cocodrilo en blanco',
            // En el catalogo va la espalda: el estampado grande distingue esta
            // prenda de un hoodie negro cualquiera, el frente no.
            portada: true,
          },
        ],
        // Del negro quedan la L y la XL; el blanco tiene todas.
        tallas: ['L', 'XL'],
        disponible: false,
      },
      {
        color: 'Blanco',
        slug: 'blanco',
        imagenes: [
          {
            archivo: 'lacoste-multi-print-fleece-hoodie-blanco-frente.jpg',
            alt: 'Hoodie Lacoste Multi Print Fleece blanco, vista frontal con capucha de cordones, bolsillo canguro y Jeu Set et Match con el cocodrilo verde en el pecho',
          },
          {
            archivo: 'lacoste-multi-print-fleece-hoodie-blanco-espalda.jpg',
            alt: 'Hoodie Lacoste Multi Print Fleece blanco, vista de espalda con el estampado grande Lacoste Jeu Set et Match y el cocodrilo en negro',
            // Igual que en el negro: la espalda es la que identifica la prenda.
            portada: true,
          },
        ],
        disponible: false,
      },
    ],
    destacado: true,
  },

  {
    slug: 'lacoste-striped-cable-knit-polo',
    nombre: 'Striped Cable Knit Polo',
    tituloBuscador: 'Polo Lacoste mujer de punto a rayas',
    marca: 'Lacoste',
    categoria: 'mujer',
    tipo: 'polo',
    precio: 285000,
    // Toda la escala de mujer. La M sigue a la vista, tachada: que la prenda
    // llegue de la XXS a la XXL importa aunque hoy falte una talla del medio.
    tallas: TALLAS_MUJER.map((talla) => ({ talla, disponible: talla !== 'M' })),
    descripcion:
      'Polo Lacoste de punto trenzado en algodón, cuello y puños con ribete blanco en contraste, tres botones y cocodrilo bordado en el pecho.',
    variantes: [
      {
        color: 'Azul marino',
        slug: 'azul-marino',
        imagenes: [
          {
            archivo: 'lacoste-striped-cable-knit-polo-azul-marino-frente.jpg',
            alt: 'Polo Lacoste de punto trenzado azul marino, vista frontal de la prenda sola con el cuello ribeteado en blanco, tres botones y el cocodrilo bordado en el pecho',
          },
          {
            archivo: 'lacoste-striped-cable-knit-polo-azul-marino-modelo-busto.jpg',
            alt: 'Polo Lacoste de punto trenzado azul marino puesto, plano medio de una modelo que lo lleva con shorts vaqueros blancos',
            // En la rejilla va esta foto: la prenda sola no deja ver como cae
            // ni a que altura queda. La ficha abre por el frente, donde se
            // aprecian el punto y el cocodrilo, y sigue por esta.
            portada: true,
          },
          {
            archivo: 'lacoste-striped-cable-knit-polo-azul-marino-espalda.jpg',
            alt: 'Polo Lacoste de punto trenzado azul marino, vista de espalda de la prenda sola, lisa salvo el ribete blanco del cuello y de los puños',
          },
          {
            archivo: 'lacoste-striped-cable-knit-polo-azul-marino-modelo-completo.jpg',
            alt: 'Polo Lacoste de punto trenzado azul marino puesto, plano entero de una modelo con shorts vaqueros blancos y tenis blancos',
          },
        ],
        disponible: false,
      },
    ],
    destacado: true,
  },

  {
    slug: 'tommy-hilfiger-crewneck-favorite-t-shirt',
    nombre: 'Crewneck Favorite T-Shirt',
    tituloBuscador: 'Camiseta Tommy Hilfiger mujer cuello redondo',
    marca: 'Tommy Hilfiger',
    categoria: 'mujer',
    tipo: 'camiseta',
    precio: 120000,
    tallas: [...TALLAS_MUJER],
    descripcion:
      'Camiseta Tommy Hilfiger de algodón, cuello redondo acanalado, corte entallado y la bandera bordada en el pecho.',
    variantes: [
      {
        color: 'Azul marino',
        slug: 'azul-marino',
        imagenes: [
          {
            archivo: 'tommy-hilfiger-crewneck-favorite-t-shirt-azul-marino-frente.jpg',
            alt: 'Camiseta Tommy Hilfiger azul marino, vista frontal de la prenda sola con el cuello redondo y la bandera bordada en el pecho',
          },
          {
            archivo: 'tommy-hilfiger-crewneck-favorite-t-shirt-azul-marino-modelo.jpg',
            alt: 'Camiseta Tommy Hilfiger azul marino puesta, plano medio de una modelo que la lleva por dentro de unos jeans con cinturón negro',
            // Mismo criterio que el polo de punto trenzado: una camiseta lisa
            // azul marino sola no dice como cae ni a que altura queda, y en la
            // rejilla se confunde con cualquier otra. La ficha abre por el
            // frente, donde se ve la bandera bordada.
            portada: true,
          },
          {
            archivo: 'tommy-hilfiger-crewneck-favorite-t-shirt-azul-marino-espalda.jpg',
            alt: 'Camiseta Tommy Hilfiger azul marino, vista de espalda de la prenda sola, lisa, con el cuello acanalado',
          },
        ],
        disponible: false,
      },
    ],
    destacado: true,
  },

  {
    slug: 'essentials-fleece-hoodie',
    nombre: 'Fleece Hoodie',
    marca: 'Essentials',
    categoria: 'hombre',
    tipo: 'hoodie',
    precio: 420000,
    tallas: ['S', 'M', 'L', 'XL'],
    descripcion:
      'Hoodie Essentials de Fear of God en gris jaspeado, tejido fleece de algodón, corte oversize con hombros caídos, capucha sin cordones y puños y bajo acanalados. Lleva Fear of God Essentials en letras arqueadas sobre el pecho y la espalda lisa.',
    variantes: [
      {
        color: 'Heather Grey',
        slug: 'heather-grey',
        imagenes: [
          {
            archivo: 'essentials-fleece-hoodie-gris-frente.jpg',
            alt: 'Hoodie Essentials gris jaspeado, vista frontal de la prenda sola con capucha, corte oversize y Fear of God Essentials en letras arqueadas de color crudo sobre el pecho',
          },
          {
            archivo: 'essentials-fleece-hoodie-gris-espalda.jpg',
            alt: 'Hoodie Essentials gris jaspeado, vista de espalda, lisa y sin ningún logo',
          },
        ],
        disponible: false,
      },
    ],
    destacado: true,
  },

  {
    slug: 'aime-leon-dore-unisphere-waffle-thermal',
    nombre: 'Long-Sleeve Unisphere Waffle Thermal',
    marca: 'Aimé Leon Dore',
    categoria: 'hombre',
    tipo: 'buzo',
    precio: 645000,
    tallas: [...TALLAS_HOMBRE],
    descripcion:
      'Buzo Aimé Leon Dore en punto waffle azul marino, cuello redondo acanalado y puños y bajo en rib. Lleva el escudo Unisphere de Queens estampado en crudo: pequeño sobre el pecho y en grande en la espalda, con la firma Aimé Leon Dore y la leyenda Queens, New York · The World’s Borough.',
    variantes: [
      {
        color: 'Azul marino',
        slug: 'azul-marino',
        imagenes: [
          {
            archivo: 'aime-leon-dore-unisphere-waffle-thermal-azul-marino-frente.jpg',
            alt: 'Buzo Aimé Leon Dore de punto waffle azul marino, vista frontal de la prenda sola con el cuello redondo acanalado y el escudo Unisphere en crudo, pequeño, sobre el pecho',
          },
          {
            archivo: 'aime-leon-dore-unisphere-waffle-thermal-azul-marino-espalda.jpg',
            alt: 'Buzo Aimé Leon Dore de punto waffle azul marino, vista de espalda con el globo Unisphere y los árboles de Flushing Meadows estampados en crudo sobre la firma Aimé Leon Dore y la leyenda Queens, New York · The World’s Borough',
            // Igual que la camiseta Unisphere: el escudo grande de la espalda
            // es el que vende la prenda en la rejilla.
            portada: true,
          },
          {
            archivo: 'aime-leon-dore-unisphere-waffle-thermal-azul-marino-modelo-espalda.jpg',
            alt: 'Buzo Aimé Leon Dore de punto waffle azul marino puesto, plano medio de un modelo de espaldas que lo lleva con vaqueros claros',
          },
        ],
        disponible: false,
      },
    ],
    destacado: true,
  },

  {
    slug: 'aime-leon-dore-souvenir-tee',
    nombre: 'Aimé Souvenir Tee',
    marca: 'Aimé Leon Dore',
    categoria: 'hombre',
    tipo: 'camiseta',
    precio: 390000,
    tallas: [...TALLAS_HOMBRE],
    descripcion:
      'Camiseta Aimé Leon Dore en algodón blanco, cuello redondo acanalado y corte recto. Lleva AIMÉ en letra universitaria azul arqueada sobre el pecho, con NYC dentro de un óvalo azul marino debajo.',
    variantes: [
      {
        color: 'Blanco',
        slug: 'blanco',
        imagenes: [
          {
            archivo: 'aime-leon-dore-souvenir-tee-blanco-frente.jpg',
            alt: 'Camiseta Aimé Leon Dore blanca, vista frontal de la prenda sola con la palabra AIMÉ en letra universitaria azul arqueada y NYC dentro de un óvalo azul marino debajo',
          },
        ],
        disponible: false,
      },
    ],
    destacado: true,
  },

  {
    slug: 'aime-leon-dore-new-balance-geo-print-crewneck',
    nombre: 'Off-White New Balance Geo Print Crewneck',
    marca: ['Aimé Leon Dore', 'New Balance'],
    categoria: 'hombre',
    tipo: 'buzo',
    precio: 580000,
    tallas: TALLAS_HOMBRE.map((talla) => ({ talla, disponible: !['XS', 'XL', 'XXL'].includes(talla) })),
    descripcion:
      'Buzo Aimé Leon Dore × New Balance en punto de algodón color hueso, cuello redondo acanalado y puños y bajo en rib. Lleva el globo terráqueo de New Balance tramado en puntos grises, que cruza el pecho y baja por una manga, y la firma AIMÉ tejida abajo a la derecha.',
    variantes: [
      {
        color: 'Off-White',
        slug: 'off-white',
        imagenes: [
          {
            archivo: 'aime-leon-dore-geo-print-crewneck-off-white-frente.jpg',
            alt: 'Buzo Aimé Leon Dore × New Balance color hueso, vista frontal de la prenda sola con el globo terráqueo tramado en puntos grises cruzando el pecho y la firma AIMÉ tejida abajo a la derecha',
          },
          {
            archivo: 'aime-leon-dore-geo-print-crewneck-off-white-espalda.jpg',
            alt: 'Buzo Aimé Leon Dore × New Balance color hueso, vista de espalda con la otra mitad del globo tramado en puntos grises, que sigue desde el hombro hasta la manga',
          },
        ],
        disponible: false,
      },
    ],
    destacado: true,
  },

  {
    slug: 'kidsuper-studios-astronaut-tee',
    nombre: 'Astronaut Tee',
    marca: 'KidSuper Studios',
    categoria: 'hombre',
    tipo: 'camiseta',
    precio: 217000,
    tallas: ['M'],
    descripcion:
      'Camiseta KidSuper Studios en algodón color crudo, cuello redondo acanalado y corte holgado de hombro caído. Lleva al frente un astronauta pintado a mano en acuarela, flotando con un libro abierto, y la firma de la marca con la leyenda A discovery tour of our universe.',
    variantes: [
      {
        color: 'Blanco',
        slug: 'blanco',
        imagenes: [
          {
            archivo: 'kidsuper-studios-astronaut-tee-blanco-frente.jpg',
            alt: 'Camiseta KidSuper Studios color crudo, vista frontal de la prenda sola con un astronauta en acuarela azul y amarillo flotando con un libro abierto y la firma de la marca en azul a la derecha',
          },
        ],
        disponible: false,
      },
    ],
    destacado: true,
  },

  {
    slug: 'eme-studios-pinstripe-night-sky-knit-sweater',
    nombre: 'Pinstripe Night Sky Knit Sweater',
    marca: 'Eme Studios',
    categoria: 'hombre',
    // Corte sin genero: tambien sale en el catalogo de mujer.
    tambienEn: ['mujer'],
    tipo: 'buzo',
    precio: 441000,
    tallas: [...TALLAS_HOMBRE],
    descripcion:
      'Buzo Eme Studios de punto grueso a rayas finas blancas sobre azul marino, cuello redondo acanalado, hombro caído y corte amplio. Lleva EME en granate aplicado sobre el pecho. Unisex.',
    variantes: [
      {
        color: 'Azul marino',
        slug: 'azul-marino',
        imagenes: [
          {
            archivo: 'eme-studios-pinstripe-night-sky-knit-sweater-azul-marino-frente.jpg',
            alt: 'Buzo Eme Studios azul marino con rayas finas blancas, vista frontal de la prenda sola con EME en letras granate sobre el pecho',
          },
          {
            archivo: 'eme-studios-pinstripe-night-sky-knit-sweater-azul-marino-modelo-hombre.jpg',
            alt: 'Chico de cuerpo entero con el buzo Eme Studios azul marino a rayas y EME en granate, jean ancho y una gorra granate colgada del bolsillo',
          },
        ],
        disponible: false,
      },
    ],
    destacado: true,
  },

  {
    slug: 'tommy-hilfiger-back-flag-logo-pullover-hoodie',
    nombre: 'Back Flag Logo Pullover Hoodie',
    tituloBuscador: 'Buzo Tommy Hilfiger con capota y bandera',
    marca: 'Tommy Hilfiger',
    categoria: 'hombre',
    tipo: 'hoodie',
    precio: 370000,
    tallas: TALLAS_HOMBRE.map((talla) => ({ talla, disponible: ['XS', 'L', 'XL'].includes(talla) })),
    descripcion:
      'Hoodie Tommy Hilfiger en felpa de algodón, capucha con cordones, bolsillo canguro, bandera bordada al frente y gran bandera tricolor en la espalda con el nombre de la marca en relieve.',
    variantes: [
      {
        color: 'Crema',
        slug: 'crema',
        imagenes: [
          {
            archivo: 'tommy-hilfiger-back-flag-logo-pullover-hoodie-crema-frente.jpg',
            alt: 'Hoodie Tommy Hilfiger crema, vista frontal de la prenda sola con capucha de cordones, bolsillo canguro y la bandera bordada a la derecha',
          },
          {
            archivo: 'tommy-hilfiger-back-flag-logo-pullover-hoodie-crema-espalda.jpg',
            alt: 'Hoodie Tommy Hilfiger crema, vista de espalda con la gran bandera azul marino y roja y el nombre Tommy Hilfiger en relieve',
            // En el catalogo va la espalda: la bandera grande es la que da
            // nombre a la prenda.
            portada: true,
          },
        ],
        disponible: false,
      },
    ],
    destacado: true,
  },

  {
    slug: 'diesel-zip-shoulder-hoodie',
    nombre: 'Zip Shoulder Hoodie',
    tituloBuscador: 'Buzo Diesel con capota y cremalleras',
    marca: 'Diesel',
    categoria: 'hombre',
    tipo: 'hoodie',
    precio: 580000,
    tallas: TALLAS_HOMBRE.map((talla) => ({ talla, disponible: ['S', 'M', 'L', 'XL'].includes(talla) })),
    descripcion:
      'Hoodie Diesel en felpa de algodón, corte amplio con mangas raglán, paneles blancos con cremalleras en los hombros, capucha con cordones, bolsillo canguro y logo Diesel en el pecho.',
    variantes: [
      {
        color: 'Negro',
        slug: 'negro',
        imagenes: [
          {
            archivo: 'diesel-zip-shoulder-hoodie-negro-frente.jpg',
            alt: 'Hoodie Diesel negro, vista frontal de la prenda sola con paneles blancos y cremalleras en los hombros, bolsillo canguro y logo Diesel en el pecho',
          },
          {
            archivo: 'diesel-zip-shoulder-hoodie-negro-modelo.jpg',
            alt: 'Hoodie Diesel negro puesto, plano medio de un modelo que lo lleva con pantalón negro',
          },
        ],
        disponible: false,
      },
    ],
    destacado: true,
  },

  {
    slug: 'diesel-successful-living-hoodie',
    nombre: 'Successful Living Hoodie',
    tituloBuscador: 'Buzo Diesel con capota Successful Living',
    marca: 'Diesel',
    categoria: 'hombre',
    tipo: 'hoodie',
    precio: 460000,
    tallas: TALLAS_HOMBRE.map((talla) => ({ talla, disponible: ['S', 'M'].includes(talla) })),
    descripcion:
      'Hoodie Diesel en felpa de algodón, capucha con cordones, bolsillo canguro con costuras en contraste, logo Diesel en la manga y estampado Successful Living en la espalda, ambos en rosa.',
    variantes: [
      {
        color: 'Negro',
        slug: 'negro',
        imagenes: [
          {
            archivo: 'diesel-successful-living-hoodie-negro-frente.jpg',
            alt: 'Hoodie Diesel negro, vista frontal de la prenda sola con capucha de cordones, bolsillo canguro y el logo Diesel en rosa en la manga',
          },
          {
            archivo: 'diesel-successful-living-hoodie-negro-espalda.jpg',
            alt: 'Hoodie Diesel negro, vista de espalda de la prenda sola con el estampado Successful Living en rosa',
          },
          {
            archivo: 'diesel-successful-living-hoodie-negro-detalle.jpg',
            alt: 'Hoodie Diesel negro puesto, detalle de la manga con el logo Diesel en rosa y el bolsillo canguro',
          },
        ],
        disponible: false,
      },
    ],
    destacado: true,
  },

  {
    slug: 'adidas-szn-french-terry-loose-pants',
    nombre: 'SZN French Terry Loose Pants',
    tituloBuscador: 'Pantalón Adidas mujer de sudadera holgado',
    marca: 'Adidas',
    // Corte unisex: va en el catalogo de mujer y sale tambien en el de hombre.
    categoria: 'mujer',
    tambienEn: ['hombre'],
    tipo: 'pantalon',
    precio: 161000,
    tallas: [...TALLAS_HOMBRE],
    descripcion:
      'Pantalón Adidas en french terry de algodón, corte holgado, cintura elástica con cordón, puños elásticos en el tobillo y el logo Adidas tono sobre tono en la pierna.',
    variantes: [
      {
        color: 'Beige',
        slug: 'beige',
        imagenes: [
          {
            archivo: 'adidas-szn-french-terry-loose-pants-beige-frente.jpg',
            alt: 'Pantalón Adidas beige, vista frontal de la prenda sola con cintura elástica y cordón, puños en el tobillo y el logo Adidas en la pierna',
          },
          {
            archivo: 'adidas-szn-french-terry-loose-pants-beige-modelo.jpg',
            alt: 'Pantalón Adidas beige puesto, plano de la cintura para abajo de una persona que lo lleva con buzo a juego y tenis blancos',
          },
        ],
        disponible: false,
      },
    ],
    destacado: true,
  },

  {
    slug: 'adidas-adilenium-season-5-cargo-pants',
    nombre: 'Adilenium Season 5 Cargo Pants',
    tituloBuscador: 'Pantalón Adidas cargo Adilenium hombre',
    marca: 'Adidas',
    categoria: 'hombre',
    tipo: 'pantalon',
    precio: 330000,
    // Una sola pieza, en talla de cintura: la ficha la avisa como ultima talla.
    tallas: ['34'],
    descripcion:
      'Pantalón cargo Adidas Originals en ripstop negro, corte ancho, cintura elástica con botón, bolsillo cargo con el trébol bordado y franjas laterales estampadas con las tres rayas.',
    variantes: [
      {
        color: 'Negro',
        slug: 'negro',
        imagenes: [
          {
            archivo: 'adidas-adilenium-season-5-cargo-pants-negro-frente.jpg',
            alt: 'Pantalón cargo Adidas negro, vista frontal de la prenda sola con franjas laterales estampadas, las tres rayas y el bolsillo cargo con el trébol',
          },
          {
            archivo: 'adidas-adilenium-season-5-cargo-pants-negro-modelo.jpg',
            alt: 'Pantalón cargo Adidas negro puesto, plano de la cintura para abajo de un modelo con camiseta negra y tenis Superstar negros',
          },
          {
            archivo: 'adidas-adilenium-season-5-cargo-pants-negro-detalle.jpg',
            alt: 'Pantalón cargo Adidas negro puesto, detalle del bolsillo cargo con el trébol bordado sobre la franja estampada con las tres rayas',
          },
        ],
        disponible: false,
      },
    ],
    destacado: true,
  },

  {
    slug: 'adidas-adicolor-spacer-oversized-hoodie',
    nombre: 'Adicolor Spacer Oversized Hoodie',
    tituloBuscador: 'Buzo Adidas hombre con capota oversize',
    marca: 'Adidas',
    categoria: 'hombre',
    tipo: 'hoodie',
    precio: 266000,
    tallas: [...TALLAS_HOMBRE],
    descripcion:
      'Hoodie Adidas Originals de corte oversize en tejido spacer, cremallera completa, capucha con cordones, bolsillos canguro, las tres rayas en las mangas y el trébol en el pecho.',
    variantes: [
      {
        color: 'Negro',
        slug: 'negro',
        imagenes: [
          {
            archivo: 'adidas-adicolor-spacer-oversized-hoodie-negro-frente.jpg',
            alt: 'Hoodie Adidas negro con cremallera, vista frontal de la prenda sola con las tres rayas blancas en las mangas y el trébol blanco en el pecho',
          },
          {
            archivo: 'adidas-adicolor-spacer-oversized-hoodie-negro-modelo.jpg',
            alt: 'Hoodie Adidas negro puesto y abierto, plano medio de un modelo que lo lleva con camiseta negra y jean negro ancho',
          },
          {
            archivo: 'adidas-adicolor-spacer-oversized-hoodie-negro-modelo-espalda.jpg',
            alt: 'Hoodie Adidas negro puesto, vista de espalda lisa con la capucha caída y las rayas blancas en el hombro',
          },
        ],
        disponible: false,
      },
    ],
    destacado: true,
  },

  {
    slug: 'nike-flyfree-shield-101',
    nombre: 'Flyfree Shield 101',
    tituloBuscador: 'Gafas Nike Flyfree Shield deportivas',
    marca: 'Nike',
    // Accesorio sin genero: sale tambien en los catalogos de mujer y hombre.
    categoria: 'accesorios',
    tambienEn: ['mujer', 'hombre'],
    tipo: 'gafas',
    precio: 315000,
    tallas: [TALLA_UNICA],
    descripcion:
      'Gafas de sol deportivas Nike de media montura blanca, lente envolvente espejada Nike Max Optics en rojo y violeta y patillas azul marino con agarre.',
    variantes: [
      {
        color: 'Blanco',
        slug: 'blanco',
        imagenes: [
          {
            archivo: 'nike-flyfree-shield-101-blanco-frente.jpg',
            alt: 'Gafas Nike Flyfree Shield blancas, vista de frente con la lente envolvente espejada en rojo y violeta y el puente azul marino',
          },
          {
            archivo: 'nike-flyfree-shield-101-blanco-lado.jpg',
            alt: 'Gafas Nike Flyfree Shield blancas, vista de lado con la lente espejada, el swoosh negro y la patilla azul marino',
          },
        ],
        disponible: false,
      },
    ],
    destacado: true,
    // En las dos primeras filas de Destacados.
    arriba: true,
  },

  {
    slug: 'diesel-oval-d-sleeve-sweatshirt',
    nombre: 'Oval D Sleeve Sweatshirt',
    tituloBuscador: 'Buzo Diesel hombre logo Oval D en la manga',
    marca: 'Diesel',
    categoria: 'hombre',
    tipo: 'buzo',
    precio: 446000,
    tallas: ['L'],
    descripcion:
      'Buzo Diesel en felpa de algodón, corte amplio con hombros caídos, cuello redondo acanalado, etiqueta roja de la marca y logo Oval D metálico en la manga.',
    variantes: [
      {
        color: 'Negro',
        slug: 'negro',
        imagenes: [
          {
            archivo: 'diesel-oval-d-sleeve-sweatshirt-negro-frente.jpg',
            alt: 'Buzo Diesel negro, vista frontal de la prenda sola con cuello redondo, etiqueta roja en el cuello y el logo Oval D metálico en la manga',
          },
          {
            archivo: 'diesel-oval-d-sleeve-sweatshirt-negro-detalle.jpg',
            alt: 'Buzo Diesel negro puesto, detalle de perfil del hombro con el logo Oval D metálico en la manga',
          },
          {
            archivo: 'diesel-oval-d-sleeve-sweatshirt-negro-modelo.jpg',
            alt: 'Buzo Diesel negro puesto, plano medio de un modelo que lo lleva con pantalón negro de costuras blancas',
          },
        ],
        disponible: false,
      },
    ],
    destacado: true,
  },

  {
    slug: 'ralph-lauren-loopback-fleece-hoodie',
    nombre: 'Loopback Fleece Hoodie',
    tituloBuscador: 'Buzo Polo Ralph Lauren con capota',
    marca: 'Ralph Lauren',
    categoria: 'hombre',
    tipo: 'hoodie',
    precio: 312000,
    tallas: [...TALLAS_HOMBRE],
    descripcion:
      'Hoodie Polo Ralph Lauren en felpa loopback de algodón, capucha con cordones, bolsillo canguro y el jugador de polo bordado tono sobre tono en el pecho.',
    variantes: [
      {
        color: 'Crema',
        slug: 'crema',
        imagenes: [
          {
            archivo: 'ralph-lauren-loopback-fleece-hoodie-crema-frente.jpg',
            alt: 'Hoodie Polo Ralph Lauren crema, vista frontal de la prenda sola con capucha de cordones, bolsillo canguro y el jugador de polo bordado a la derecha',
          },
          {
            archivo: 'ralph-lauren-loopback-fleece-hoodie-crema-modelo.jpg',
            alt: 'Hoodie Polo Ralph Lauren crema puesto, plano medio de un modelo que lo lleva con camiseta blanca debajo, gorra beige y pantalón caqui',
          },
        ],
        disponible: false,
      },
    ],
    destacado: true,
  },

  {
    slug: 'diesel-ginn-crewneck-sweatshirt',
    nombre: 'Ginn Crewneck Sweatshirt',
    tituloBuscador: 'Buzo Diesel hombre Industry Denim Division',
    marca: 'Diesel',
    categoria: 'hombre',
    tipo: 'buzo',
    precio: 310000,
    tallas: ['M'],
    descripcion:
      'Buzo Diesel en felpa de algodón, cuello redondo acanalado y estampado Diesel Industry Denim Division en el pecho.',
    variantes: [
      {
        color: 'Azul marino',
        slug: 'azul-marino',
        imagenes: [
          {
            archivo: 'diesel-ginn-crewneck-sweatshirt-azul-marino-frente.jpg',
            alt: 'Buzo Diesel azul marino, vista frontal de la prenda sola con el estampado Diesel Industry Denim Division en azul y rojo en el pecho',
          },
          {
            archivo: 'diesel-ginn-crewneck-sweatshirt-azul-marino-modelo.jpg',
            alt: 'Buzo Diesel azul marino puesto, plano medio de frente de un modelo que lo lleva con jean gris',
          },
          {
            archivo: 'diesel-ginn-crewneck-sweatshirt-azul-marino-modelo-espalda.jpg',
            alt: 'Buzo Diesel azul marino puesto, vista de espalda lisa de un modelo que lo lleva con jean gris',
          },
        ],
        disponible: false,
      },
    ],
    destacado: true,
  },

  {
    slug: 'tommy-hilfiger-mixed-media-puffer-jacket',
    nombre: 'Men\'s Mixed-Media Puffer Jacket',
    tituloBuscador: 'Chaqueta Tommy Hilfiger hombre acolchada',
    marca: 'Tommy Hilfiger',
    categoria: 'hombre',
    tipo: 'chaqueta',
    precio: 515000,
    // Una sola talla, y es la que queda: la rejilla y la ficha lo avisan en
    // burdeos. No se declara la escala entera con las demas tachadas porque
    // de esta chaqueta no hay mas que esta pieza, y un rango tachado da a
    // entender que las otras tallas pueden volver.
    tallas: ['S'],
    // Comun a los dos colores: el negro es liso y brillante, el azul marino
    // lleva el monograma TH en jacquard. La ficha de cada uno ya dice su color.
    descripcion:
      'Chaqueta acolchada Tommy Hilfiger de tejido mixto: hombros y cuello en nylon mate, cuerpo acolchado. Cuello alto, cremallera completa con tirador de cinta bandera, dos bolsillos con cremallera y puños ajustables con velcro. En negro brillante o en azul marino con el monograma TH en jacquard.',
    variantes: [
      {
        color: 'Negro',
        slug: 'negro',
        imagenes: [
          {
            archivo: 'tommy-hilfiger-mixed-media-puffer-jacket-negro-frente.jpg',
            alt: 'Chaqueta acolchada Tommy Hilfiger Mixed-Media negra, vista frontal con el cuello alto levantado, la cremallera cerrada y la bandera Tommy bordada en el pecho',
          },
        ],
        disponible: false,
      },
      {
        color: 'Print Navy Jacquard',
        slug: 'print-navy-jacquard',
        imagenes: [
          {
            archivo: 'tommy-hilfiger-mixed-media-puffer-jacket-print-navy-jacquard-frente.jpg',
            alt: 'Chaqueta acolchada Tommy Hilfiger azul marino, vista frontal de la prenda sola con el canesú liso, el cuerpo y las mangas con el monograma TH en jacquard, la bandera en el pecho y el parche en la manga',
          },
          {
            archivo: 'tommy-hilfiger-mixed-media-puffer-jacket-print-navy-jacquard-modelo.jpg',
            alt: 'Chaqueta acolchada Tommy Hilfiger azul marino puesta, plano medio de un modelo con las manos en los bolsillos, camiseta blanca debajo y jeans claros',
          },
          {
            archivo: 'tommy-hilfiger-mixed-media-puffer-jacket-print-navy-jacquard-espalda.jpg',
            alt: 'Chaqueta acolchada Tommy Hilfiger azul marino, vista de espalda de la prenda sola con el canesú liso y el monograma TH en jacquard en el cuerpo y las mangas',
          },
        ],
        // Solo este color va a Sale: rebajado desde el precio del negro, que
        // sigue completo. Tambien una sola S.
        precio: 390000,
        precioAnterior: 515000,
        disponible: false,
      },
    ],
    destacado: true,
  },
]

export const agotados: Producto[] = validarCatalogo(catalogo)
