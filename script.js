const $ = (id) => document.getElementById(id);
const baseRecursos = new URL(".", document.currentScript.src);
const rutaRecurso = (ruta) => new URL(ruta, baseRecursos).href;
const YO = DATOS.miEquipo;
const fmtFecha = (f) =>
  new Date(f).toLocaleDateString("es-ES", { weekday: "short", day: "numeric", month: "short" });
const fmtHora = (f) =>
  new Date(f).toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" });

// Cabecera
$("nombreLiga").textContent = DATOS.liga;
$("enlaceLiga").href = DATOS.enlaceLiga;
$("escudo").src = rutaRecurso("img/escudo.jpeg");

// --- Menú móvil ---
$("menuBtn").addEventListener("click", () => $("menu").classList.toggle("abierto"));
$("menu").addEventListener("click", () => $("menu").classList.remove("abierto"));

// --- Clasificación (se ordena sola) ---
const tabla = DATOS.clasificacion
  .map((e) => ({ ...e, dg: e.gf - e.gc, pts: e.g * 3 + e.e }))
  .sort((a, b) => b.pts - a.pts || b.dg - a.dg || b.gf - a.gf);

const posicion = tabla.findIndex((e) => e.equipo === YO) + 1;
const yo = tabla[posicion - 1];
const division = (pos) => (pos <= DATOS.plazasPrimera ? "Primera División" : "Segunda División");
const signo = (n) => (n > 0 ? "+" + n : n);

$("tablaClasificacion").innerHTML = tabla.map((e, i) => `
  <tr class="${e.equipo === YO ? "nosotros" : ""}">
    <td class="zona ${i < DATOS.plazasPrimera ? "prim" : "seg"}"></td>
    <td>${i + 1}</td><td>${e.equipo}</td><td><strong>${e.pts}</strong></td>
    <td>${e.pj}</td><td>${e.g}</td><td>${e.e}</td><td>${e.p}</td>
    <td>${e.gf}</td><td>${e.gc}</td><td>${signo(e.dg)}</td></tr>`).join("");

// --- Badges y estadísticas de Pumas ---
if (yo) {
  $("badges").innerHTML = `
    <span class="badge">Puesto <b>#${posicion}</b></span>
    <span class="badge"><b>${yo.pts}</b> puntos</span>
    <span class="badge">${division(posicion)}</span>`;

  const caja = (valor, texto, clase = "") =>
    `<div class="stat ${clase}"><b>${valor}</b><span>${texto}</span></div>`;
  $("stats").innerHTML =
    caja(yo.pj, "Jugados") + caja(yo.g, "Victorias", "v") + caja(yo.e, "Empates") +
    caja(yo.p, "Derrotas", "d") + caja(yo.gf, "A favor") + caja(yo.gc, "En contra") +
    caja(signo(yo.dg), "Dif. goles") + caja(yo.pts, "Puntos", "p");
}

// --- Calendario ---
const nombrePartido = (p) => p.casa
  ? `<span class="pumas">Pumas</span> vs ${p.rival}`
  : `${p.rival} vs <span class="pumas">Pumas</span>`;

const pendientes = [...DATOS.calendario].sort((a, b) => new Date(a.fecha) - new Date(b.fecha));

$("listaCalendario").innerHTML = pendientes.length
  ? pendientes.map((p) => `
      <li class="${p.aplazado ? "aplazado" : ""}">
        <small>Jornada ${p.jornada} · ${p.pista || ""}</small>
        <strong>${p.aplazado
          ? `${fmtFecha(p.fecha)} <span class="pill">APLAZADO</span>`
          : `${fmtFecha(p.fecha)} · ${fmtHora(p.fecha)}`}</strong>
        <span>${nombrePartido(p)}</span>
      </li>`).join("")
  : `<li class="vacio">No hay partidos pendientes.</li>`;

// --- Resultados ---
$("listaResultados").innerHTML = DATOS.resultados.length
  ? DATOS.resultados.map((r) => {
      const clase = r.golesPumas > r.golesRival ? "gana" : r.golesPumas < r.golesRival ? "pierde" : "empata";
      return `<li class="${clase}">
        <small>Jornada ${r.jornada} · ${fmtFecha(r.fecha)}</small>
        <strong>Pumas ${r.golesPumas} - ${r.golesRival} ${r.rival}</strong>
      </li>`;
    }).join("")
  : `<li class="vacio">Aún no se ha jugado ningún partido.</li>`;

