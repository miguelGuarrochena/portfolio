import type { ProjectId } from './projects';

/** Página para compartir en Workana: sin email, teléfono ni enlaces de contacto. */
export const services = {
  intro: {
    role: 'Desarrollador frontend y de producto',
    title: 'Sitios, apps y bots que le sirven a tu negocio',
    text: 'Me contás qué necesitás y lo llevo de la idea a algo publicado, funcionando y fácil de usar.',
  },
  list: [
    {
      title: 'Sitios web',
      text: 'Un sitio claro, rápido y que se ve bien en el celular, para que tus clientes entiendan qué ofrecés y cómo contactarte.',
      includes: ['Diseño y desarrollo', 'Adaptado a celular y accesible', 'Publicado en tu dominio'],
      project: 'iseo',
      proof: 'Sitio de una consultora de Recursos Humanos para PyMEs.',
    },
    {
      title: 'Aplicaciones a medida',
      text: 'Cuando una planilla ya no alcanza: turnos, pedidos, gastos o paneles internos, con usuarios y datos propios.',
      includes: ['Funciona en el navegador y el celular', 'Cuentas de usuario y base de datos', 'Publicación y puesta en marcha'],
      project: 'cicalino',
      proof: 'Aplicación propia que avisa al cliente cuando su pedido está listo, con un QR.',
    },
    {
      title: 'Automatización e IA',
      text: 'Menos tareas repetidas: avisos por WhatsApp, lectura de tickets y datos que pasan solos de un lado a otro.',
      includes: ['Bots y avisos de WhatsApp', 'Lectura de documentos con IA', 'Conexión entre tus herramientas'],
      project: 'kumo',
      proof: 'Aplicación propia de finanzas que lee los tickets de compra con IA para cargar los gastos.',
    },
  ] satisfies { title: string; text: string; includes: string[]; project: ProjectId; proof: string }[],
  steps: [
    { title: 'Me contás', text: 'Qué necesitás, para quién es y qué tenés hoy.' },
    { title: 'Te propongo', text: 'Qué se hace, en cuánto tiempo y a qué precio, por escrito.' },
    { title: 'Lo vas viendo', text: 'Te comparto avances que podés abrir y probar, y los ajustamos.' },
    { title: 'Lo publicamos', text: 'Queda funcionando y te explico cómo usarlo.' },
  ],
  closing: {
    title: '¿Arrancamos?',
    text: 'Escribime por el chat de Workana. Para responderte con algo concreto, me ayuda saber:',
    points: ['Qué querés lograr', 'Si ya tenés algo hecho', 'Para cuándo lo necesitás'],
  },
};

/** Conversación de ejemplo: cada opción lleva a otro paso. */
export type ChatStep = 'start' | 'prices' | 'hours' | 'service' | 'time' | 'booked' | 'human';

export const chat: Record<ChatStep, { says: string; options: { label: string; to: ChatStep }[] }> = {
  start: {
    says: '¡Hola! Soy el asistente de Peluquería Ejemplo. ¿Qué necesitás?',
    options: [
      { label: 'Reservar un turno', to: 'service' },
      { label: 'Ver precios', to: 'prices' },
      { label: 'Ver horarios', to: 'hours' },
    ],
  },
  prices: {
    says: 'Corte: $10.000\nColor: $25.000\nCorte y color: $32.000',
    options: [
      { label: 'Reservar un turno', to: 'service' },
      { label: 'Hablar con una persona', to: 'human' },
    ],
  },
  hours: {
    says: 'Atendemos de martes a sábado, de 10 a 19.',
    options: [
      { label: 'Reservar un turno', to: 'service' },
      { label: 'Hablar con una persona', to: 'human' },
    ],
  },
  service: {
    says: 'Dale. ¿Para qué servicio?',
    options: [
      { label: 'Corte', to: 'time' },
      { label: 'Color', to: 'time' },
      { label: 'Corte y color', to: 'time' },
    ],
  },
  time: {
    says: 'Tengo estos lugares libres. ¿Cuál te queda mejor?',
    options: [
      { label: 'Jueves a las 11', to: 'booked' },
      { label: 'Viernes a las 16', to: 'booked' },
      { label: 'Ninguno me sirve', to: 'human' },
    ],
  },
  booked: { says: '¡Listo, turno reservado! Te mando un recordatorio el día anterior.', options: [] },
  human: { says: 'Perfecto. Le paso la conversación a una persona del equipo y te responde por acá.', options: [] },
};
