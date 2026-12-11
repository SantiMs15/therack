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
    tituloBuscador: 'Buzo Lacoste hombre con logo estampado',
    marca: 'Lacoste',
    categoria: 'hombre',
    tipo: 'buzo',
    precio: 444000,
    tallas: [...TALLAS_HOMBRE],
    descripcion:
      'Buzo Lacoste Classic Printed Crew Neck original en algodón, corte clásico y estampado Classic Logo al frente.\n\n' +
      'Tipo de prenda: buzo para hombre. Marca: Lacoste. Modelo: Classic Printed Crew Neck. Material: algodón. Color: verde oscuro. Corte: clásico. Cuello: redondo. Manga: larga. Estado: prenda original, nueva y con etiquetas. Cocodrilo grande al centro del pecho, con contorno blanco. Palabra Lacoste en tamaño mayor y palabra Paris debajo. Banda ajustada en cintura y puños.\n\n' +
      'Estampado frontal de cocodrilo verde con boca roja. Texto Lacoste Paris en letras blancas. Espalda lisa. Cuello redondo, puños y cintura en verde oscuro, con ajuste. Cocodrilo pequeño en la manga izquierda, cerca del puño. Corte recto. Manga larga. Etiqueta interior blanca de marca. Contraste de blanco y verde claro sobre verde oscuro. Dibujo con escamas y dientes visibles. Bajo ajustado a la cadera. Manga sin estampado. Sin capucha, cremallera ni bolsillos. Disponible en Colombia, con envío gratis a todo el país.',
    variantes: [
      {
        color: 'Verde',
        slug: 'verde',
        mpn: 'SH5636-51',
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
    tituloBuscador: 'Buzo Tommy Hilfiger hombre de medio cierre',
    marca: 'Tommy Hilfiger',
    categoria: 'hombre',
    tipo: 'buzo',
    precio: 451000,
    tallas: [...TALLAS_HOMBRE],
    descripcion:
      'Buzo Tommy Hilfiger de algodón, cuello alto acanalado con cremallera hasta el pecho y bandera bordada en el costado.\n\n' +
      'Tipo de prenda: buzo de medio cierre para hombre. Marca: Tommy Hilfiger. Modelo: Classic Quarter-Zip Sweater. Material: algodón. Color: beige o borgoña. Corte: recto. Cuello: alto. Manga: larga. Estado: prenda original, nueva y con etiquetas. Superficie uniforme. Cuello con uso abierto o cerrado. Bandera en rojo, blanco y azul. Sin estampado ni texto en el frente.\n\n' +
      'Tejido liso en cuerpo y mangas. Cuello, puños y cintura acanalados, con ajuste. Cremallera metálica hasta la mitad del pecho. Bandera bordada pequeña en el pecho. Cinta a rayas en la parte trasera del cuello. Costura triangular en la espalda. Corte recto. Manga larga, más angosta hacia el puño. Cierre con tirador metálico. Cuello doblable hacia afuera con cremallera abierta. Color uniforme en cuerpo, mangas y cuello. Espalda sin estampado. Sin bolsillos. Disponible en Colombia, con envío gratis a todo el país.',
    variantes: [
      {
        color: 'Beige',
        slug: 'beige',
        mpn: '78J9329-AFA',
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
        mpn: '78J9329-VLP',
        // Su propio precio: la hoja lo calcula con su costo, unos centavos
        // de dolar por encima del beige.
        precio: 452000,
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
    tituloBuscador: 'Suéter Tommy Hilfiger hombre medio cierre',
    marca: 'Tommy Hilfiger',
    categoria: 'hombre',
    tipo: 'buzo',
    precio: 533000,
    tallas: [...TALLAS_HOMBRE],
    descripcion:
      'Buzo Tommy Hilfiger de punto texturizado en algodón, cuello alto con cremallera hasta el pecho y bandera bordada en el costado.\n\n' +
      'Tipo de prenda: buzo de medio cierre para hombre. Marca: Tommy Hilfiger. Modelo: Quarter-Zip Sweater. Material: algodón. Color: azul marino. Corte: recto. Cuello: alto. Manga: larga. Estado: prenda original, nueva y con etiquetas. Relieve más visible en hombros y mangas. Bandera en rojo, blanco y azul. Sin estampado ni texto en el frente. Un solo color en toda la prenda.\n\n' +
      'Cuello alto, puños y cintura en tejido liso y firme. Cuerpo y mangas en acanalado fino. Cremallera metálica hasta la mitad del pecho. Bandera bordada pequeña en el pecho. Costura triangular en la espalda, bajo el cuello. Corte recto. Manga larga, más angosta hacia el puño. Espalda lisa. Cuello doblable hacia afuera con cremallera abierta. Puños largos y cintura ancha. Sin bolsillos. Disponible en Colombia, con envío gratis a todo el país.',
    variantes: [
      {
        color: 'Azul marino',
        slug: 'azul-marino',
        mpn: 'MW39501-DW5',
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
    tituloBuscador: 'Chaqueta Tommy Hilfiger Regatta con capucha',
    marca: 'Tommy Hilfiger',
    categoria: 'hombre',
    tipo: 'chaqueta',
    // En Sale: el precio de la hoja es el rebajado.
    precio: 543000,
    precioAnterior: 680000,
    tallas: [...TALLAS_HOMBRE],
    descripcion:
      'Chaqueta Tommy Hilfiger resistente al agua, cuello alto con la capucha guardada dentro, cremallera con tapeta, bolsillos laterales, bajo y puños elásticos, Hilfiger bordado en rojo en el pecho y la bandera en la manga.\n\n' +
      'Es una chaqueta Tommy Hilfiger para hombre hecha para el clima de Bogotá: resiste la llovizna y, cuando el aguacero llega sin avisar, la capucha sale del cuello en un momento. Guardada, la chaqueta se ve limpia, con el cuello alto cerrado y nada colgando.\n\n' +
      'El azul marino con los detalles en rojo son los colores de la marca. Se lleva con jean, con chino o con sudadera, y encima de un buzo cuando el frío aprieta.\n\n' +
      'Manga larga. Cierre frontal completo. Puño con broche metálico. Palabra Hilfiger en rojo también en la parte trasera del cuello. Espalda lisa con una costura horizontal.',
    variantes: [
      {
        color: 'Azul marino',
        slug: 'azul-marino',
        mpn: '78J8297-FAP',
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
    tambienEn: ['mujer'],
    tipo: 'hoodie',
    precio: 583000,
    tallas: [...TALLAS_HOMBRE],
    descripcion:
      'Hoodie Essentials de Fear of God en tejido fleece de algodón, corte oversize, capucha forrada y el logo Essentials Fear of God en el pecho y en la espalda.\n\n' +
      'Tipo de prenda: hoodie con capucha. Marca: Fear of God Essentials. Modelo: Fleece Hoodie II. Material: fleece de algodón. Color: negro. Corte: oversize. Cuello: con capucha. Manga: larga. Estado: prenda original, nueva y con etiquetas. Logo pequeño al lado izquierdo del pecho. Logo grande en la espalda. Palabra Essentials en tamaño mayor y Fear of God debajo. Talla amplia: para un ajuste menos holgado, elegir una talla menos.\n\n' +
      'Hombro caído. Manga larga ancha, recogida en el puño. Capucha sin cordones. Frente liso, sin bolsillo canguro. Bolsillos en costuras laterales. Etiqueta negra en la parte trasera de la capucha. Cintura ajustada. Cuerpo ancho. Color negro con letras blancas. Tela gruesa, con caída firme. Etiqueta interior oscura. Sin cremallera ni estampados adicionales. Disponible en Colombia, con envío gratis a todo el país.',
    variantes: [
      {
        color: 'Negro',
        slug: 'negro',
        mpn: '192HO246250F',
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
    tambienEn: ['mujer'],
    tipo: 'camiseta',
    precio: 438000,
    tallas: [...TALLAS_HOMBRE],
    descripcion:
      'Camiseta Aimé Leon Dore en algodón color crudo, cuello redondo acanalado y corte recto. Lleva el escudo Unisphere de Queens estampado en verde: pequeño sobre el pecho y en grande en la espalda, con la firma Aimé Leon Dore y la leyenda Queens, New York · The World’s Borough.\n\n' +
      'El Unisphere es el globo de acero que se levantó en Flushing Meadows, Queens, para la Feria Mundial de 1964. Teddy Santis, el fundador de Aimé Leon Dore, creció en ese barrio, y por eso la espalda dice Queens, New York · The World’s Borough.\n\n' +
      'Es una camiseta Aimé Leon Dore original para llevar sola con jean o chino, o debajo de una camisa abierta. El color crudo, que la marca llama Pristine, deja que el verde del estampado mande.\n\n' +
      'Manga corta recta. Cuerpo de largo medio. Bajo recto. Dibujo de globo con árboles y torres, en un solo color verde. Firma de marca en letra cursiva. Frente liso, salvo logo pequeño al lado izquierdo del pecho.',
    variantes: [
      {
        color: 'Pristine (crudo)',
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
    tambienEn: ['mujer'],
    tipo: 'camiseta',
    precio: 257000,
    tallas: [
      { talla: 'M', gtin: '840415539661' },
      { talla: 'L', gtin: '840415539654' },
    ],
    descripcion:
      'Camiseta Pleasures negra en algodón, cuello redondo acanalado y corte holgado. Logo Pleasures en letra gótica arqueada en el pecho, aplicado en cuero sintético negro y tachonado con remaches plateados. Lavado desgastado.\n\n' +
      'Tipo de prenda: camiseta. Marca: Pleasures. Modelo: Twitch Studded Crewneck. Material: algodón. Color: negro con lavado desgastado. Corte: holgado. Cuello: redondo. Manga: corta. Estado: prenda original, nueva y con etiquetas. Letras altas y angostas, con terminación en punta. Remaches plateados en fila a lo largo de cada letra. Logo en forma de arco, de lado a lado del pecho. Contraste de metal sobre negro.\n\n' +
      'Manga corta ancha, con largo casi hasta el codo. Hombro caído. Cuerpo recto y holgado. Bajo recto con costura visible. Acabado lavado, con tono negro grisáceo cerca de cada costura. Logo aplicado a todo el ancho del pecho. Etiqueta interior de marca en color rojo. Parte inferior del frente lisa. Cuello ajustado. Contorno de cada letra recortado y aplicado sobre la tela. Mangas sin dibujos ni texto. Sin botones, cremallera ni bolsillos. Disponible en Colombia, con envío gratis a todo el país.',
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
    slug: 'pleasures-dynamic-short-sleeve-crewneck',
    nombre: 'Dynamic Short-Sleeve Crewneck',
    marca: 'Pleasures',
    categoria: 'hombre',
    tambienEn: ['mujer'],
    tipo: 'camiseta',
    precio: 290000,
    tallas: [
      { talla: 'M', gtin: '840415528870' },
      { talla: 'L', gtin: '840415528887' },
    ],
    descripcion:
      'Camiseta Pleasures negra en algodón grueso, cuello redondo acanalado, hombro caído y corte amplio. Dos angelitos pequeños en el pecho sobre el logo PLEASURES en gris. Mismo dibujo en grande en la espalda, bordado.\n\n' +
      'Tipo de prenda: camiseta. Marca: Pleasures. Modelo: Dynamic Short-Sleeve Crewneck. Material: algodón grueso. Color: negro. Corte: amplio. Cuello: redondo. Manga: corta. Estado: prenda original, nueva y con etiquetas. Dos angelitos en la espalda, uno con cigarrillo. Mismo dibujo en tamaño pequeño en el pecho. Palabra Pleasures en letra alta y angosta. Manga sin dibujos.\n\n' +
      'Manga corta muy ancha, con largo hasta el codo. Cuerpo cuadrado. Bajo recto. Dibujo trasero en tonos piel, café y dorado. Letras grises debajo del dibujo. Frente liso, con logo pequeño al lado izquierdo del pecho. Color negro. Etiqueta interior de marca en color rojo. Cuello ajustado. Contraste de color solo en pecho y espalda. Parte inferior lisa. Sin botones, cremallera ni bolsillos. Disponible en Colombia, con envío gratis a todo el país.',
    variantes: [
      {
        color: 'Negro',
        slug: 'negro',
        imagenes: [
          {
            archivo: 'pleasures-dynamic-short-sleeve-crewneck-negro-frente.jpg',
            alt: 'Camiseta Pleasures negra, vista frontal de la prenda sola con dos angelitos pequeños sobre el logo PLEASURES en gris en el pecho',
          },
          {
            archivo: 'pleasures-dynamic-short-sleeve-crewneck-negro-espalda.jpg',
            alt: 'Camiseta Pleasures negra, vista de espalda de la prenda sola con dos angelitos grandes bordados, uno fumando, sobre el logo PLEASURES en gris',
            // En el catalogo va la espalda: el estampado grande de atras es lo
            // que distingue la camiseta; el frente lleva solo un logo pequeno.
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
    slug: 'pleasures-neural-heavyweight-shirt',
    nombre: 'Neural Heavyweight Shirt',
    marca: 'Pleasures',
    categoria: 'hombre',
    tambienEn: ['mujer'],
    tipo: 'camiseta',
    precio: 249000,
    tallas: [
      { talla: 'S', gtin: '840415555258' },
      { talla: 'M', gtin: '840415555265' },
    ],
    descripcion:
      'Camiseta Pleasures negra en algodón pesado, cuello redondo acanalado, hombro caído y corte amplio. Logo PLEASURES pequeño en letra gótica blanca, en arco sobre el pecho. Mismo logo en grande en la espalda, de hombro a hombro.\n\n' +
      'Tipo de prenda: camiseta. Marca: Pleasures. Modelo: Neural Heavyweight Shirt. Material: algodón pesado. Color: negro. Corte: amplio. Cuello: redondo. Manga: corta. Estado: prenda original, nueva y con etiquetas. Letra gótica blanca en frente y espalda. Logo trasero de hombro a hombro, con primera y última letra sobre cada manga. Logo delantero en tamaño reducido.\n\n' +
      'Manga corta ancha, con largo casi hasta el codo. Cuerpo cuadrado, de largo corto. Bajo recto. Tela de peso alto, con caída firme. Letras blancas sobre fondo negro. Logo frontal pequeño y arqueado, al lado izquierdo del pecho. Espalda lisa debajo del logo. Etiqueta interior de marca en color rojo. Cuello ajustado. Parte inferior del frente sin dibujos. Sin botones, cremallera ni bolsillos. Disponible en Colombia, con envío gratis a todo el país.',
    variantes: [
      {
        color: 'Negro',
        slug: 'negro',
        imagenes: [
          {
            archivo: 'pleasures-neural-heavyweight-shirt-negro-frente.jpg',
            alt: 'Camiseta Pleasures negra, vista frontal de la prenda sola con el logo PLEASURES pequeño en letra gótica blanca en arco sobre el pecho',
          },
          {
            archivo: 'pleasures-neural-heavyweight-shirt-negro-espalda.jpg',
            alt: 'Camiseta Pleasures negra, vista de espalda de la prenda sola con el logo PLEASURES grande en letra gótica blanca de hombro a hombro, bajando por las mangas',
            // En el catalogo va la espalda: el estampado grande de atras es lo
            // que distingue la camiseta; el frente lleva solo un logo pequeno.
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
    slug: 'tommy-hilfiger-cable-knit-quarter-zip-sweater',
    nombre: 'Cable Knit Quarter-Zip Sweater',
    tituloBuscador: 'Suéter Tommy Hilfiger trenzado medio cierre',
    marca: 'Tommy Hilfiger',
    categoria: 'hombre',
    tipo: 'buzo',
    precio: 480000,
    tallas: [...TALLAS_HOMBRE],
    descripcion:
      'Buzo Tommy Hilfiger de punto trenzado en algodón, cuello alto con cremallera hasta el pecho, cinta tricolor en el cuello y bandera bordada en el costado.\n\n' +
      'Tipo de prenda: buzo de medio cierre para hombre. Marca: Tommy Hilfiger. Modelo: Cable Knit Quarter-Zip Sweater. Material: algodón en punto trenzado. Color: negro. Corte: recto. Cuello: alto. Manga: larga. Estado: prenda original, nueva y con etiquetas. Relieve trenzado de arriba abajo. Bandera en rojo, blanco y azul. Cinta tricolor en la parte trasera del cuello. Sin estampado ni texto en el frente.\n\n' +
      'Trenzas delgadas en sentido vertical, en frente, espalda y mangas. Cuello alto, puños y cintura en acanalado fino, con ajuste. Cremallera hasta la mitad del pecho. Bandera bordada pequeña en el pecho. Corte recto. Manga larga. Color negro. Puños largos. Sin bolsillos. Disponible en Colombia, con envío gratis a todo el país.',
    variantes: [
      {
        color: 'Negro',
        slug: 'negro',
        mpn: 'XM05669-BDS',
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
    tambienEn: ['mujer'],
    tipo: 'buzo',
    precio: 396000,
    tallas: [
      { talla: 'XS', gtin: '8435674680906' },
      { talla: 'S', gtin: '8435674680913' },
      { talla: 'M', gtin: '8435674680920' },
      { talla: 'L', gtin: '8435674680937' },
      { talla: 'XL', gtin: '8435674680944' },
    ],
    descripcion:
      'Buzo de punto grueso Eme Studios en azul marino, cuello redondo acanalado y franja crema en pecho y mangas con EME tejido en burdeos al frente y STUDIOS en la espalda.\n\n' +
      'Eme Studios es una marca de Elche, en España, que creció con drops por redes antes de tener tienda propia. Este buzo tiene el aire de los suéteres universitarios de antes: una franja de otro color y letras tejidas, no estampadas, que se notan al tacto.\n\n' +
      'El azul marino con crema y burdeos combina con jean claro, con pantalón beige o con negro. La marca diseña con cortes sin género, así que lo llevan igual hombres y mujeres.\n\n' +
      'Franja horizontal crema en frente, espalda y mangas. Letras inclinadas en burdeos. Cuello, puños y cintura acanalados en azul marino. Hombro caído. Manga larga ancha, recogida en el puño. Cuerpo corto y ancho. Sin cremallera ni bolsillos.',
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
    tambienEn: ['mujer'],
    tipo: 'hoodie',
    precio: 612000,
    tallas: [
      { talla: 'XS', gtin: '8435780895720' },
      { talla: 'S', gtin: '8435780895737' },
      { talla: 'M', gtin: '8435780895744' },
      { talla: 'L', gtin: '8435780895751' },
      { talla: 'XL', gtin: '8435780895768' },
    ],
    descripcion:
      'Hoodie oversize Nude Project en algodón afelpado, capucha con cordones y bolsillo canguro con cereza bordada tono sobre tono. En la espalda, NudeProject® en arco aplicado tono sobre tono con borde deshilachado.\n\n' +
      'Tipo de prenda: hoodie con capucha. Marca: Nude Project. Modelo: Marble Hoodie. Material: algodón afelpado. Color: marfil. Corte: oversize. Cuello: con capucha. Manga: larga. Estado: prenda original, nueva y con etiquetas. Frente sin texto. Nombre de marca en arco en la espalda, de lado a lado. Borde deshilachado en cada letra. Bordado y aplicación del mismo tono de la tela.\n\n' +
      'Capucha amplia con ojales metálicos y cordones del mismo color. Hombro caído. Manga larga ancha, recogida en el puño. Cintura ajustada y acanalada. Cuerpo ancho, de largo corto. Bolsillo canguro frontal grande. Cereza bordada en la esquina superior del bolsillo. Etiqueta interior negra. Color marfil en toda la prenda. Capucha con costura central. Puños acanalados. Sin cremallera. Disponible en Colombia, con envío gratis a todo el país.',
    variantes: [
      {
        color: 'Marfil',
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
    tambienEn: ['mujer'],
    tipo: 'buzo',
    precio: 719000,
    tallas: [
      { talla: 'L', gtin: '8447679019001' },
    ],
    descripcion:
      'Buzo de punto acanalado grueso Nude Project, cuello redondo y puños con ojal para el pulgar. Al frente, NUDE PROJECT y "by artists for artists" bordados en negro con una cereza roja; en la espalda, parche de la marca bajo el cuello.\n\n' +
      'Tipo de prenda: buzo de punto. Marca: Nude Project. Modelo: Wavy Knit Sweater. Material: punto acanalado grueso. Color: marfil. Corte: oversize. Cuello: redondo. Manga: larga. Estado: prenda original, nueva y con etiquetas. Nombre de marca en letras negras al centro del pecho. Frase by artists for artists debajo. Cereza roja bordada. Ojal para el pulgar en cada puño.\n\n' +
      'Cuerpo corto y ancho. Hombro caído. Manga larga y amplia. Acanalado vertical en toda la prenda. Cuello redondo, puños y cintura con mayor ajuste. Recuadro pequeño con nombre de marca en la espalda, bajo el cuello. Etiqueta interior café. Color marfil, con bordado negro y rojo. Sin botones ni bolsillos. Disponible en Colombia, con envío gratis a todo el país.',
    variantes: [
      {
        color: 'Marfil',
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
    tambienEn: ['mujer'],
    tipo: 'camiseta',
    precio: 396000,
    tallas: [
      { talla: 'XS', gtin: '8447679037975' },
      { talla: 'S', gtin: '8447679037982' },
    ],
    descripcion:
      'Camiseta negra Nude Project de corte oversize en algodón grueso y cuello redondo. Al frente, el logo Nude Project con una cereza roja bordado en pequeño; en la espalda, cuatro cerezas en rojo, naranja, amarillo y rosa con efecto desgastado bajo NUDE PROJECT en blanco.\n\n' +
      'Tipo de prenda: camiseta. Marca: Nude Project. Modelo: Soho Tee. Material: algodón grueso. Color: negro. Corte: oversize. Cuello: redondo. Manga: corta. Estado: prenda original, nueva y con etiquetas. Cerezas en rojo, naranja, amarillo y rosa. Trazos irregulares, con efecto desgastado. Nombre de marca en blanco. Logo bordado al centro del pecho, con una cereza roja pequeña.\n\n' +
      'Manga corta ancha, con largo casi hasta el codo. Cuerpo cuadrado, de largo corto. Cuello redondo acanalado. Bajo recto. Cuatro cerezas dibujadas a trazos en la espalda, cada una con borde de otro color. Nombre de marca al centro del dibujo. Frente liso con logo pequeño. Etiqueta interior blanca. Sin botones ni bolsillos. Disponible en Colombia, con envío gratis a todo el país.',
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
    tambienEn: ['mujer'],
    tipo: 'camiseta',
    precio: 466000,
    tallas: [...TALLAS_HOMBRE],
    descripcion:
      'Camiseta Aimé Leon Dore en algodón grueso con lavado envejecido, corte amplio y cuello redondo acanalado. Al frente, el logo NY de los New York Yankees tono sobre tono en el pecho; en la espalda, NEW YORK en arco, un ramo de rosas y la firma Aimé Leon Dore, todo en el mismo tono.\n\n' +
      'Aimé Leon Dore nació en Queens, y el béisbol de Nueva York aparece seguido en su ropa. Esta camiseta lleva el NY de los Yankees sin los colores del equipo: todo en un mismo tono, como si los lavados lo hubieran borrado con los años.\n\n' +
      'Viene en tres colores: Laurel wreath, un verde salvia que combina con crudo, beige, gris y jean; Naval academy, un azul oscuro deslavado, y Carbon, un negro lavado. Camiseta Aimé Leon Dore original, de corte amplio, para llevar sola o debajo de una camisa abierta.',
    variantes: [
      {
        color: 'Laurel wreath',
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
      {
        color: 'Naval academy',
        slug: 'naval-academy',
        imagenes: [
          {
            archivo: 'aime-leon-dore-yankees-washed-logo-tee-naval-academy-frente.jpg',
            alt: 'Camiseta Aimé Leon Dore azul oscuro lavada, vista frontal de la prenda sola con el logo NY de los Yankees tono sobre tono en el pecho',
          },
          {
            archivo: 'aime-leon-dore-yankees-washed-logo-tee-naval-academy-espalda.jpg',
            alt: 'Camiseta Aimé Leon Dore azul oscuro lavada, vista de espalda de la prenda sola con NEW YORK en arco, un ramo de rosas y la firma Aimé Leon Dore tono sobre tono',
          },
        ],
        disponible: true,
      },
      {
        color: 'Carbon',
        slug: 'carbon',
        imagenes: [
          {
            archivo: 'aime-leon-dore-yankees-washed-logo-tee-carbon-frente.jpg',
            alt: 'Camiseta Aimé Leon Dore negra lavada, vista frontal de la prenda sola con el logo NY de los Yankees negro sobre negro en el pecho',
          },
          {
            archivo: 'aime-leon-dore-yankees-washed-logo-tee-carbon-espalda.jpg',
            alt: 'Camiseta Aimé Leon Dore negra lavada, vista de espalda de la prenda sola con NEW YORK en arco, un ramo de rosas y la firma Aimé Leon Dore negro sobre negro',
          },
        ],
        disponible: true,
      },
    ],
    destacado: true,
    editorsPick: true,
  },
  {
    slug: 'diesel-cotton-sweatshirt-with-graphic-print',
    nombre: 'Cotton sweatshirt with graphic print',
    tituloBuscador: 'Buzo Diesel hombre con logo en aerosol',
    marca: 'Diesel',
    categoria: 'hombre',
    tipo: 'buzo',
    precio: 549000,
    tallas: ['L', 'XL'],
    descripcion:
      'Buzo Diesel de algodón, cuello redondo, hombro caído y corte amplio. Al frente, el logo DIESEL en blanco difuminado como pintura en aerosol que escurre hacia abajo, con la etiqueta roja de la marca en el pecho y en el cuello; la espalda va lisa en negro.\n\n' +
      'El logo Diesel es la firma de la marca desde los noventa, y aquí aparece corrido, como si lo hubieran pintado a mano y la pintura se hubiera chorreado. La etiqueta roja en el pecho es la misma que Diesel cose en sus jeans.\n\n' +
      'Buzo Diesel original para hombre, de algodón grueso para las tardes frías de Bogotá. Va con jean oscuro, pantalón negro o cargo, y unos tenis blancos.\n\n' +
      'Cuello, puños y cintura acanalados. Manga larga ancha, recogida en el puño. Cuerpo cuadrado. Letras en blanco con borde difuso, desde el pecho hasta la cintura. Etiqueta roja pequeña al lado izquierdo del pecho. Fondo negro. Espalda sin dibujos. Sin capucha ni bolsillos.',
    variantes: [
      {
        color: 'Multicolor',
        slug: 'multicolor',
        imagenes: [
          {
            archivo: 'diesel-cotton-sweatshirt-with-graphic-print-multicolor-frente.jpg',
            alt: 'Buzo Diesel negro, vista frontal de la prenda sola con el logo DIESEL en blanco difuminado que escurre hacia abajo y la etiqueta roja Diesel en el pecho',
          },
          {
            archivo: 'diesel-cotton-sweatshirt-with-graphic-print-multicolor-espalda.jpg',
            alt: 'Buzo Diesel negro, vista de espalda de la prenda sola, lisa',
          },
        ],
        disponible: true,
      },
    ],
    destacado: true,
    editorsPick: true,
  },
  {
    slug: 'diesel-sweatshirt-with-distressed-flocked-logo',
    nombre: 'Sweatshirt with Distressed Flocked Logo',
    tituloBuscador: 'Buzo Diesel hombre logo Oval D desgastado',
    marca: 'Diesel',
    categoria: 'hombre',
    tipo: 'buzo',
    precio: 672000,
    tallas: ['XS', 'S', 'M', 'L'],
    descripcion:
      'Buzo Diesel de algodón, cuello redondo acanalado, hombro caído y corte amplio. Al frente, el logo Oval D grande en afelpado con efecto desgastado, como si se hubiera cuarteado con los años; etiqueta roja Diesel en el cuello y espalda lisa.\n\n' +
      'El Oval D es el logo histórico de Diesel, que Glenn Martens recuperó al tomar la dirección creativa en 2020. Aquí va en afelpado, una textura suave y en relieve, y con partes que parecen caídas a propósito, para que el buzo se vea usado desde el primer día.\n\n' +
      'Viene en dos colores: negro lavado con el logo en blanco, y blanco con el logo en negro. Buzo Diesel original para hombre, de algodón grueso para el frío de Bogotá. Va con jean claro u oscuro, pantalón cargo o sudadera, y tenis blancos o negros.\n\n' +
      'Manga larga ancha. Cuello, puños y cintura acanalados, del mismo color del cuerpo. Logo ovalado a todo el ancho del pecho. Sin capucha ni bolsillos.',
    variantes: [
      {
        color: 'Negro',
        slug: 'negro',
        mpn: 'A130510DQAK9XX',
        tallas: ['XS', 'S', 'M'],
        imagenes: [
          {
            archivo: 'diesel-sweatshirt-with-distressed-flocked-logo-negro-frente.jpg',
            alt: 'Buzo Diesel negro lavado, vista frontal de la prenda sola con el logo Oval D grande en blanco desgastado al frente y la etiqueta roja Diesel en el cuello',
          },
          {
            archivo: 'diesel-sweatshirt-with-distressed-flocked-logo-negro-espalda.jpg',
            alt: 'Buzo Diesel negro lavado, vista de espalda de la prenda sola, lisa',
          },
        ],
        disponible: true,
      },
      {
        color: 'Blanco',
        slug: 'blanco',
        mpn: 'A130510DQAK141A',
        tallas: ['XS', 'M', 'L'],
        imagenes: [
          {
            archivo: 'diesel-sweatshirt-with-distressed-flocked-logo-blanco-frente.jpg',
            alt: 'Buzo Diesel blanco, vista frontal de la prenda sola con el logo Oval D grande en negro desgastado al frente y la etiqueta roja Diesel en el cuello',
          },
          {
            archivo: 'diesel-sweatshirt-with-distressed-flocked-logo-blanco-espalda.jpg',
            alt: 'Buzo Diesel blanco, vista de espalda de la prenda sola, lisa',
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