// --- Plantilla con filtros ---
const posiciones = ["Todos", ...new Set(DATOS.jugadores.map((j) => j.posicion))];
let filtroActual = "Todos";

function pintarJugadores() {
  const lista = DATOS.jugadores.filter((j) => filtroActual === "Todos" || j.posicion === filtroActual);
  $("jugadores").innerHTML = lista.map((j) => `
    <article class="card jugador">
      <div class="dorsal">${j.dorsal || "–"}</div>
      <h3>${j.nombre}</h3>
      <p>${j.posicion}</p>
    </article>`).join("");
}

$("filtros").innerHTML = posiciones.map((p) =>
  `<button class="chip ${p === "Todos" ? "activo" : ""}" data-pos="${p}">${p}</button>`).join("");

$("filtros").addEventListener("click", (e) => {
  if (!e.target.dataset.pos) return;
  filtroActual = e.target.dataset.pos;
  document.querySelectorAll("#filtros .chip").forEach((c) => c.classList.toggle("activo", c === e.target));
  pintarJugadores();
});
pintarJugadores();

// --- Estadísticas individuales ---
function sumaJugadores(campo) {
  return DATOS.jugadores.reduce((total, jugador) => total + (jugador[campo] || 0), 0);
}

function mejorJugador(campo) {
  return [...DATOS.jugadores].sort((a, b) => (b[campo] || 0) - (a[campo] || 0))[0];
}

let vistaEstadisticas = "todos";

function pintarEstadisticasJugadores() {
  const esPorteros = vistaEstadisticas === "porteros";
  const jugadores = esPorteros
    ? DATOS.jugadores.filter((j) => j.posicion === "Portero")
    : [...DATOS.jugadores];

  if (esPorteros) {
    $("resumenJugadores").innerHTML = `
      <div class="stat-jugador"><b>${jugadores.length}</b><span>Porteros</span></div>
      <div class="stat-jugador"><b>${jugadores.reduce((total, j) => total + (j.pj || 0), 0)}</b><span>Partidos</span></div>
      <div class="stat-jugador"><b>${jugadores.reduce((total, j) => total + (j.paradas || 0), 0)}</b><span>Paradas</span></div>
      <div class="stat-jugador"><b>${jugadores.reduce((total, j) => total + (j.porteriaCero || 0), 0)}</b><span>Porterías a cero</span></div>`;

    $("cabeceraEstadisticas").innerHTML = `
      <tr><th>Jugador</th><th>PJ</th><th>GE</th><th>Paradas</th><th>0-0</th></tr>`;
    $("tablaEstadisticasJugadores").innerHTML = [...jugadores]
      .sort((a, b) => (b.pj || 0) - (a.pj || 0))
      .map((j) => `
        <tr>
          <td class="nombre-estadistica">${j.nombre}<small>${j.posicion}</small></td>
          <td>${j.pj || 0}</td>
          <td>${j.golesEncajados || 0}</td>
          <td>${j.paradas || 0}</td>
          <td>${j.porteriaCero || 0}</td>
        </tr>`).join("");
  } else {
    const goleador = mejorJugador("goles");
    $("resumenJugadores").innerHTML = `
      <div class="stat-jugador"><b>${DATOS.jugadores.length}</b><span>Jugadores</span></div>
      <div class="stat-jugador"><b>${sumaJugadores("pj")}</b><span>Participaciones</span></div>
      <div class="stat-jugador"><b>${sumaJugadores("goles")}</b><span>Goles</span></div>
      <div class="stat-jugador"><b>${goleador ? goleador.goles || 0 : 0}</b><span>${goleador ? goleador.nombre : "Máximo goleador"}</span></div>`;

    $("cabeceraEstadisticas").innerHTML = `
      <tr><th>Jugador</th><th>Pos.</th><th>PJ</th><th>Goles</th><th>Asist.</th><th>TA</th><th>TR</th></tr>`;
    $("tablaEstadisticasJugadores").innerHTML = jugadores
      .sort((a, b) => (b.goles || 0) - (a.goles || 0) || (b.pj || 0) - (a.pj || 0))
      .map((j) => `
        <tr>
          <td class="nombre-estadistica">${j.nombre}</td>
          <td>${j.posicion}</td>
          <td>${j.pj || 0}</td>
          <td><strong>${j.goles || 0}</strong></td>
          <td>${j.asistencias || 0}</td>
          <td>${j.amarillas || 0}</td>
          <td>${j.rojas || 0}</td>
        </tr>`).join("");
  }
}

