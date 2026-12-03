// ============================================================
//  AQUÍ EDITAS TODO EL CONTENIDO DE LA WEB
//  (no hace falta tocar index.html, style.css ni script.js)
// ============================================================

const DATOS = {

  liga: "F7 - Martes - Jueves Cuatre Carreres",
  enlaceLiga: "https://futplaya.mygol.es/tournaments/291?tab=classification&stage=0",
  miEquipo: "Pumas Fc",     // debe coincidir con el nombre en la clasificación
  plazasPrimera: 4,         // los 4 primeros juegan en Primera División

  // Copia aquí la clasificación de la plataforma cuando cambie.
  // Puntos y DG se calculan solos. Orden: puntos, diferencia de goles, goles a favor.
  clasificacion: [
    { equipo: "Deportivo Fc",        pj: 0, g: 0, e: 0, p: 0, gf: 0, gc: 0 },
    { equipo: "Ego Fc",              pj: 0, g: 0, e: 0, p: 0, gf: 0, gc: 0 },
    { equipo: "Los Sicomotroni",     pj: 0, g: 0, e: 0, p: 0, gf: 0, gc: 0 },
    { equipo: "Pumas Fc",            pj: 0, g: 0, e: 0, p: 0, gf: 0, gc: 0 },
    { equipo: "Rivers Cooked Fc",    pj: 0, g: 0, e: 0, p: 0, gf: 0, gc: 0 },
    { equipo: "Sport Carambolas Cf", pj: 0, g: 0, e: 0, p: 0, gf: 0, gc: 0 },
    { equipo: "Transport Hervas Cf", pj: 0, g: 0, e: 0, p: 0, gf: 0, gc: 0 },
    { equipo: "Tribuneros Fc",       pj: 0, g: 0, e: 0, p: 0, gf: 0, gc: 0 }
  ],

  // Partidos pendientes. casa: true = Pumas aparece primero.
  // aplazado: true = sin fecha definitiva.
  calendario: [
    { jornada: 1, fecha: "2026-12-01T22:00", rival: "Transport Hervas Cf", casa: true,  pista: "Cuatre 3", aplazado: true },
    { jornada: 2, fecha: "2026-12-10T22:00", rival: "Ego Fc",              casa: false, pista: "Cuatre 4" },
    { jornada: 3, fecha: "2026-12-15T22:00", rival: "Tribuneros Fc",       casa: false, pista: "Cuatre 4" },
    { jornada: 4, fecha: "2027-01-07T22:00", rival: "Sport Carambolas Cf", casa: true,  pista: "Cuatre 4" },
    { jornada: 5, fecha: "2027-01-12T22:00", rival: "Deportivo Fc",        casa: false, pista: "Cuatre 3" }
    // Añade aquí el resto de jornadas ("Ver más" en la plataforma).
  ],

  // Cuando se juegue un partido, pásalo del calendario a esta lista. Ejemplo:
  // { jornada: 2, fecha: "2026-12-10", rival: "Ego Fc", casa: false, golesPumas: 3, golesRival: 1 }
  resultados: [],

  // dorsal 0 = aún sin asignar (en la plataforma salen todos con 0).
  // Estadísticas opcionales: asistencias, amarillas y rojas.
  // Para porteros: golesEncajados, paradas y porteriaCero.
  jugadores: [
    { nombre: "Carlos Francés",            dorsal: 0, posicion: "Portero",        pj: 0, goles: 0, asistencias: 0, amarillas: 0, rojas: 0, golesEncajados: 0, paradas: 0, porteriaCero: 0 },
    { nombre: "Carlos Moret Martin",       dorsal: 0, posicion: "Centrocampista", pj: 0, goles: 0, asistencias: 0, amarillas: 0, rojas: 0 },
    { nombre: "Juan Carlos Ciurana Benau", dorsal: 0, posicion: "Delantero",      pj: 0, goles: 0, asistencias: 0, amarillas: 0, rojas: 0 },
    { nombre: "Sergio Gómez Gil",          dorsal: 0, posicion: "Centrocampista", pj: 0, goles: 0, asistencias: 0, amarillas: 0, rojas: 0 },
    { nombre: "José Manuel Gil Gómez",     dorsal: 0, posicion: "Ala",            pj: 0, goles: 0, asistencias: 0, amarillas: 0, rojas: 0 },
    { nombre: "Rubén Romero Pastor",       dorsal: 0, posicion: "Centrocampista", pj: 0, goles: 0, asistencias: 0, amarillas: 0, rojas: 0 },
    { nombre: "Álvaro Gracià Soto",        dorsal: 0, posicion: "Defensa",        pj: 0, goles: 0, asistencias: 0, amarillas: 0, rojas: 0 },
    { nombre: "Guillermo Medina Moltó",    dorsal: 0, posicion: "Defensa",        pj: 0, goles: 0, asistencias: 0, amarillas: 0, rojas: 0 },
    { nombre: "Jacobo Lara Pérez",         dorsal: 0, posicion: "Delantero",      pj: 0, goles: 0, asistencias: 0, amarillas: 0, rojas: 0 },
    { nombre: "Marcos Serrano Smolka",     dorsal: 0, posicion: "Defensa",        pj: 0, goles: 0, asistencias: 0, amarillas: 0, rojas: 0 },
    { nombre: "Josemi García Sánchez",     dorsal: 0, posicion: "Defensa",        pj: 0, goles: 0, asistencias: 0, amarillas: 0, rojas: 0 }
    // Añade aquí el resto de la plantilla si faltan jugadores.
  ],

  noticias: [
    { titulo: "Debut aplazado",
      texto: "El partido de la jornada 1 contra Transport Hervas Cf se ha aplazado. Pumas FC estrenará la liga ante Ego Fc el 10 de diciembre." }
  ],

  // Archivos guardados dentro de la carpeta "videos".
  jugadas: [
    { tipo: "video", archivo: "videos/WhatsApp Video 2026-12-03 at 20.26.23.mp4", titulo: "Jugada 1" },
    { tipo: "video", archivo: "videos/WhatsApp Video 2026-12-03 at 20.27.32.mp4", titulo: "Jugada 2" }
  ],

  // Rutas de fotos dentro de la carpeta "img".
  galeria: [
    "img/WhatsApp Image 2026-12-03 at 22.17.25.jpeg",
    "img/WhatsApp Image 2026-12-03 at 22.17.25.jpeg",
    "img/WhatsApp Image 2026-12-03 at 22.17.25.jpeg",
  ]
};
