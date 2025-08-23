const defaultGithub = "https://github.com/zino243"
const defaultLink = "zino243.es"

export let projects = [
    {
      title: "EventRift",
      description: "Gestor de eventos para torneos TCG(trading Card Game) con sistema de suscripciones y pagos integrados.",
      tech: ["React",
        "Flask",
        "PostgreSQL",
        "Stripe",
        "Docker",
        "tailwind",
        "Nextjs",],
      github: defaultGithub + "/portfolio",
      demo: defaultLink
    },
    {
      title: "Impresionados 3D",
      description: "Tienda online de impresoras 3D y filamentos con sistema de pagos integrado y control de versiones. (Proyecto de Clase)",
      tech: ["Python", "Flet", "MongoDB"],
      github: "https://github.com/impresionados/impresionados_app",
      demo: defaultLink
    },
    {
      title: "CipherPixel",
      description: "App de esteganografía que permite ocultar mensajes en imágenes utilizando técnicas de cifrado.",
      tech: ["React", "Python"],
      github: defaultGithub + "/CipherPixel",
      demo: defaultLink
    },
    
  ]