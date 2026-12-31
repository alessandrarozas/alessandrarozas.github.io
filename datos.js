/* FICHAS DE LOS REPORTAJES. Textos copiados de la web de Wix.
   Para sumar uno: copia una ficha completa (desde { hasta },), pégala y cambia los textos.
   Las fotos van en la carpeta "fotos". En "galeria", cada línea es una fila de 1, 2 o 3 fotos: ["archivo", "descripción"].
   "id" es la dirección: tusitio/#morococha (sin tildes ni espacios). "tipo": Investigación, Fotografía y/o Audiovisual (puede llevar varios). */
const REPORTAJES = [
  {
    id: "herbario",
    corto: "Mujeres crean herbario ante la minería",
    lista: "Mujeres campesinas crean herbario como respuesta a la minería",
    titulo: "Mujeres campesinas crean herbario ante el avance de la minería legal e ilegal",
    medio: "Mongabay (2026)", tipo: ["Fotografía", "Audiovisual"],
    enlace: "https://es.mongabay.com/2026/12/mujeres-campesinas-peru-crean-herbolario-proteger-plantas-medicinales-amenazadas-mineria/",
    texto: "A más de 4 mil msnm en la sierra norte del Perú, mujeres campesinas de la comunidad Juan Velasco Alvarado documentan las plantas, hierbas medicinales y flores de su territorio ante el avance de la minería legal e ilegal.",
    entregables: "Desarrollo de cobertura fotográfica y reportaje audiovisual (7 min) en campo (La Libertad, Perú) para Mongabay.",
    portada: ["herbario-retrato", "Mujer con sombrero de ala ancha sostiene flores rojas"],
    galeria: [
      [["herbario-laguna", "Laguna entre cerros"], ["herbario-recolectoras", "Dos mujeres recolectan plantas en la ladera"]],
      [["herbario-flor-roja", "Flor roja sobre tierra"], ["herbario-planta", "Rama de hojas verdes sobre tierra"], ["herbario-flor-blanca", "Flores blancas sobre tierra"]],
      [["herbario-registro", "Dos mujeres frente a papelotes con nombres de plantas"], ["herbario-familia", "Tres mujeres y dos niñas frente a una pared de adobe"]],
      [["herbario-bosque", "Mujer con sombrero de espaldas entre árboles"]]
    ]
  },
  {
    id: "morococha",
    corto: "Morococha, el costo de la transición energética",
    lista: "Morococha, el costo de la transición energética",
    titulo: "Morococha, el costo de la transición energética en Perú",
    medio: "América Futura - El País (2026)", tipo: ["Fotografía"],
    enlace: "https://elpais.com/america-futura/2026-09-14/morococha-un-pueblo-fantasma-o-el-costo-de-la-transicion-energetica-en-peru.html",
    texto: "Mientras el cobre se consolida como un mineral estratégico para la transición energética mundial, en el Perú un pueblo entero tuvo que desaparecer para dar paso a su extracción. Más de 5.000 habitantes de Morococha, una localidad minera de los Andes centrales, fueron reasentados para permitir la expansión del proyecto cuprífero Toromocho. Hoy, las familias desplazadas enfrentan el desempleo y la contaminación ambiental.",
    entregables: "Desarrollo de cobertura fotográfica en campo (Junín, Perú) para la sección América Futura de El País.",
    portada: ["morococha-tajo-mujer", "Mujer de perfil frente al tajo de la mina"],
    galeria: [
      [["morococha-tajo", "Vista general del tajo"], ["morococha-pareja", "Hombre y mujer frente al tajo"]],
      [["morococha-escolares", "Dos escolares de espaldas junto a viviendas"], ["morococha-plaza", "Arco de la plaza de Morococha"]],
      [["morococha-hombre", "Hombre mira hacia la mina"], ["morococha-reja", "La mina vista a través de una reja"]]
    ]
  },
  {
    id: "juan-velasco-alvarado",
    corto: "Juan Velasco Alvarado: una comunidad cercada por la minería",
    lista: "Juan Velasco Alvarado: una comunidad cercada por la minería",
    titulo: "Juan Velasco Alvarado: una comunidad cercada por la minería",
    medio: "El Foco - Red Muqui (2026)", tipo: ["Fotografía", "Audiovisual"],
    enlace: "https://elfoco.pe/2026/06/especiales/comunidad-juan-velasco-alvarado-tiene-casi-todo-su-territorio-concesionado-a-mineras/",
    instagram: ["https://www.instagram.com/reel/DYlSBTMtLSJ/", "https://www.instagram.com/p/DYxRI_DEeGZ/", "https://www.instagram.com/reel/DY8JZ7iNSL3/"],
    texto: "Sin haber sido consultados, los habitantes de la comunidad campesina quechua Juan Velasco Alvarado, en la sierra de La Libertad, descubrieron que el 99,6 % de su territorio estaba concesionado a empresas mineras y particulares. En sus 11.000 hectáreas se encuentran 27 lagunas que abastecen de agua a la población y sostienen la actividad agrícola de cientos de familias. Mientras la gran minería se expande en los alrededores, los comuneros se organizan para frenar también el avance de la minería informal dentro de su territorio.",
    entregables: "Producción de fotografías y videos verticales para redes sociales, trabajo en campo (Huamachuco, Perú), para El Foco.",
    portada: ["jva-habas", "Mujer con sombrero separa habas junto a papas extendidas en el suelo"],
    galeria: [
      [["jva-puerta", "Mujer con sombrero sale por una puerta roja"]],
      [["jva-sacos", "Sacos rotos llenos de piedras"], ["jva-socavon", "Mesa, casco y colchón entre rocas"]]
    ]
  },
  {
    id: "leon-xiv",
    corto: "El regreso de León XIV a Chiclayo",
    lista: "El regreso de León XIV a Chiclayo", titulo: "El regreso de León XIV a Chiclayo",
    medio: "El Foco (2026)", tipo: ["Fotografía"],
    enlace: "https://www.instagram.com/p/Dfs1T1vIaLu/?img_index=1",
    texto: "La llegada del Papa León XIV a Chiclayo, en el norte del Perú, significó su retorno a la ciudad donde ejerció como obispo entre 2015 y 2023. Miles de fieles se congregaron para recibir al primer pontífice con nacionalidad peruana, cuyo vínculo con el país se remonta a cuatro décadas de labor misionera y pastoral.",
    entregables: "Fotoreportaje para El Foco.",
    portada: ["leon-saludo", "León XIV saluda desde el papamóvil"],
    galeria: [
      [["leon-papamovil", "El papamóvil avanza entre la multitud"], ["leon-virgen", "Un hombre alza la imagen de una virgen"]],
      [["leon-rezo", "Dos fieles rezan"], ["leon-cartel", "Una asistente levanta un cartel para el papa"]],
      [["leon-mujer", "Una mujer con la mano en la frente entre la multitud"], ["leon-escenario", "León XIV saluda frente al escenario"]]
    ]
  },
  {
    id: "desaparecidos",
    corto: "Crónicas de desaparecidos",
    lista: "Crónicas de desapariciones durante el conflicto armado interno",
    titulo: "Crónicas de desaparecidos durante el conflicto armado interno",
    medio: "Reportes Silenciados (2026)", tipo: ["Audiovisual"],
    enlace: "https://www.instagram.com/reel/DfQZ2LwgHEV/",
    texto: "Durante las dos últimas décadas del siglo XX, el Perú fue escenario de un conflicto armado interno entre el Estado y las organizaciones terroristas Sendero Luminoso y el MRTA. Miles de familias perdieron a sus seres queridos como consecuencia de la violencia. Este proyecto reúne los testimonios de familiares de víctimas de militares, civiles y senderistas, quienes relatan lo ocurrido y cómo estos hechos marcaron sus vidas.",
    entregables: "Producción de videos verticales para redes sociales, incluyendo la grabación de tomas de apoyo y edición, para Reportes Silenciados.",
    portada: ["desaparecidos-archivo", "Recortes de periódicos y la fotografía de un joven"],
    galeria: []
  }
];

