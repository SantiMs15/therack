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
      'Buzo Lacoste Classic Printed Crew Neck original en algodón, corte clásico y estampado Classic Logo al frente.\n\n' +
      'Es un buzo Lacoste de cuello redondo para el día a día. El verde oscuro combina con jean azul, con negro y con beige, y el estampado al frente basta: no necesita más. En Bogotá se lleva solo en las mañanas frías o encima de una camiseta blanca cuando cae la tarde.\n\n' +
      'Lacoste nació en París en 1933 con el polo de piqué que René Lacoste usaba en la cancha, y el cocodrilo sigue siendo su firma. Este buzo Lacoste para hombre es original.',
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
    marca: 'Tommy Hilfiger',
    categoria: 'hombre',
    tipo: 'buzo',
    precio: 345000,
    tallas: [...TALLAS_HOMBRE],
    descripcion:
      'Buzo Tommy Hilfiger de algodón, cuello alto acanalado con cremallera hasta el pecho y bandera bordada en el costado.\n\n' +
      'El buzo medio cierre es de las prendas más reconocibles de Tommy Hilfiger. Abierto, deja ver el cuello de una camisa o de una camiseta; cerrado, abriga el cuello en las noches de Bogotá. Funciona con chino, con jean y hasta con pantalón de sudadera.\n\n' +
      'Lo tenemos en beige, el más fácil de combinar, y en borgoña, un color con más carácter para la temporada fría. Es un suéter Tommy Hilfiger original para hombre, un modelo de la marca que en Colombia casi no se consigue.',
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
      'Buzo Tommy Hilfiger de punto texturizado en algodón, cuello alto con cremallera hasta el pecho y bandera bordada en el costado.\n\n' +
      'Frente al modelo clásico, este buzo Tommy Hilfiger tiene un punto con más relieve, que se nota sobre todo en los hombros y las mangas y le da cara de suéter de invierno. El azul marino es el color de la casa, el mismo de la bandera.\n\n' +
      'Va sobre una camisa oxford o una camiseta blanca, con chino beige o jean. Buzo Tommy Hilfiger para hombre, original.',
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
    marca: 'Tommy Hilfiger',
    categoria: 'hombre',
    tipo: 'chaqueta',
    // En Sale: el precio de la hoja es el rebajado.
    precio: 435000,
    precioAnterior: 680000,
    tallas: [...TALLAS_HOMBRE],
    descripcion:
      'Chaqueta Tommy Hilfiger resistente al agua, cuello alto con la capucha guardada dentro, cremallera con tapeta, bolsillos laterales, bajo y puños elásticos, Hilfiger bordado en rojo en el pecho y la bandera en la manga.\n\n' +
      'Es una chaqueta Tommy Hilfiger para hombre hecha para el clima de Bogotá: resiste la llovizna y, cuando el aguacero llega sin avisar, la capucha sale del cuello en un momento. Guardada, la chaqueta se ve limpia, con el cuello alto cerrado y nada colgando.\n\n' +
      'El azul marino con los detalles en rojo son los colores de la marca. Se lleva con jean, con chino o con sudadera, y encima de un buzo cuando el frío aprieta.',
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
    tipo: 'hoodie',
    precio: 458000,
    tallas: [...TALLAS_HOMBRE],
    descripcion:
      'Hoodie Essentials de Fear of God en tejido fleece de algodón, corte oversize, capucha forrada y el logo Essentials Fear of God en el pecho y en la espalda.\n\n' +
      'El hoodie Essentials es la prenda que hizo conocida a Fear of God fuera de Los Ángeles: tela de peso y un corte amplio que se ve buscado, no descuidado. El negro es el más versátil de la línea, y el logo grande en blanco de la espalda es su único contraste.\n\n' +
      'Si buscas Fear of God Essentials en Colombia, este es original. Va con pantalón de sudadera, jean ancho o cargo. Viene amplio a propósito: si lo quieres menos holgado, considera una talla menos de la que usas.',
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
    tipo: 'camiseta',
    precio: 382000,
    tallas: [...TALLAS_HOMBRE],
    descripcion:
      'Camiseta Aimé Leon Dore en algodón color crudo, cuello redondo acanalado y corte recto. Lleva el escudo Unisphere de Queens estampado en verde: pequeño sobre el pecho y en grande en la espalda, con la firma Aimé Leon Dore y la leyenda Queens, New York · The World’s Borough.\n\n' +
      'El Unisphere es el globo de acero que se levantó en Flushing Meadows, Queens, para la Feria Mundial de 1964. Teddy Santis, el fundador de Aimé Leon Dore, creció en ese barrio, y por eso la espalda dice Queens, New York · The World’s Borough.\n\n' +
      'Es una camiseta Aimé Leon Dore original para llevar sola con jean o chino, o debajo de una camisa abierta. El color crudo, que la marca llama Pristine, deja que el verde del estampado mande.',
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
    tipo: 'camiseta',
    precio: 217000,
    tallas: [
      { talla: 'M', gtin: '840415539661' },
      { talla: 'L', gtin: '840415539654' },
    ],
    descripcion:
      'Camiseta Pleasures en algodón, cuello redondo acanalado y corte holgado. Cruza el pecho el logo Pleasures en letra gótica arqueada, aplicado en cuero sintético negro y tachonado con remaches plateados. En negro con lavado desgastado.\n\n' +
      'Es la camiseta con más ruido del catálogo. El lavado desgastado le da cara de camiseta vieja de concierto, y el logo tachonado la acerca al punk y al metal, referencias de siempre de Pleasures. Se lleva sola, con jean ancho o pantalón negro, y una chaqueta de cuero o de jean si hace frío.\n\n' +
      'Pleasures es una marca de Los Ángeles que casi no se ve en Colombia; la trajimos por prendas como esta.',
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
    tipo: 'camiseta',
    precio: 290000,
    tallas: [
      { talla: 'M', gtin: '840415528870' },
      { talla: 'L', gtin: '840415528887' },
    ],
    descripcion:
      'Camiseta Pleasures negra en algodón grueso, cuello redondo acanalado, hombro caído y corte amplio. Al frente, en el pecho, dos querubines pequeños sobre el logo PLEASURES en gris; en la espalda, los mismos querubines en grande, bordados, uno de ellos fumando, sobre el logo PLEASURES.\n\n' +
      'Los querubines son los del cuadro de Rafael que todo el mundo ha visto en postales, pero Pleasures les pone un cigarrillo y los cuelga sobre su logo. Esa mezcla de arte clásico con humor irreverente es muy de la marca.\n\n' +
      'Pleasures es una marca de Los Ángeles que casi no se ve en Colombia. Esta camiseta va con jean ancho, cargo o pantalón negro, y unos tenis gruesos.',
    variantes: [
      {
        color: 'Negro',
        slug: 'negro',
        imagenes: [
          {
            archivo: 'pleasures-dynamic-short-sleeve-crewneck-negro-frente.jpg',
            alt: 'Camiseta Pleasures negra, vista frontal de la prenda sola con dos querubines pequeños sobre el logo PLEASURES en gris en el pecho',
          },
          {
            archivo: 'pleasures-dynamic-short-sleeve-crewneck-negro-espalda.jpg',
            alt: 'Camiseta Pleasures negra, vista de espalda de la prenda sola con dos querubines grandes bordados, uno fumando, sobre el logo PLEASURES en gris',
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
    tipo: 'camiseta',
    precio: 249000,
    tallas: [
      { talla: 'S', gtin: '840415555258' },
      { talla: 'M', gtin: '840415555265' },
    ],
    descripcion:
      'Camiseta Pleasures negra en algodón pesado, cuello redondo acanalado, hombro caído y corte amplio. Al frente, el logo PLEASURES pequeño en letra gótica blanca, en arco sobre el pecho; en la espalda, el mismo logo en grande, de hombro a hombro, bajando por las mangas.\n\n' +
      'La letra gótica viene del metal y del tatuaje, dos referencias que Pleasures usa desde que empezó. Por delante la camiseta se ve sobria; el golpe está atrás, con el logo que abraza los hombros.\n\n' +
      'Pleasures es una marca de Los Ángeles que casi no se ve en Colombia. Esta camiseta va con jean ancho, cargo o pantalón negro, y unos tenis gruesos o botas.',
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
      'Buzo Tommy Hilfiger de punto trenzado en algodón, cuello alto con cremallera hasta el pecho, cinta tricolor en el cuello y bandera bordada en el costado.\n\n' +
      'El punto trenzado es el de los suéteres de pescador y de los clubes de la costa este de Estados Unidos, y aquí llega con el cuello medio cierre de Tommy Hilfiger. Es un suéter Tommy Hilfiger para cuando baja la temperatura.\n\n' +
      'En negro se ve más formal que en los colores claros: con camisa blanca debajo y jean, como en la foto, sirve para la oficina y para salir de noche.',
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
    tipo: 'buzo',
    precio: 396000,
    tallas: [
      { talla: 'XS', gtin: '8435674680906' },
      { talla: 'S', gtin: '8435674680913' },
      { talla: 'M', gtin: '8435674680920' },
      { talla: 'L', gtin: '8435674680937' },
      { talla: 'XL', gtin: '8435674680944' },
      { talla: 'XXL', gtin: '8435674680951' },
    ],
    descripcion:
      'Buzo de punto grueso Eme Studios en azul marino, cuello redondo acanalado y franja crema en pecho y mangas con EME tejido en burdeos al frente y STUDIOS en la espalda.\n\n' +
      'Eme Studios es una marca de Elche, en España, que creció con drops por redes antes de tener tienda propia. Este buzo tiene el aire de los suéteres universitarios de antes: una franja de otro color y letras tejidas, no estampadas, que se notan al tacto.\n\n' +
      'El azul marino con crema y burdeos combina con jean claro, con pantalón beige o con negro. La marca diseña con cortes sin género, así que lo llevan igual hombres y mujeres.',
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
    tallas: [
      { talla: 'XS', gtin: '8435780895720' },
      { talla: 'S', gtin: '8435780895737' },
      { talla: 'M', gtin: '8435780895744' },
      { talla: 'L', gtin: '8435780895751' },
      { talla: 'XL', gtin: '8435780895768' },
      { talla: 'XXL', gtin: '8435780895775' },
    ],
    descripcion:
      'Hoodie oversize Nude Project en algodón afelpado, capucha con cordones y bolsillo canguro con cereza bordada tono sobre tono. En la espalda, NudeProject® en arco aplicado tono sobre tono con borde deshilachado.\n\n' +
      'La cereza es la firma de Nude Project, la marca de Barcelona que empezó vendiendo camisetas por Instagram. En este hoodie va bordada en el bolsillo, tono sobre tono, y el arco de la espalda tiene un borde deshilachado que solo se ve de cerca.\n\n' +
      'Es un hoodie Nude Project original de corte oversize, lo que en España llaman sudadera. El marfil, un blanco roto, va con negro, con gris o con jean.',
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
    tipo: 'buzo',
    precio: 719000,
    tallas: [
      { talla: 'L', gtin: '8447679019001' },
    ],
    descripcion:
      'Buzo de punto acanalado grueso Nude Project, cuello redondo y puños con ojal para el pulgar. Al frente, NUDE PROJECT y "by artists for artists" bordados en negro con una cereza roja; en la espalda, parche de la marca bajo el cuello.\n\n' +
      'By artists for artists es el lema de Nude Project y aparece en casi todas sus prendas; aquí va bordado junto a la cereza roja, la firma de la marca. El punto acanalado grueso lo vuelve un buzo de abrigo, y el ojal del puño deja meter el pulgar para que la manga no se suba.\n\n' +
      'Es una pieza de Nude Project que todavía casi no se ve en Colombia. El marfil se lleva con jean oscuro, pantalón negro o cargo.',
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
    tipo: 'camiseta',
    precio: 396000,
    tallas: [
      { talla: 'XS', gtin: '8447679037975' },
      { talla: 'S', gtin: '8447679037982' },
    ],
    descripcion:
      'Camiseta negra Nude Project de corte oversize en algodón grueso y cuello redondo. Al frente, el logo Nude Project con una cereza roja bordado en pequeño; en la espalda, cuatro cerezas en rojo, naranja, amarillo y rosa con efecto desgastado bajo NUDE PROJECT en blanco.\n\n' +
      'Por delante es una camiseta negra casi lisa. La gracia está en la espalda: cuatro cerezas de colores con un desgastado que las hace ver como un estampado de años. La cereza es la firma de Nude Project, la marca que Bruno Casanovas y Álex Benlloch empezaron en Barcelona en 2018.\n\n' +
      'Camiseta Nude Project original de corte oversize, amplia de hombros y de cuerpo. Va con jean ancho, cargo o shorts.',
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
    marca: 'Diesel',
    categoria: 'hombre',
    tipo: 'buzo',
    precio: 549000,
    tallas: ['L', 'XL'],
    descripcion:
      'Buzo Diesel de algodón, cuello redondo, hombro caído y corte amplio. Al frente, el logo DIESEL en blanco difuminado como pintura en aerosol que escurre hacia abajo, con la etiqueta roja de la marca en el pecho y en el cuello; la espalda va lisa en negro.\n\n' +
      'El logo Diesel es la firma de la marca desde los noventa, y aquí aparece corrido, como si lo hubieran pintado a mano y la pintura se hubiera chorreado. La etiqueta roja en el pecho es la misma que Diesel cose en sus jeans.\n\n' +
      'Buzo Diesel original para hombre, de algodón grueso para las tardes frías de Bogotá. Va con jean oscuro, pantalón negro o cargo, y unos tenis blancos.',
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
    marca: 'Diesel',
    categoria: 'hombre',
    tipo: 'buzo',
    precio: 672000,
    tallas: ['XS', 'S', 'M', 'L'],
    descripcion:
      'Buzo Diesel de algodón, cuello redondo acanalado, hombro caído y corte amplio. Al frente, el logo Oval D grande en afelpado con efecto desgastado, como si se hubiera cuarteado con los años; etiqueta roja Diesel en el cuello y espalda lisa.\n\n' +
      'El Oval D es el logo histórico de Diesel, que Glenn Martens recuperó al tomar la dirección creativa en 2020. Aquí va en afelpado, una textura suave y en relieve, y con partes que parecen caídas a propósito, para que el buzo se vea usado desde el primer día.\n\n' +
      'Viene en dos colores: negro lavado con el logo en blanco, y blanco con el logo en negro. Buzo Diesel original para hombre, de algodón grueso para el frío de Bogotá. Va con jean claro u oscuro, pantalón cargo o sudadera, y tenis blancos o negros.',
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
