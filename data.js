// Fuente única del tablero: estructura, referentes y catálogo de videos.
// El contenido de cada esfera vive en esferas.js; el glosario, en conceptos.js.

window.TABLERO = {
  actualizado: "2026-11-29",

  tema: {
    nombre: "E-commerce",
    etiqueta: "El tema",
    frase: "Todo lo que enseñan los referentes sobre montar, vender y escalar un e-commerce: producto, página, anuncios, números y mentalidad.",
    pregunta: "¿Cómo se construye un e-commerce que venda todos los días y deje plata de verdad?",
  },

  bloques: [
    { id: "mentalidad", nombre: "Mentalidad", idea: "Cómo piensa el founder", color: "gris" },
    { id: "modelo", nombre: "El negocio", idea: "De dropshipping a marca", color: "azul" },
    { id: "producto", nombre: "Producto y oferta", idea: "Qué vender y a qué precio", color: "verde" },
    { id: "pagina", nombre: "La página", idea: "Que la visita compre", color: "amarillo" },
    { id: "anuncios", nombre: "Anuncios", idea: "Que la gente llegue", color: "rojo" },
    { id: "numeros", nombre: "Los números", idea: "Que deje plata", color: "morado" },
    { id: "escala", nombre: "Escalar", idea: "Equipo, proveedores y sistema", color: "naranja" },
  ],

  referentes: [
    { nombre: "Juan Martínez", url: "https://www.youtube.com/@Jemartinezg", estado: "aprendido", total: 98, procesados: 98,
      quien: "Colombiano, fundador de marcas de e-commerce (ProSox, Hydra) y mentor de un programa. Enseña marca, producto, páginas y anuncios para LATAM. Sus cifras de ventas son autodeclaradas." },
  ],
  siguientes: [],


  dificiles: [
    { p: "¿Las cifras de ventas que da Juan (10 millones de dólares, estudiantes con 1 millón al mes) están verificadas?",
      r: "No. Son autodeclaradas en videos que también promocionan su programa. Sirven para entender la lógica, no como prueba de que funcionará igual para ti." },
    { p: "¿Subir el precio nunca baja la conversión?",
      r: "Juan dice que con subidas ligeras no cambia, pero no muestra datos. Depende del producto y del mercado: sube en escalones y mide tu tasa de conversión antes y después." },
    { p: "¿De verdad el contenido es el 99 % del negocio?",
      r: "Es una exageración para marcar prioridad. Sin producto con margen, operación que entregue y caja para el inventario, el mejor contenido no sostiene el negocio." },
    { p: "¿La estructura de las campañas no importa nada?",
      r: "Juan la minimiza frente a los creativos. En la práctica, presupuesto, stock, costos y cómo lees las métricas también deciden. Lo cierto es que sin buenos creativos ninguna estructura salva." },
    { p: "¿Margen de 5× y ticket de 150.000 pesos son una regla del mercado?",
      r: "Son reglas personales de Juan para que haya espacio para la pauta. Úsalas como filtro inicial y ajústalas con tus costos reales." },
    { p: "¿Crear un enemigo de marca siempre funciona?",
      r: "No. Juan mismo dice que es de doble filo: si se exagera, genera rechazo. Además, afirma que la necesidad de pertenecer está \"100 % comprobada\" sin dar fuente." },
    { p: "¿Landing page sí o no? En un video un alumno dice que se ve de bajo nivel y en otro Juan pone de ejemplo una marca con 12 landings.",
      r: "Las dos cosas encajan: lo que resta es la landing genérica de dropshipping con ofertas de relleno. Una página por audiencia, con estética de marca y que termina en la misma ficha y checkout, sí suma." },
    { p: "¿Vale todo con la aversión a la pérdida?",
      r: "No. Funciona porque es real (Kahneman y Tversky la documentaron), pero inventar o exagerar riesgos, sobre todo de salud, es manipular, puede violar las políticas de Meta y destruye la confianza. Juan mismo pide cuidar esa línea, aunque uno de sus ejemplos la cruza." },
    { p: "¿De verdad el 90 % de los emprendedores se queda en el valle de la decepción?",
      r: "Es una cifra sin fuente. La idea del valle (crecimiento exponencial, expectativa lineal) es útil para no rendirse por ansiedad, pero persistir no salva un producto sin margen o sin mercado: los datos deciden cuándo cambiar." },
    { p: "¿No existen atajos, como dice Juan?",
      r: "No existen atajos para las bases (producto, oferta, contenido), pero sí aceleradores legítimos: un mentor, buen proveedor, capital o un equipo. Lo que no funciona son las trampas, como las reseñas falsas que le costaron el trabajo." },
    { p: "¿Un CTR sobre 1 % significa que el anuncio es bueno?",
      r: "No por sí solo. Es una referencia de Juan, no una regla de Meta. Un CTR alto con CPM muy caro puede salir peor que uno normal con CPM barato; lo que decide es cuánto te cuesta cada venta." },
    { p: "Si él viaja a China varias veces al año, ¿por qué dice que no hace falta ir?",
      r: "Porque su caso es otro: ya trabaja con chinos, tiene volumen y el viaje es parte de su contenido y su programa. Para quien empieza, los 5.000 dólares del viaje rinden más como mercancía comprada desde casa." },
    { p: "¿De verdad no existen los productos ganadores?",
      r: "Es una postura suya para que no busques atajos. La comunicación y conocer el nicho pesan mucho, pero el producto sí decide el margen, la recompra y la demanda. Además dice acertar el 90 % de sus lanzamientos sin estudios de mercado, una cifra sin respaldo." },
    { p: "¿Gastar más te hace rico, como dice en uno de sus videos?",
      r: "No por sí solo. Su punto es invertir en lo que sube tu exigencia y rendimiento, y él mismo aclara que sin deuda. Lo dice alguien con ingresos altos; para quien empieza, primero van la caja y el margen del negocio." },
    { p: "Si IM8 es rentable con ROAS de 1, ¿puedo aceptar un ROAS bajo?",
      r: "Solo si el cliente te vuelve a comprar lo suficiente. IM8 vende por suscripción y recupera lo pagado en meses; en LATAM, con contra entrega y casi sin suscripciones, un ROAS bajo con una sola compra suele ser pérdida. Juan mismo lo reconoce." },
    { p: "¿Sirve conseguir los primeros testimonios con familiares o fotos de IA, como sugiere en un video?",
      r: "No. Un testimonio fabricado es engañoso, puede violar las políticas de Meta y las normas de protección al consumidor, y contradice su propio consejo de usar datos reales. Lo honesto: regalar producto a cambio de opiniones reales y decirlo." },
  ],

  notebooklm: {
    pasos: [
      "Abre notebooklm.google.com y crea un cuaderno por bloque.",
      "Descarga aquí la fuente del bloque y súbela al cuaderno.",
      "En Studio, genera primero el resumen en audio y escúchalo una vez.",
      "Luego genera las tarjetas y el cuestionario, y practica hasta acertar todo.",
    ],
    studio: [
      { boton: "Resumen en audio", instruccion: "Explícalo para alguien en Colombia que va a montar su primer e-commerce. Con ejemplos y números de las fuentes. Sin relleno." },
      { boton: "Tarjetas didácticas", instruccion: "Una tarjeta por idea clave, con la cifra o el ejemplo concreto en la respuesta." },
      { boton: "Cuestionario", instruccion: "Preguntas de aplicación: un caso de tienda y qué decisión tomar, no definiciones." },
      { boton: "Mapa mental", instruccion: "Ordénalo del problema a la acción: qué pasa, por qué, qué hacer y cómo medirlo." },
    ],
  },
};