/* MOSAICO del Portafolio, y orden del carrusel de Inicio: ["id del reportaje", "archivo", punto de la foto que nunca se corta (horizontal)]. Dos fotos arriba y tres abajo. */
const MOSAICO = [["herbario", "herbario-retrato", "47%"], ["morococha", "morococha-pareja", "68%"], ["juan-velasco-alvarado", "jva-habas", "82%"], ["leon-xiv", "leon-saludo", "32%"], ["desaparecidos", "desaparecidos-archivo", "40%"]];

/* PORTADA. Mientras "video" esté vacío, se alternan estas fotos: ["archivo", punto que nunca se corta].
   video: "video/cabecera.mp4" (horizontal). celular: versión vertical, opcional. */
const PORTADA = { video: "", celular: "", fotos: [["morococha-tajo-mujer", "69%"], ["jva-habas", "80%"], ["jva-puerta", "60%"]] };

/* INVESTIGACIONES: lista de textos firmados. Títulos y fechas copiados del perfil de autora en El Foco.
   Para sumar una: copia una línea y cambia título, medio, fecha y enlace. "rol" es opcional. */
const F = "https://elfoco.pe/";
const INVESTIGACIONES = [
  { titulo: "Rector de la Universidad Nacional de Música es denunciado por chantaje sexual", medio: "El Foco", fecha: "Febrero de 2026", enlace: F + "2026/02/reportajes/rector-universidad-nacional-musica-denunciado-por-chantaje-sexual/" },
  { titulo: "Asesora del jefe del IPD usó palco del Estadio Nacional para ver con sus amigas concierto de Bad Bunny", medio: "El Foco", fecha: "Enero de 2026", enlace: F + "2026/01/reportajes/asesora-del-jefe-del-ipd-uso-palco-del-estadio-nacional-para-ver-con-sus-amigas-concierto-de-bad-bunny/" },
  { titulo: "La ruta manchada del cobre", medio: "El Foco", fecha: "Diciembre de 2025", rol: "Reporteo e investigación: Alessandra Rozas. Fotos y videos: Juan Zapata", enlace: F + "2025/12/especiales/la-ruta-manchada-del-cobre/" },
  { titulo: "Empresarios agrarios visitaron 32 veces el Congreso para la aprobación de la “Ley Chlimper 2.0”", medio: "El Foco", fecha: "Febrero de 2025", enlace: F + "2025/02/reportajes/empresarios-agrarios-visitaron-32-veces-el-congreso-para-la-aprobacion-de-la-ley-chlimper-2-0/" },
  { titulo: "Gobernador de Lambayeque impulsa dos obras públicas que benefician al negocio inmobiliario de su pareja", medio: "El Foco", fecha: "Diciembre de 2024", enlace: F + "2024/12/corrupcion/el-negocio-del-gobernador-de-lambayeque/" },
  { titulo: "Municipalidad de Miraflores pagó sobreprecio en compra de 10 vehículos", medio: "El Foco", fecha: "Abril de 2024", enlace: F + "2024/04/corrupcion/municipalidad-de-miraflores-pago-sobreprecio-en-compra-de-10-vehiculos/" },
  { titulo: "Nueva modalidad de estafa de títulos universitarios opera en Telegram", medio: "El Foco", fecha: "Febrero de 2024", enlace: F + "2024/02/reportajes/nueva-modalidad-de-estafa-de-titulos-universitarios-opera-en-telegram/" },
  { titulo: "Congresista cobra S/ 20 mil por concierto y el manager es un trabajador de su despacho", medio: "El Foco", fecha: "Septiembre de 2023", enlace: F + "2023/09/politica/congresista-cobra-s-20-mil-por-conciertos-y-el-manager-es-un-trabajador-de-su-despacho/" },
  { titulo: "Callao: una región que respira plomo, cadmio y arsénico", medio: "El Foco", fecha: "Agosto de 2023", enlace: F + "2023/08/medio-ambiente/callao-una-region-que-respira-plomo-cadmio-y-arsenico/" }
];

/* COMUNICACIÓN INSTITUCIONAL. En "trabajos" va una línea por pieza:
   { titulo: "Título del video", fecha: "2026", enlace: "https://..." }
   "nota" es opcional: una línea que explica el encargo. */
const ORGANIZACIONES = [
  { nombre: "CooperAcción", trabajos: [] },
  { nombre: "Oceana", trabajos: [] },
  { nombre: "Rodajes", nota: "Behind the scenes para grabaciones de cortometrajes.", trabajos: [] }
];
