import { validarMarcas, type Marca } from './schema'

/**
 * EL ARCHIVO DE MARCAS.
 *
 * Todas las marcas que la tienda trae o va a traer, tengan hoy prendas o no.
 * Cada una tiene su pagina en /marca/<slug>/ y aparece en el menu de la
 * cabecera: el archivo cuenta de donde viene cada marca y por que la
 * escogimos, que es lo que hace falta para animarse con una que nunca se ha
 * visto en Colombia.
 *
 * El slug no se escribe: sale del nombre con la misma regla que las prendas
 * usan para enlazar a su marca, asi que "Tommy Hilfiger" en productos.ts y
 * aqui llevan a la misma pagina sin tener que coincidir a mano.
 *
 * `ficha` es el relato: origen, fundacion, fundadores, la propuesta en una
 * frase y el texto de por que la trajimos. Una marca sin ficha sigue teniendo
 * pagina -- con sus prendas, si las hay -- y dice que la ficha esta en camino.
 *
 * Sin `portada` va la foto de ciudad de reserva. Sin `galeria`, la pagina la
 * arma con las fotos de las prendas de la marca.
 *
 * Si algo esta mal -- una marca repetida, una prenda de una marca que no esta
 * aqui -- el build falla y dice cual.
 */
const archivo: unknown[] = [
  {
    nombre: 'Adidas',
    ficha: {
      pais: 'Alemania',
      ciudad: 'Herzogenaurach',
      fundacion: 1949,
      fundadores: ['Adolf Dassler'],
      propuesta:
        'Las tres rayas originales: de las pistas alemanas al streetwear, con el trébol de Adidas Originals.',
      lema: 'las tres rayas originales',
      texto: [
        'Adidas es una marca de Alemania. Adolf Dassler, Adi para todos, la fundó en 1949 en Herzogenaurach, el pueblo de Baviera donde ya hacía zapatillas para atletas desde los años veinte. El nombre sale de su apodo y su apellido.',
        'Las tres rayas nacieron como un refuerzo en el costado de la zapatilla y se volvieron la firma de la marca. En los setenta llegó el trébol, que hoy identifica a la línea Originals: la de los buzos con las rayas en las mangas, los pantalones de chándal y la Superstar.',
        'La trajimos por esa línea: ropa deportiva que ya es clásica, que se lleva con jean o con sudadera a juego, y que aquí se consigue original.',
      ],
    },
  },

  {
    nombre: 'Aimé Leon Dore',
    logo: 'aime-leon-dore-logo.svg',
    ficha: {
      pais: 'Estados Unidos',
      fundacion: 2014,
      fundadores: ['Teddy Santis'],
      propuesta:
        'El Nueva York de los noventa hecho ropa de todos los días: camisetas, buzos y gorras de Aimé Leon Dore.',
      lema: 'camisetas y buzos de Nueva York',
      descripcionBuscador:
        'Compra Aimé Leon Dore original en Colombia: camisetas de la marca de Nueva York. Envío gratis a todo el país. Pide por WhatsApp.',
      texto: [
        'Teddy Santis creció en Queens y montó la marca sin venir de la moda: abrió una tienda en el Lower East Side y se puso a vestir a la gente que ya conocía. Esa es toda la historia, y se nota en la ropa.',
        'Con los años llegaron las colaboraciones que la volvieron conocida fuera de Nueva York: los New Balance 550 que rescató del archivo y los Porsche 911 restaurados con sus colores. Aimé Leon Dore y Porsche, un carro y una marca de ropa, contando la misma idea de lujo tranquilo.',
        'El estilo de Aimé Leon Dore es clásico y sereno. Mezcla ropa deportiva con prendas más arregladas y tiene un aire nostálgico, de los noventa. Los colores son suaves y los logos casi siempre discretos, lo que le da un tono elegante sin volverse formal.',
        'Transmite calma y seguridad. Es ropa cómoda y cuidada en los detalles, para quien disfruta vestirse bien sin que parezca un esfuerzo.',
        'La trajimos porque hace prendas que se ven caras sin gritar el logo. Una camiseta de algodón grueso, un buzo de punto, una gorra con un bordado pequeño. Se ponen un lunes.',
      ],
    },
  },

  {
    nombre: 'AMBUSH',
  },

  {
    nombre: 'Asics',
    ficha: {
      pais: 'Japón',
      ciudad: 'Kobe',
      fundacion: 1949,
      fundadores: ['Kihachiro Onitsuka'],
      propuesta:
        'Tenis Asics originales para hombre y mujer: la amortiguación Gel, del Gel-Kayano y el Novablast para correr al Gel-NYC para la calle.',
      lema: 'tenis Gel-Kayano y Gel-NYC',
      texto: [
        'Asics es una marca de Japón. Su historia empieza en 1949 en Kobe, cuando Kihachiro Onitsuka se puso a hacer zapatillas de baloncesto. En 1977 su empresa se fusionó con otras dos y tomó el nombre de Asics, que sale de una frase en latín: anima sana in corpore sano, alma sana en cuerpo sano.',
        'Su sello es la amortiguación Gel, que se ve en la suela de casi todos sus tenis. Con ella hizo el Gel-Kayano, uno de los tenis de running más vendidos desde los noventa, y después el Gel-Nimbus y el Novablast. Hoy los modelos de archivo, como el Gel-Kayano 14, el Gel-NYC o el Gel-1130, se llevan más en la calle que en la pista.',
        'La trajimos porque son tenis técnicos que no se ven técnicos: se corre con ellos y se sale con ellos, y aquí se consiguen originales.',
      ],
    },
  },

  {
    nombre: 'Autry',
  },

  {
    nombre: 'Axel Arigato',
  },

  {
    nombre: 'Birkenstock',
    ficha: {
      pais: 'Alemania',
      fundacion: 1774,
      fundadores: ['Johann Adam Birkenstock'],
      propuesta:
        'Sandalias y zuecos Birkenstock originales, con la plantilla de corcho que se amolda al pie: la Arizona y el Boston.',
      lema: 'sandalias Arizona y zuecos Boston',
      texto: [
        'Birkenstock es una marca de Alemania. El primer zapatero de la familia, Johann Adam Birkenstock, aparece en los registros de una parroquia en 1774, y a finales del siglo XIX sus descendientes empezaron a hacer plantillas que seguían la forma del pie.',
        'De esa plantilla de corcho y látex sale todo lo demás. En 1973 llegó la Arizona, la sandalia Birkenstock de dos tiras que hoy es la más reconocible de la marca, y después el Boston, el zueco cerrado que se volvió de los más buscados. Son chanclas para unos y calzado de diario para otros.',
        'La trajimos porque es el calzado que se pone uno sin pensar y se amolda con el uso: con los años se vuelve más cómodo, no menos. Aquí se consigue Birkenstock original en Colombia.',
      ],
    },
  },

  {
    nombre: 'Calvin Klein',
    ficha: {
      pais: 'Estados Unidos',
      ciudad: 'Nueva York',
      fundacion: 1968,
      fundadores: ['Calvin Klein', 'Barry Schwartz'],
      propuesta:
        'Minimalismo de Nueva York, original: el boxer Calvin Klein con el nombre en el elástico, tenis, gorras y básicos sin adornos.',
      lema: 'ropa original de Nueva York',
      texto: [
        'Calvin Klein es una marca de Estados Unidos. El diseñador Calvin Klein la fundó en Nueva York en 1968 con Barry Schwartz, su amigo de infancia, y empezaron haciendo abrigos.',
        'Su sello es el minimalismo: líneas limpias, pocos colores y nada que sobre. En los ochenta puso su nombre en el elástico de la ropa interior, y el boxer Calvin Klein se volvió la prenda más reconocible de la marca, junto a sus jeans. Hoy ese mismo logo va en camisas, chaquetas, gorras y tenis Calvin Klein para hombre y mujer.',
        'La trajimos porque son los básicos que se usan todos los días, y en los básicos es donde más se nota la diferencia de llevar algo original.',
      ],
    },
  },

  {
    nombre: 'Diesel',
    ficha: {
      pais: 'Italia',
      ciudad: 'Molvena',
      fundacion: 1978,
      fundadores: ['Renzo Rosso'],
      propuesta:
        'El denim italiano que se atrevió a ser irreverente: jeans, tenis, bolsos y camisetas Diesel originales con el logo Oval D.',
      lema: 'el denim italiano irreverente',
      descripcionBuscador:
        'Compra Diesel original en Colombia. Buzos de la marca italiana, con su aire irreverente. Envío gratis a todo el país. Pide por WhatsApp.',
      texto: [
        'Diesel es una marca de Italia. Renzo Rosso la fundó en 1978 en Molvena, un pueblo del Véneto, con una idea sencilla: hacer jeans que no se parecieran a los de nadie más.',
        'En los noventa se hizo famosa por sus campañas provocadoras con el lema For Successful Living, el mismo que hoy aparece estampado en sus prendas. Desde 2020 la dirige Glenn Martens, que recuperó el logo Oval D y lo llevó a todo: camisetas, pantalones, bolsos Diesel para mujer y tenis Diesel para hombre.',
        'La trajimos porque es streetwear con historia: buzos y hoodies con diseño propio, que se reconocen de lejos y aquí se consiguen originales.',
      ],
    },
  },

  {
    nombre: 'Dime',
  },

  {
    nombre: 'Ed Hardy',
  },

  {
    nombre: 'Eme Studios',
    // El video se ve encima de la foto, que queda como poster y como lo
    // que recibe quien pide menos movimiento o un buscador.
    portada: {
      archivo: 'eme-studios-portada.jpg',
      alt: 'Un avión cruza un cielo azul dejando dos estelas',
      video: '/videos/eme-studios-portada.mp4',
    },
    logo: 'eme-studios-logo.svg',
    galeria: [
      {
        archivo: 'eme-studios-galeria-01.webp',
        alt: 'Chico con rastas, cárdigan de rayas azules y verdes y camiseta gris de Eme Studios, delante de una estantería de libros',
      },
      {
        archivo: 'eme-studios-galeria-02.webp',
        alt: 'Dos personas de espaldas caminan de noche por Madrid; una lleva una chaqueta negra con Emestudios Madrid Always Grateful',
      },
      {
        archivo: 'eme-studios-galeria-03.webp',
        alt: 'Chica rubia con chaqueta de chándal blanca y granate de Eme Studios y pantalón cargo marrón, en un salón con discos',
      },
      {
        archivo: 'eme-studios-galeria-04.webp',
        alt: 'Pareja con pantalones de paracaídas rojos contra una pared azul y amarilla',
      },
      {
        archivo: 'eme-studios-galeria-05.webp',
        alt: 'Chica de espaldas con un jersey azul marino con Studios tejido en granate y blanco',
      },
    ],
    ficha: {
      pais: 'España',
      ciudad: 'Elche',
      fundacion: 2017,
      fundadores: ['Conra Martínez', 'Gabriel Morón'],
      propuesta:
        'Streetwear de Elche fabricado entre España y Portugal. Cortes amplios y sin género.',
      lema: 'buzos de punto y streetwear español',
      descripcionBuscador:
        'Compra Eme Studios (Emestudios) original en Colombia: buzos de punto y streetwear español de cortes amplios. Envío gratis a todo el país.',
      texto: [
        'Conra Martínez y Gabriel Morón la montaron en Elche en 2017. No tenían tienda ni distribuidor: vendían por redes y sacaban algo nuevo cada dos semanas. La primera tienda física, en Madrid, llegó siete años después. Su lema, Always Grateful, va para la gente que les compró desde el principio.',
        'Se puede decir que abrió una tendencia, y hoy muchas marcas se miran en ella. La trajimos porque toma cortes que ya estaban encasillados para cierto público y los rejuvenece.',
        'El estilo de Eme Studios es relajado y juvenil. Hace prendas amplias y cómodas, con un aire nostálgico que recuerda a la ropa universitaria, pero con cortes actuales. Son fáciles de combinar y no se sienten demasiado arregladas.',
        'También es una marca cercana. Se nota que la hace gente joven para gente parecida, y eso le da un tono honesto y natural. Le queda bien a quien busca verse auténtico y estar cómodo, sin llamar mucho la atención.',
      ],
    },
  },

  {
    nombre: 'Essentials',
    ficha: {
      nombreBusqueda: 'Fear of God Essentials',
      pais: 'Estados Unidos',
      ciudad: 'Los Ángeles',
      fundacion: 2013,
      fundadores: ['Jerry Lorenzo'],
      propuesta:
        'La línea de básicos de Fear of God: hoodies Essentials, camisetas y ropa oversize con el logo en el pecho.',
      lema: 'hoodies minimalistas',
      descripcionBuscador:
        'Compra Fear of God Essentials original en Colombia. Hoodies oversize de tela pesada. Envío gratis a todo el país. Pide por WhatsApp.',
      texto: [
        'Essentials es la línea de básicos de Fear of God, la marca que Jerry Lorenzo fundó en Los Ángeles en 2013. Lorenzo no venía de la moda: trabajó en el béisbol y en la promoción de eventos antes de sacar su primera colección.',
        'Fear of God se hizo un nombre con prendas amplias, colores tierra y precios de lujo, y más tarde con su línea deportiva junto a Adidas. En 2018 sacó Essentials para llevar esa misma silueta a la ropa de todos los días: hoodies, camisetas y pantalones de sudadera con el logo en el pecho, a un precio más alcanzable.',
        'El estilo de Essentials es minimalista, relajado y equilibrado. Usa pocos adornos, colores neutros y cortes cómodos, así que la ropa se ve cuidada sin llamar mucho la atención. Se siente tranquila y fácil de llevar.',
        'La trajimos porque son prendas sencillas y bien hechas, que combinan con casi todo. Le quedan bien a quien busca estar cómodo, repetir la misma prenda varias veces y verse bien sin pensarlo mucho. Aquí se consigue original.',
      ],
    },
  },

  {
    nombre: 'Hugo Boss',
    ficha: {
      pais: 'Alemania',
      ciudad: 'Metzingen',
      fundacion: 1924,
      fundadores: ['Hugo Boss'],
      propuesta:
        'Sastrería alemana llevada a la calle: zapatos, tenis, gorras y camisetas Hugo Boss originales, con el corte limpio de BOSS.',
      lema: 'zapatos, gorras y camisetas',
      texto: [
        'Hugo Boss es una marca alemana. Hugo Boss abrió su taller de confección en 1924 en Metzingen, un pueblo del sur de Alemania donde la marca sigue teniendo su sede.',
        'Se hizo un nombre con la sastrería: sacos y trajes de corte preciso que en los años ochenta vistieron a medio mundo. Hoy tiene dos líneas, BOSS, la más clásica, y HUGO, la más joven, y la misma precisión llega a camisas, polos, jeans, gorras, zapatos y tenis Hugo Boss para hombre.',
        'La trajimos porque es la forma de llevar esa sastrería sin ponerse un traje: una gorra, unos zapatos o una camiseta de BOSS suben cualquier pinta sin que se note el esfuerzo.',
      ],
    },
  },

  {
    nombre: 'Karl Lagerfeld',
    ficha: {
      pais: 'Francia',
      ciudad: 'París',
      fundacion: 1984,
      fundadores: ['Karl Lagerfeld'],
      propuesta:
        'Camisetas, buzos y bolsos Karl Lagerfeld originales, con la silueta de Karl y sus gafas oscuras: París en blanco y negro.',
      lema: 'camisetas y buzos de París',
      texto: [
        'Karl Lagerfeld es una marca francesa, nacida en París en 1984 con el nombre del diseñador que la creó.',
        'Su logo es fácil de reconocer: la silueta de Karl, con la coleta blanca y las gafas oscuras, y a veces a su lado Choupette, la gata que se volvió casi tan famosa como él. La paleta casi no sale del blanco y el negro, y con esa identidad hace bolsos, tenis, camisetas y accesorios, sobre todo para mujer.',
        'La trajimos porque es moda de París a un precio que se puede alcanzar, y los bolsos Karl Lagerfeld son de las piezas que más se buscan de la marca en Colombia.',
      ],
    },
  },

  {
    nombre: 'KidSuper Studios',
  },

  {
    nombre: 'Lacoste',
    ficha: {
      pais: 'Francia',
      ciudad: 'París',
      fundacion: 1933,
      fundadores: ['René Lacoste', 'André Gillier'],
      propuesta:
        'El polo de piqué que nació en las canchas de tenis en 1933, con el cocodrilo en el pecho. También buzos, gorras y tenis Lacoste.',
      lema: 'el clásico francés del cocodrilo',
      descripcionBuscador:
        'Compra Lacoste original en Colombia. El clásico francés del cocodrilo, ahora en buzos. Envío gratis a todo el país. Pide por WhatsApp.',
      texto: [
        'Lacoste es una marca francesa. Nació en 1933, cuando el tenista René Lacoste se asoció con André Gillier, dueño de una fábrica de punto, para hacer la camisa que él mismo usaba en la cancha: un polo de piqué de algodón, de manga corta, más fresco que las camisas de la época.',
        'El cocodrilo viene de un apodo. La prensa de Estados Unidos empezó a llamar así a René Lacoste por una apuesta sobre una maleta de piel de cocodrilo, y él se lo hizo bordar en la chaqueta. Cuando salió el polo, el cocodrilo fue al pecho, y fue de los primeros logos que se vieron por fuera de una prenda. Hoy va también en buzos, gorras y tenis Lacoste para hombre y mujer.',
        'La trajimos porque es de las marcas que más se buscan en Colombia, y comprarla original no debería ser una apuesta. Aquí no solo está el polo Lacoste clásico: también hay buzos, hoodies y polos de punto de la temporada.',
      ],
    },
  },

  {
    nombre: 'Maison Mihara Yasuhiro',
  },

  {
    nombre: 'Market Studios',
  },

  {
    nombre: 'New Balance',
    ficha: {
      pais: 'Estados Unidos',
      ciudad: 'Boston',
      fundacion: 1906,
      fundadores: ['William J. Riley'],
      propuesta:
        'Tenis New Balance originales para hombre y mujer: el 530, el 9060, el 550 y los clásicos hechos en Estados Unidos y Reino Unido.',
      lema: '530, 9060 y 550',
      texto: [
        'New Balance es una marca de Estados Unidos. William J. Riley la fundó en Boston en 1906 haciendo plantillas para el arco del pie, y el nombre viene de ahí: devolverle el equilibrio a quien pasaba el día parado.',
        'Pasó de las plantillas a los tenis de running, y de ahí a la calle. Es de las pocas marcas grandes que todavía fabrican parte de sus modelos en Estados Unidos y en Reino Unido, como el 990. Sus siluetas de archivo, el 530, el 550, el 574, el 1906R, el 2002R y el 9060, son hoy de los tenis más buscados en Colombia.',
        'La trajimos porque son tenis que aguantan el uso diario y pasan de moda poco: se llevan con jean, con sudadera o con pantalón de tela. Aquí se consiguen originales.',
      ],
    },
  },

  {
    nombre: 'New Era',
    ficha: {
      pais: 'Estados Unidos',
      ciudad: 'Buffalo',
      fundacion: 1920,
      fundadores: ['Ehrhardt Koch'],
      propuesta:
        'Gorras New Era originales: la 59FIFTY cerrada de las Grandes Ligas, y las ajustables 9FORTY y 9FIFTY.',
      lema: 'las gorras 59FIFTY',
      texto: [
        'New Era es una marca de Estados Unidos. Ehrhardt Koch la fundó en Buffalo, Nueva York, en 1920, y en sus primeros años hacía gorras de vestir. En los treinta empezó con las de béisbol.',
        'En 1954 sacó la 59FIFTY, la gorra New Era cerrada de visera plana y copa alta que hoy llevan en el campo todos los equipos de las Grandes Ligas. Se compra por talla, no se ajusta, y por eso revisar las tallas New Era antes de pedirla es parte de la costumbre. Para quien prefiere ajustarla, están la 9FORTY y la 9FIFTY.',
        'La trajimos porque una gorra New Era original se nota: el bordado, la estructura de la copa y el sticker en la visera, que mucha gente deja puesto.',
      ],
    },
  },

  {
    nombre: 'Nike',
    ficha: {
      pais: 'Estados Unidos',
      ciudad: 'Oregón',
      fundacion: 1964,
      fundadores: ['Bill Bowerman', 'Phil Knight'],
      propuesta:
        'El swoosh original: tenis, Nike Tech y la ropa de la marca que nació en una pista de atletismo de Oregón.',
      lema: 'tenis, Nike Tech y Air Force 1',
      texto: [
        'Nike es una marca de Estados Unidos. Bill Bowerman, entrenador de atletismo de la Universidad de Oregón, y Phil Knight, uno de sus corredores, la empezaron en 1964 con otro nombre, Blue Ribbon Sports, vendiendo zapatillas importadas desde el maletero de un carro.',
        'En 1971 tomó el nombre de Nike, la diosa griega de la victoria, y estrenó el swoosh, el trazo que hoy se reconoce sin necesidad de leer la marca. De ahí salieron los tenis que cambiaron la calle, como el Air Force 1, el Air Max Plus, al que todos llaman TN, el Dunk de Nike SB y el Vomero, y líneas de ropa como Nike Tech, el conjunto de tela fleece que se volvió uniforme.',
        'La trajimos por su equipo técnico: piezas pensadas para entrenar que también se ven bien fuera de la cancha, y que aquí se consiguen originales.',
      ],
    },
  },

  {
    nombre: 'Nude Project',
    portada: {
      archivo: 'nude-project-portada.webp',
      alt: 'Oso de peluche con gorra de Nude Project, gafas de sol y traje café, sentado en un sofá claro delante de bolsas de la marca',
      // Por encima del centro: que se vea la cara y el nombre caiga debajo.
      encuadre: '28%',
    },
    ficha: {
      pais: 'España',
      ciudad: 'Barcelona',
      fundacion: 2018,
      fundadores: ['Bruno Casanovas', 'Álex Benlloch'],
      propuesta:
        'Streetwear de Barcelona: hoodies, camisetas y buzos Nude Project oversize con la cereza bordada. By artists for artists.',
      lema: 'hoodies y camisetas de Barcelona',
      texto: [
        'Nude Project es una marca de España. Bruno Casanovas y Álex Benlloch la empezaron en Barcelona en 2018, cuando todavía estaban en la universidad, vendiendo camisetas a sus amigos y por Instagram.',
        'Su lema, by artists for artists, va en casi todas sus prendas, y la cereza se volvió su firma. En pocos años pasó de los drops por redes a tener tiendas en Madrid y Barcelona, y hoy hace hoodies, que en España llaman sudaderas, además de camisetas y camisas.',
        'La trajimos por su streetwear europeo: cortes oversize, telas gruesas y detalles bordados que se notan de cerca.',
      ],
    },
  },

  {
    nombre: 'On Running',
    ficha: {
      pais: 'Suiza',
      ciudad: 'Zúrich',
      fundacion: 2010,
      fundadores: ['Olivier Bernhard', 'David Allemann', 'Caspar Coppetti'],
      propuesta:
        'Tenis On originales con la suela CloudTec de cápsulas huecas: el On Cloud, el Cloudmonster y el Cloudtilt, para hombre y mujer.',
      lema: 'tenis Cloud y Cloudmonster',
      texto: [
        'On es una marca de Suiza. Olivier Bernhard, campeón de duatlón, la fundó en Zúrich en 2010 con dos amigos, David Allemann y Caspar Coppetti, alrededor de un prototipo de suela hecho con trozos de manguera de jardín.',
        'De esa idea salió CloudTec: la suela de cápsulas huecas que se comprimen al pisar y se ve en todos sus tenis. Desde 2019 Roger Federer es socio de la marca, y el On Cloud, que empezó como tenis de running, se volvió de los más usados en la ciudad. El Cloudmonster llevó la misma suela a un tenis más alto y más amortiguado.',
        'La trajimos porque son de los tenis más cómodos para estar todo el día de pie, y su diseño limpio funciona igual con ropa deportiva que con jean. Aquí se consiguen originales.',
      ],
    },
  },

  {
    nombre: 'Onitsuka Tiger',
    ficha: {
      pais: 'Japón',
      ciudad: 'Kobe',
      fundacion: 1949,
      fundadores: ['Kihachiro Onitsuka'],
      propuesta:
        'Tenis Onitsuka Tiger originales, con las rayas cruzadas de 1966: el Mexico 66, el amarillo que se vio en Kill Bill.',
      lema: 'el Mexico 66 de Kobe',
      texto: [
        'Onitsuka Tiger es una marca de Japón. Kihachiro Onitsuka la fundó en Kobe en 1949 haciendo zapatillas de baloncesto, y en 1977 se fusionó con otras dos empresas para formar Asics. En 2002 volvió a salir con su nombre original, como la línea de archivo de Asics.',
        'Sus rayas cruzadas aparecieron en 1966, y el Mexico 66 se llama así por los Juegos Olímpicos de México de 1968, donde los llevó el equipo de Japón. En 2003 Uma Thurman usó unos Onitsuka Tiger amarillos con negro en Kill Bill, y desde entonces es su modelo más reconocido.',
        'La trajimos porque es un tenis bajo y liviano, de suela delgada, que se ve bien con casi todo, y es difícil conseguir Onitsuka Tiger original en Colombia.',
      ],
    },
  },

  {
    nombre: 'Pleasures',
    ficha: {
      pais: 'Estados Unidos',
      ciudad: 'Los Ángeles',
      fundacion: 2015,
      fundadores: ['Alex James', 'Vlad Elkin'],
      propuesta:
        'Streetwear de Los Ángeles con raíz en el punk y el grunge: camisetas de corte amplio y gráficos grandes.',
      lema: 'streetwear de Los Ángeles',
      descripcionBuscador:
        'Compra Pleasures original en Colombia: camisetas de Los Ángeles con raíz en el punk y el grunge. Envío gratis a todo el país. Pide por WhatsApp.',
      texto: [
        'Pleasures es una marca de Los Ángeles que Alex James y Vlad Elkin fundaron en 2015. Su estilo viene de la música con la que creció James, sobre todo el punk, el metal y el hardcore. Eso se nota en toda la ropa.',
        'Sus estampados tienen un aire oscuro y nostálgico, cercano a los discos y los conciertos de los noventa. Son intensos, a veces incómodos, pero casi siempre con algo de ironía. Le dan a la prenda una actitud rebelde y cruda.',
        'Los colores van por el mismo lado: negros, grises y tonos apagados, en algunos casos con un lavado que hace ver la tela gastada. El resultado es una ropa de carácter fuerte que aun así es fácil de combinar.',
        'La trajimos porque tiene una identidad clara. Le queda bien a quien le gusta el rock, y también a quien solo busca una camiseta negra con más carácter que una básica.',
      ],
    },
  },

  {
    nombre: 'Ralph Lauren',
    ficha: {
      nombreBusqueda: 'Polo Ralph Lauren',
      pais: 'Estados Unidos',
      ciudad: 'Nueva York',
      fundacion: 1967,
      fundadores: ['Ralph Lauren'],
      propuesta:
        'La camisa polo con el jugador bordado en el pecho, original: el clásico americano en camisas, buzos, chaquetas y gorras.',
      lema: 'camisas, buzos y gorras',
      texto: [
        'Ralph Lauren es una marca de Estados Unidos. Ralph Lauren, que creció en el Bronx, la empezó en Nueva York en 1967 vendiendo corbatas anchas, y a esa primera línea la llamó Polo.',
        'En 1972 sacó la camisa polo con el jugador de polo bordado en el pecho, y esa prenda se volvió la marca: por eso en Colombia casi nadie dice Ralph Lauren a secas, sino Polo Ralph Lauren. Detrás vino todo un estilo, el del clásico americano: camisas oxford, buzos y suéteres de punto, chaquetas que no pasan de moda y, desde los noventa, el Polo Bear tejido en el pecho.',
        'La trajimos porque es la prenda de marca que se puede llevar en cualquier ocasión, del trabajo a un fin de semana, y aquí se consigue original.',
      ],
    },
  },

  {
    nombre: 'Represent',
  },

  {
    nombre: 'Salomon',
    ficha: {
      pais: 'Francia',
      ciudad: 'Annecy',
      fundacion: 1947,
      fundadores: ['François Salomon'],
      propuesta:
        'Tenis Salomon originales, de la montaña a la ciudad: el XT-6, el XT-4, el Speedcross y botas para hombre y mujer.',
      lema: 'tenis XT-6 y botas de montaña',
      texto: [
        'Salomon es una marca de Francia. François Salomon la fundó en 1947 en Annecy, al pie de los Alpes, haciendo cantos de acero para esquís. Después vinieron las fijaciones, las botas de esquí y, en los noventa, los tenis y las botas para correr y caminar por la montaña.',
        'El XT-6 nació como tenis para carreras de ultradistancia, y su suela de agarre y sus cordones rápidos lo sacaron de los senderos: hoy es de los tenis Salomon más buscados por quien sigue la moda, en Colombia y afuera.',
        'La trajimos porque son tenis hechos para aguantar terreno de verdad, y eso se nota en la ciudad: agarre, estructura y un diseño que no se parece al de ninguna otra marca. Aquí se consiguen originales.',
      ],
    },
  },

  {
    nombre: 'Tommy Hilfiger',
    ficha: {
      pais: 'Estados Unidos',
      ciudad: 'Nueva York',
      fundacion: 1985,
      fundadores: ['Tommy Hilfiger'],
      propuesta:
        'El preppy americano original: buzos medio cierre, camisetas, camisas y chaquetas Tommy Hilfiger con la bandera de la marca.',
      lema: 'buzos, camisetas y chaquetas',
      texto: [
        'Tommy Hilfiger es una marca de Estados Unidos. Tommy Hilfiger, que había empezado vendiendo jeans en una tienda de su pueblo, Elmira, la lanzó en Nueva York en 1985.',
        'Arrancó con una valla en Times Square que ponía su nombre junto al de los grandes diseñadores americanos del momento, cuando casi nadie lo conocía. Funcionó: la bandera roja, blanca y azul se volvió la firma del preppy americano, esa ropa de universidad de la costa este hecha de polos, camisas oxford, suéteres de punto y chaquetas.',
        'La trajimos porque es el preppy que mejor aguanta el día a día: prendas para hombre y mujer que combinan con todo y se ven cuidadas sin esfuerzo. Aquí se consigue original, incluido el buzo Tommy Hilfiger medio cierre, que en Colombia casi nadie ofrece de la marca.',
      ],
    },
  },

]

export const marcas: Marca[] = validarMarcas(archivo)