$("filtrosEstadisticas").addEventListener("click", (e) => {
  if (!e.target.dataset.estadisticas) return;
  vistaEstadisticas = e.target.dataset.estadisticas;
  document.querySelectorAll("[data-estadisticas]").forEach((b) =>
    b.classList.toggle("activo", b === e.target));
  pintarEstadisticasJugadores();
});

pintarEstadisticasJugadores();

// --- Rivales ---
$("listaRivales").innerHTML = tabla
  .map((e, i) => ({ ...e, pos: i + 1 }))
  .filter((e) => e.equipo !== YO)
  .map((e) => {
    return { ...e, duelo: pendientes.find((p) => p.rival === e.equipo) };
  })
  .sort((a, b) => {
    const fechaA = a.duelo && !a.duelo.aplazado ? new Date(a.duelo.fecha).getTime() : Infinity;
    const fechaB = b.duelo && !b.duelo.aplazado ? new Date(b.duelo.fecha).getTime() : Infinity;
    return fechaA - fechaB || a.pos - b.pos;
  })
  .map((e) => {
    const duelo = e.duelo;
    const texto = !duelo ? "Sin partido programado"
      : duelo.aplazado ? "Partido aplazado"
      : `${fmtFecha(duelo.fecha)} · ${fmtHora(duelo.fecha)}`;
    return `<article class="card rival">
      <div class="pos">Puesto ${e.pos}</div>
      <h3>${e.equipo}</h3>
      <div class="duelo">${duelo && !duelo.aplazado ? "Próximo duelo: " : ""}${texto}</div>
    </article>`;
  }).join("");

// --- Noticias ---
$("listaNoticias").innerHTML = DATOS.noticias.map((n) => `
  <article class="card">
    ${n.fecha ? `<small>${fmtFecha(n.fecha)}</small>` : ""}
    <h3>${n.titulo}</h3><p>${n.texto}</p>
  </article>`).join("");

// --- Jugadas: imágenes y vídeos locales ---
$("jugadasGrid").innerHTML = DATOS.jugadas.length
  ? DATOS.jugadas.map((j) => `
      <article class="card jugada">
        ${j.tipo === "video"
          ? `<video class="jugada-media" controls playsinline preload="metadata">
               <source src="${rutaRecurso(j.archivo)}">
               Tu navegador no puede reproducir este vídeo.
             </video>`
          : `<img class="jugada-media" src="${rutaRecurso(j.archivo)}" alt="${j.titulo}" loading="lazy">`}
        <span class="jugada-tipo">${j.tipo === "video" ? "Vídeo" : "Foto"}</span>
        <h3>${j.titulo}</h3>
        ${j.partido ? `<p>${j.partido}</p>` : ""}
      </article>`).join("")
  : `<p class="small">Aún no hay jugadas. Añade fotos o vídeos en la lista «jugadas» de datos.js.</p>`;

// --- Galería ---
$("galeriaGrid").innerHTML = DATOS.galeria.map((src) =>
  src ? `<img src="${rutaRecurso(src)}" alt="Foto de Pumas FC" loading="lazy">`
      : `<div class="foto-vacia">📷</div>`).join("");

// --- Cuenta atrás al próximo partido (ignora los aplazados) ---
const siguiente = pendientes.find((p) => !p.aplazado && new Date(p.fecha) > new Date());
if (siguiente) {
  $("rivalProximo").innerHTML = nombrePartido(siguiente);
  $("infoProximo").textContent =
    `Jornada ${siguiente.jornada} · ${fmtFecha(siguiente.fecha)} · ${fmtHora(siguiente.fecha)} · ${siguiente.pista}`;
  const objetivo = new Date(siguiente.fecha).getTime();

  const tick = () => {
    const d = Math.max(0, objetivo - Date.now());
    const dias = Math.floor(d / 864e5);
    const horas = Math.floor((d % 864e5) / 36e5);
    const mins = Math.floor((d % 36e5) / 6e4);
    const segs = Math.floor((d % 6e4) / 1e3);
    $("countdown").innerHTML = [[dias, "días"], [horas, "h"], [mins, "min"], [segs, "s"]]
      .map(([v, u]) => `<div><b>${v}</b><span>${u}</span></div>`).join("");
  };
  tick();
  setInterval(tick, 1000);
} else {
  $("rivalProximo").textContent = "Sin partidos programados";
  $("countdown").style.display = "none";
}