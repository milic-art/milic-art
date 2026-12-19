/** Textos chicos de ayuda. Editalos cuando quieras. */
export const hints = {
  discovered: (n: number, total: number) => `${n} de ${total} lugares visitados`,
  secrets: (n: number, total: number) => `${n} de ${total} secretos encontrados`,
  allSecrets: "¡Encontraste todos los secretos!",
  newSecret: "¡Secreto nuevo!",
  allDiscovered: "¡Visitaste todos los lugares! Gracias por recorrer.",
  secretBook: {
    title: "Libreta de secretos",
    open: "Ver la libreta de secretos",
    close: "Cerrar la libreta",
    unknown: "Todavía no lo encontraste",
    reset: "Empezar de nuevo",
    resetAsk: "¿Borrar lo encontrado y empezar de nuevo?",
    resetYes: "Sí, borrar",
    resetNo: "No",
    items: [
      { id: "frutal", name: "El árbol de las frutas", hint: "Entre tanto verde hay un árbol con frutas. Tocalo." },
      { id: "tronco", name: "El tronco cortado", hint: "Un tronco cortado espera en algún rincón del bosque." },
      { id: "flor", name: "El girasol especial", hint: "Parece uno más de los girasoles, pero no lo es." },
      { id: "puerta", name: "La puerta del árbol", hint: "Un árbol enorme con una puerta. ¿Qué habrá adentro?" },
      { id: "estanque", name: "El estanque", hint: "Junto al agua hay destellos que parpadean." },
      { id: "clocky", name: "Las cosquillas de Clocky", hint: "A Clocky no le gusta que lo toquen muchas veces seguidas." },
    ],
  },
  listIntro: "Todos los lugares, sin mapa. Tocá el que quieras abrir.",
};
