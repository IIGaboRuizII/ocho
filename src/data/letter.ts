/**
 * CAPÍTULO 07 — CARTA FINAL
 * ------------------------------------------------------------------
 * TODO: INCORPORAR CARTA FINAL
 * Este texto es una carta GENÉRICA DE DEMOSTRACIÓN. Reemplaza los
 * párrafos sin tocar el diseño: puedes añadir o quitar párrafos en
 * cada parte. Cuando pongas la carta real, cambia `isPlaceholder` a
 * false para ocultar la etiqueta "Texto de demostración".
 */

export const letter = {
  isPlaceholder: true,
  placeholderLabel: 'Texto de demostración',
  greeting: 'Querida Paula:',
  sections: [
    {
      label: 'Lo que fue',
      paragraphs: [
        'Hay cosas que solo se entienden con el tiempo. Mirando hacia atrás, cada paso, incluso los que parecían pequeños, fue dibujando el camino que hoy recorremos.',
        'Este párrafo es provisional. Aquí irá la parte de la carta dedicada a nuestra historia y a los años que nos trajeron hasta aquí.',
      ],
    },
    {
      label: 'Lo que es',
      paragraphs: [
        'Hoy quiero decirte, de la forma más sencilla que encuentre, lo que significas para mí.',
        'Este párrafo es provisional. Aquí irá lo que eres en mi vida ahora, en lo cotidiano y en lo importante.',
      ],
    },
    {
      label: 'Lo que viene',
      paragraphs: [
        'No sé todo lo que viene, y está bien así. Lo que sí sé es que me gustaría descubrirlo contigo, sin prisa.',
        'Este párrafo es provisional. Aquí irán los sueños, los planes y los momentos que quiero compartir contigo.',
      ],
    },
  ],
  closing: 'Con todo mi cariño,',
  // TODO: REEMPLAZAR CON TEXTO DEFINITIVO (firma)
  signature: 'Gabo',
}
