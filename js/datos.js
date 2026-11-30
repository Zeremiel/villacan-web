/* =====================================================================
   VILLACÁN · CONTENIDO EDITABLE DE LA WEB
   Aquí se añaden las fotos, los vídeos y las opiniones publicadas.
   ===================================================================== */
window.VILLACAN = {

  /* ---------- FOTOS ----------
     Guarda la foto en la carpeta  img/fotos/  y añade una línea así:
       { archivo: "img/fotos/luna-jugando.jpg", texto: "Luna jugando con la pelota" },
  */
  fotos: [
  ],

  /* ---------- VÍDEOS ----------
     De YouTube (recomendado, carga más rápido):
       { tipo: "youtube", id: "CODIGO_DEL_VIDEO", titulo: "Hora del recreo" },
     El código es lo que va detrás de  watch?v=  en el enlace de YouTube.

     O un archivo de vídeo guardado en  img/videos/ :
       { tipo: "archivo", archivo: "img/videos/siesta.mp4", titulo: "La siesta" },
  */
  videos: [
  ],

  /* ---------- OPINIONES ----------
     Solo opiniones REALES que te hayan enviado los dueños y que hayan
     aceptado que se publiquen. Ejemplo de formato:
       { nombre: "Nombre", perro: "Nombre del perro", estrellas: 5,
         texto: "Lo que escribió el dueño", fecha: "noviembre 2026" },
  */
  opiniones: [
  ],

  /* ---------- PERROS (álbumes) ----------
     Cada perro tiene su álbum en la página de FOTOS: sale su primera foto
     como portada y al pulsarla se abre una galería con todas sus fotos.
     Con  destacado: true  sale además en la página de INICIO (máximo 3).
     Las fotos van en  img/perros/NOMBRE/  y solo con permiso de sus dueños.
  */
  perros: [
    {
      nombre: "Klaus",
      destacado: true,
      descripcion: "Pastor alemán y gran aficionado a los paseos por el campo.",
      fotos: [
        { archivo: "img/perros/klaus/klaus-1.jpg", texto: "¡Posando en el parque!" },
        { archivo: "img/perros/klaus/klaus-2.jpg", texto: "Atento a la cámara" },
        { archivo: "img/perros/klaus/klaus-3.jpg", texto: "Klaus en casa" },
        { archivo: "img/perros/klaus/klaus-4.jpg", texto: "Mirada de bueno" },
        { archivo: "img/perros/klaus/klaus-5.jpg", texto: "Explorando el campo" },
        { archivo: "img/perros/klaus/klaus-6.jpg", texto: "Con su palo, feliz" },
        { archivo: "img/perros/klaus/klaus-7.jpg", texto: "Paseo por el parque" }
      ]
    },
    {
      nombre: "Camarón",
      destacado: true,
      descripcion: "Fan de la pelota y de las siestas largas.",
      fotos: [
        { archivo: "img/perros/camaron/camaron-pelota.jpg", texto: "¿Jugamos? ¡La pelota es mía!" },
        { archivo: "img/perros/camaron/camaron-durmiendo.jpg", texto: "Siesta después de jugar" },
        { archivo: "img/perros/camaron/camaron-3.jpg", texto: "Pidiendo mimos" },
        { archivo: "img/perros/camaron/camaron-4.jpg", texto: "Hora de la siesta" },
        { archivo: "img/perros/camaron/camaron-y-buddy.jpg", texto: "Siesta compartida con Buddy" }
      ]
    },
    {
      nombre: "Dory",
      destacado: true,
      descripcion: "Siempre bien abrigada para salir de paseo.",
      fotos: [
        { archivo: "img/perros/dory/dory-1.jpg", texto: "Dory con su abriguito" },
        { archivo: "img/perros/dory/dory-2.jpg", texto: "Paseando por el campo" },
        { archivo: "img/perros/dory/dory-3.jpg", texto: "Olfateándolo todo" },
        { archivo: "img/perros/dory/dory-4.jpg", texto: "Dory en casa" },
        { archivo: "img/perros/dory/dory-5.jpg", texto: "Curioseando" }
      ]
    },
    {
      nombre: "Buddy",
      descripcion: "Pequeño, pero el rey del sofá.",
      fotos: [
        { archivo: "img/perros/buddy/buddy-1.jpg", texto: "Buddy en primer plano" },
        { archivo: "img/perros/buddy/buddy-2.jpg", texto: "Buddy en el sofá" },
        { archivo: "img/perros/buddy/buddy-3.jpg", texto: "Acurrucado entre mantas" },
        { archivo: "img/perros/camaron/camaron-y-buddy.jpg", texto: "De siesta con Camarón" }
      ]
    },
    {
      nombre: "Pancho",
      descripcion: "Experto en siestas en su camita.",
      fotos: [
        { archivo: "img/perros/pancho/pancho-1.jpg", texto: "Pancho en su camita" },
        { archivo: "img/perros/pancho/pancho-2.jpg", texto: "Muy a gusto con su abrigo" }
      ]
    }
  ]
};
