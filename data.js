// Fuente única del tablero: estructura, referentes y catálogo de videos.
// El contenido de cada esfera vive en esferas.js; el glosario, en conceptos.js.

window.TABLERO = {
  actualizado: "2026-11-28",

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
    { nombre: "Juan Martínez", url: "https://www.youtube.com/@Jemartinezg", estado: "en curso", total: 98, procesados: 21,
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
