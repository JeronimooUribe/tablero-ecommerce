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
    { nombre: "Jesús Martínez", url: "https://www.youtube.com/@Jemartinezg", estado: "en curso", total: 98, procesados: 0,
      quien: "Fundador de marcas de e-commerce en LATAM (Colombia), con fábricas en China. Enseña marca, anuncios y escala." },
  ],
  siguientes: [],

  // Catálogo de videos citados: id → título, canal y duración.
  videos: {},

  dificiles: [],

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
