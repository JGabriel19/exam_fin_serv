const questions = [
  {
    question:
      "¿Cuál es el principal motivo por el que las normativas de red evitan sanciones?",
    options: [
      "Reducen el consumo energético",
      "Garantizan el cumplimiento legal",
      "Mejoran la velocidad de la red",
      "Permiten usar más dispositivos",
    ],
    answer: 1,
  },
  {
    question:
      "¿Qué principio asegura que un servidor esté disponible cuando se necesita?",
    options: [
      "Confiabilidad",
      "Escalabilidad",
      "Disponibilidad",
      "Mantenibilidad",
    ],
    answer: 2,
  },
  {
    question:
      "¿Qué mecanismo controla el acceso a datos y recursos dentro del servidor?",
    options: [
      "Protocolos de comunicación",
      "Autenticación y autorización",
      "Sistemas de archivos",
      "Virtualización",
    ],
    answer: 1,
  },
  {
    question:
      "¿Qué tipo de red se usa para conectar dispositivos dentro de un edificio o campus pequeño?",
    options: ["WAN", "MAN", "LAN", "PAN"],
    answer: 2,
  },
  {
    question:
      "¿Por qué el cumplimiento de estándares genera confianza en los clientes?",
    options: [
      "Porque reduce los costos de energía",
      "Porque mejora la imagen y reputación",
      "Porque aumenta la velocidad del Internet",
      "Porque elimina la necesidad de seguridad",
    ],
    answer: 1,
  },
  {
    question:
      "¿Qué principio permite que un servidor crezca y soporte mayor carga?",
    options: [
      "Eficiencia",
      "Disponibilidad",
      "Escalabilidad",
      "Mantenibilidad",
    ],
    answer: 2,
  },
  {
    question:
      "¿Qué mecanismo permite ejecutar aplicaciones aisladas dentro de un servidor?",
    options: [
      "Protocolos de red",
      "Gestión de recursos",
      "Virtualización y contenedores",
      "Logs",
    ],
    answer: 2,
  },
  {
    question:
      "¿Qué elemento de las normativas de red ayuda a evitar pérdida de información?",
    options: ["Fiabilidad", "Seguridad", "Eficiencia", "Confianza"],
    answer: 1,
  },
  {
    question:
      "¿Qué mecanismo registra eventos, errores o accesos dentro del servidor?",
    options: [
      "Redundancia",
      "Protocolos",
      "Gestión de recursos",
      "Monitoreo y logs",
    ],
    answer: 3,
  },
  {
    question:
      "¿Qué principio asegura que el servidor opere sin fallos por largos periodos?",
    options: [
      "Confiabilidad",
      "Eficiencia",
      "Mantenibilidad",
      "Disponibilidad",
    ],
    answer: 0,
  },
  {
    question: "¿Qué tipo de red conecta zonas de una misma ciudad o región?",
    options: ["WAN", "PAN", "LAN", "MAN"],
    answer: 3,
  },
  {
    question:
      "¿Qué principio facilita reparar, actualizar o administrar un servidor?",
    options: ["Eficiencia", "Mantenibilidad", "Confiabilidad", "Seguridad"],
    answer: 1,
  },
  {
    question: "¿Qué mecanismo administra el uso de CPU, RAM y almacenamiento?",
    options: [
      "Protocolos",
      "Gestión de recursos",
      "Virtualización",
      "Redundancia",
    ],
    answer: 1,
  },
  {
    question: "¿Qué tipo de red conecta países o continentes?",
    options: ["MAN", "LAN", "WAN", "WLAN"],
    answer: 2,
  },
  {
    question: "¿Qué mecanismo evita la interrupción del servicio ante fallos?",
    options: [
      "Protocolos de comunicación",
      "Sistemas de archivos",
      "Logs",
      "Redundancia y alta disponibilidad",
    ],
    answer: 3,
  },
  {
    question:
      "Un servidor se reinicia y deja un servicio inaccesible por 10 minutos. ¿Qué principio se ve afectado?",
    options: ["Escalabilidad", "Disponibilidad", "Eficiencia", "Seguridad"],
    answer: 1,
  },
  {
    question:
      "Una empresa necesita duplicar la capacidad del servidor por mayor carga. ¿Qué principio debe priorizar?",
    options: ["Escalabilidad", "Confiabilidad", "Seguridad", "Mantenibilidad"],
    answer: 0,
  },
  {
    question:
      "Un atacante intenta entrar a la red, pero los controles lo bloquean. ¿Qué mecanismo funcionó?",
    options: [
      "Protocolos de comunicación",
      "Autenticación y autorización",
      "Gestión de recursos",
      "Logs",
    ],
    answer: 1,
  },
  {
    question:
      "Se necesitan alertas cuando un servidor supere el 90% de CPU. ¿Qué mecanismo se debe implementar?",
    options: ["Protocolos", "Sistemas de archivos", "Monitoreo", "Redundancia"],
    answer: 2,
  },
  {
    question:
      "Un centro de datos usa servidores espejo y doble energía para evitar caídas. ¿Qué mecanismo aplica?",
    options: [
      "Protocolos de comunicación",
      "Virtualización",
      "Gestión de recursos",
      "Redundancia y alta disponibilidad",
    ],
    answer: 3,
  },
];
