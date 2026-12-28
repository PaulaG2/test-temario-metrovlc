/* =====================================================================
   PROGRAMA PRINCIPAL: mapa, tests, años anteriores, simulacro y fallos
   ---------------------------------------------------------------------
   Idea general, que se repite en todo el archivo:
     1. Los datos están en variables (BANCO, estado…).
     2. Una función "pintar…" convierte esos datos en HTML.
     3. Al pulsar un botón cambiamos los datos y volvemos a pintar.
   ===================================================================== */

/* ---------- 1. DATOS ---------- */

// Ficha de cada ley: nombre, color de su línea y parte que entra según el Anexo II
const LEYES = {
  igualdad: { nombre: "Igualdad", norma: "Ley Orgánica 3/2007", color: "#8a3a94", bloque: "general",
              entra: "Título I y Título IV, capítulos II, III y IV" },
  prl:      { nombre: "Prevención", norma: "Ley 31/1995", color: "#b85c00", bloque: "general",
              entra: "Capítulos I, III y V" },
  lgtbi:    { nombre: "LGTBI", norma: "Ley 4/2023", color: "#0a7280", bloque: "general",
              entra: "Título preliminar y Título I, capítulo I y secciones 2.ª y 3.ª del capítulo II" },
  ferro:    { nombre: "Seguridad Ferroviaria", norma: "Ley 7/2018", color: "#b81830", bloque: "específico",
              entra: "Título I, Título III (capítulos III y IV) y disposiciones adicionales 3.ª y 5.ª" },
  reglamento: { nombre: "Reglamento", norma: "Reglamento de Circulación", color: "#1f5fa8", bloque: "específico",
              entra: "el Reglamento completo. Cada parada es un capítulo" },
  manual:   { nombre: "Manual", norma: "Manual de operación ferroviaria", color: "#3d6b1f", bloque: "específico",
              entra: "el Manual completo. Cada parada es un apartado" },
};

// Reglas del examen (punto 7 de las bases): cada acierto suma y cada error resta la mitad
const EXAMEN = { acierto: 0.5, error: 0.25, notaMaxima: 60, notaMinima: 30 };

// Convierte un texto en un código corto que siempre es el mismo para ese texto.
// Sirve para reconocer cada pregunta aunque cambie de sitio en la lista.
function codigo(texto) {
  let n = 5381;
  for (const letra of texto) n = (n * 33 + letra.codePointAt(0)) >>> 0;
  return n.toString(36);
}

// Une las listas de todas las normas en una sola: BANCO
const BANCO = Object.entries(PREGUNTAS).flatMap(([ley, lista]) =>
  lista.map(([art, texto, opciones, porque]) =>
    ({ id: codigo(ley + art + texto), ley, art, texto, opciones, porque })));

// Los tests de años anteriores van en una lista aparte, para no mezclarlos con el mapa.
// Se pasan al mismo formato que el resto: la respuesta correcta, siempre la primera.
const ANTERIORES = Object.entries(TESTS_ANTERIORES).flatMap(([test, { ley, conSolucion, preguntas }]) =>
  preguntas.map(([numero, art, texto, respuestas, letraBuena, cita]) => {
    const buena = "ABC".indexOf(letraBuena);
    const falsas = [0, 1, 2].filter(i => i !== buena);
    // Si una respuesta habla de las otras ("Ambas son correctas"), no se pueden barajar
    const depende = respuestas.some(r => /\b(ambas|todas son|ninguna es|[ABC] y [ABC])\b/i.test(r));
    const fuente = conSolucion ? "Solución del propio test." : "El PDF no traía soluciones: esta sale de leer la ley.";
    return {
      id: codigo("anterior" + test + numero + texto), test, ley, art, texto,
      opciones: [buena, ...falsas].map(i => respuestas[i]),
      ordenFijo: depende ? [0, 1, 2].map(i => i === buena ? 0 : 1 + falsas.indexOf(i)) : null,
      porque: cita ? `${fuente} La norma dice: «${cita}»` : fuente,
    };
  }));

// Índice para encontrar cualquier pregunta por su código al instante
const TODAS = [...BANCO, ...ANTERIORES];
const POR_ID = new Map(TODAS.map(p => [p.id, p]));

/* ---------- 2. MEMORIA: lo que se guarda en este navegador ---------- */

const CLAVE = "tests-temario-v1";
const estado = {
  notas: {},        // código de pregunta → [aciertos, fallos, ¿última bien? 1 o 0]
  numOpciones: 4,   // respuestas por pregunta: 4 o 3
  sesion: null,     // test o simulacro que está a medias
  marcas: {},       // mejor resultado de cada juego
  leyJuego: "todas",
};

// try/catch: si el navegador no permite guardar, la página sigue funcionando
function cargar() {
  try { Object.assign(estado, JSON.parse(localStorage.getItem(CLAVE))); } catch { /* sin memoria */ }
}
function guardar() {
  try { localStorage.setItem(CLAVE, JSON.stringify(estado)); } catch { /* sin memoria */ }
}

/* ---------- 3. PEQUEÑAS AYUDAS ---------- */

const pantalla = document.getElementById("pantalla");
const letra = i => "ABCD"[i];

// Nombre legible de un artículo: "DA3" → "D. A. 3.ª", "2.1" → "Apdo. 2.1", "I.02" → "Cap. I.02"
function nombreArt(art) {
  if (art.startsWith("DA")) return `D. A. ${art.slice(2)}.ª`;
  if (art.startsWith("Anexo")) return art;
  if (/^\d+\./.test(art)) return `Apdo. ${art}`;
  if (/^[IVX]+\.\d+$/.test(art)) return `Cap. ${art}`;
  return `Art. ${art}`;
}

// Pone en minúscula solo la primera letra, para no estropear números como "III.04"
const minuscula = texto => texto[0].toLowerCase() + texto.slice(1);

// Línea de color con la norma y el artículo del que sale una pregunta
function origenDe(p) {
  const { color, norma } = LEYES[p.ley];
  const donde = p.art ? `, ${minuscula(nombreArt(p.art))}` : "";
  const test = p.test ? " (test de años anteriores)" : "";
  return `<span class="origen" style="--c:${color}">${norma}${donde}${test}</span>`;
}

const miles = n => n.toLocaleString("es-ES", { useGrouping: "always" }); // 1572 → "1.572"
const decimales = n => n.toLocaleString("es-ES", { maximumFractionDigits: 2 });

// Añade el punto final solo si el texto no lo trae ya
const conPunto = texto => /[.?!…]$/.test(texto) ? texto : texto + ".";

// Baraja una copia de la lista (método de Fisher-Yates)
function barajar(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

// Escribe HTML en la pantalla y conecta los botones.
// "acciones" relaciona el atributo data-hacer de cada botón con una función.
function pintar(html, acciones = {}) {
  pantalla.innerHTML = html;
  pantalla.onclick = evento => {
    const boton = evento.target.closest("[data-hacer]");
    if (boton && !boton.disabled) acciones[boton.dataset.hacer]?.(boton.dataset.valor, boton);
  };
}

// Reloj compartido: al cambiar de sección siempre se detiene el anterior
let reloj = null;
function pararReloj() { clearInterval(reloj); reloj = null; }

/* ---------- 4. MAPA ---------- */

// Parada del mapa a la que pertenece una pregunta. El Reglamento y el Manual tienen
// demasiados artículos, así que se agrupan: "III.04.06" va a la parada "III.04".
const paradaDe = p => ["reglamento", "manual"].includes(p.ley) ? p.art.split(".").slice(0, 2).join(".") : p.art;

const dominada = p => estado.notas[p.id]?.[2] === 1;

function pintarMapa() {
  const total = BANCO.filter(dominada).length;
  const lineas = Object.entries(LEYES).map(([ley, datos]) => {
    const preguntas = BANCO.filter(p => p.ley === ley);
    const articulos = [...new Set(preguntas.map(paradaDe))]; // Set quita los repetidos
    const paradas = articulos.map(art => {
      const suyas = preguntas.filter(p => paradaDe(p) === art);
      const hechas = suyas.filter(dominada).length;
      return `<li><button class="parada ${hechas === suyas.length ? "hecha" : ""}"
        style="--p:${100 * hechas / suyas.length}%" data-hacer="parada" data-valor="${ley}|${art}"
        aria-label="${nombreArt(art)}: ${hechas} de ${suyas.length} preguntas dominadas">${art}</button></li>`;
    }).join("");
    // Si la norma ya empieza por el nombre ("Manual de…"), no lo repetimos
    const titulo = datos.norma.startsWith(datos.nombre) ? datos.norma
      : `${datos.nombre} <span class="suave">${datos.norma}</span>`;
    return `<section class="linea" style="--c:${datos.color}">
      <header><h3>${titulo}</h3>
        <span>${preguntas.filter(dominada).length} de ${preguntas.length}</span></header>
      <ul class="paradas">${paradas}</ul>
      <small>Entra: ${datos.entra}</small></section>`;
  }).join("");

  pintar(`<section class="banda amarilla">
      <h2>${total} de ${BANCO.length} preguntas dominadas</h2>
      <p>Cada norma es una línea y cada artículo o capítulo que entra, una parada. Pulsa una parada para practicarla. Se llena cuando aciertas sus preguntas.</p>
      <div class="fila">
        ${estado.sesion ? `<button class="boton principal" data-hacer="seguir">Seguir donde lo dejaste</button>` : ""}
        <button class="boton ${estado.sesion ? "" : "principal"}" data-hacer="rapido">Test rápido de 10</button>
        <button class="boton" data-hacer="anteriores">Tests de años anteriores</button>
      </div></section>
    <section class="banda">${lineas}</section>`, {
    seguir: pintarSesion,
    anteriores: () => { location.hash = "anteriores"; },
    rapido: () => empezar("test", "Test rápido", barajar(BANCO).slice(0, 10)),
    parada: valor => {
      const [ley, art] = valor.split("|");
      empezar("test", `${LEYES[ley].nombre}, ${minuscula(nombreArt(art))}`,
        barajar(BANCO.filter(p => p.ley === ley && paradaDe(p) === art)));
    },
  });
}

/* ---------- 5. PREPARAR UN TEST ---------- */

// Dibuja un grupo de opciones marcables. tipo: "checkbox" (varias) o "radio" (una)
function fichas(tipo, nombre, titulo, opciones, marcadas) {
  return `<fieldset><legend>${titulo}</legend><div class="fila">${opciones.map(([valor, texto]) =>
    `<label class="ficha"><input type="${tipo}" name="${nombre}" id="${nombre}-${valor}" value="${valor}"
      ${marcadas.includes(valor) ? "checked" : ""}><span>${texto}</span></label>`).join("")}</div></fieldset>`;
}
const elegidas = nombre => [...document.querySelectorAll(`[name=${nombre}]:checked`)].map(e => e.value);

const selectorOpciones = () =>
  fichas("radio", "num", "Respuestas por pregunta", [["4", "4 respuestas"], ["3", "3, como dicen las bases"]], [String(estado.numOpciones)]);

// Guarda la elección de 3 o 4 respuestas en cuanto se cambia
pantalla.addEventListener("change", e => {
  if (e.target.name === "num") { estado.numOpciones = Number(e.target.value); guardar(); }
});

// Los dos selectores que comparten "Test" y "Años anteriores"
const selectorCuales = () =>
  fichas("radio", "cuales", "Qué preguntas", [["todas", "Todas"], ["nuevas", "Sin contestar"], ["falladas", "Falladas"]], ["todas"]);
const selectorCuantas = () =>
  fichas("radio", "cuantas", "Cuántas", [["10", "10"], ["20", "20"], ["40", "40"], ["9999", "Todas"]], ["20"]);

// Se queda con las preguntas pedidas: todas, sin contestar o falladas
const filtrar = (preguntas, cuales) => preguntas.filter(p =>
  (cuales !== "nuevas" || !estado.notas[p.id]) && (cuales !== "falladas" || estado.notas[p.id]?.[2] === 0));

const SIN_PREGUNTAS = "No hay preguntas con esa combinación. Prueba con otra.";

function pintarTest() {
  pintar(`<section class="banda amarilla estrecha">
      <h2>Prepara tu test</h2>
      <p>Verás la solución y el artículo después de cada respuesta.</p>
      ${fichas("checkbox", "ley", "Normas", Object.entries(LEYES).map(([k, d]) => [k, d.nombre]), Object.keys(LEYES))}
      ${selectorCuales()}
      ${selectorCuantas()}
      ${selectorOpciones()}
      <div class="fila"><button class="boton principal" data-hacer="empezar">Empezar</button><span id="aviso" role="status"></span></div>
    </section>
    <section class="banda estrecha">
      <h2>Tests de años anteriores</h2>
      <p>${miles(ANTERIORES.length)} preguntas de los tests que subiste, con sus 3 respuestas originales.</p>
      <div class="fila"><button class="boton" data-hacer="anteriores">Ver los tests</button></div>
    </section>`, {
    anteriores: () => { location.hash = "anteriores"; },
    empezar: () => {
      const leyes = elegidas("ley"), cuales = elegidas("cuales")[0], cuantas = Number(elegidas("cuantas")[0]);
      const candidatas = filtrar(BANCO.filter(p => leyes.includes(p.ley)), cuales);
      if (!candidatas.length) {
        document.getElementById("aviso").textContent = SIN_PREGUNTAS;
        return;
      }
      empezar("test", "Test", barajar(candidatas).slice(0, cuantas));
    },
  });
}

/* ---------- 6. TESTS DE AÑOS ANTERIORES ---------- */

function pintarAnteriores() {
  const botones = Object.entries(TESTS_ANTERIORES).map(([test, { titulo, preguntas }]) => {
    const acertadas = ANTERIORES.filter(p => p.test === test && dominada(p)).length;
    return `<button data-hacer="empezar" data-valor="${test}"><b>${titulo}</b>
      <span>${preguntas.length} preguntas, ${acertadas} acertadas</span></button>`;
  }).join("");

  pintar(`<section class="banda amarilla estrecha">
      <h2>Tests de años anteriores</h2>
      <p>Elige cuántas preguntas quieres y pulsa un test. Tienen 3 respuestas, como en los PDF originales.</p>
      ${selectorCuales()}
      ${selectorCuantas()}
      <span id="aviso" role="status"></span>
      <div class="menu-juegos">${botones}
        <button data-hacer="empezar" data-valor="todos"><b>Mezcla de todos</b><span>${miles(ANTERIORES.length)} preguntas al azar</span></button></div>
      <small>El PDF de Seguridad Ferroviaria no traía soluciones: las respuestas se han deducido leyendo la ley.</small>
    </section>`, {
    empezar: test => {
      const candidatas = filtrar(ANTERIORES.filter(p => test === "todos" || p.test === test), elegidas("cuales")[0]);
      if (!candidatas.length) { document.getElementById("aviso").textContent = SIN_PREGUNTAS; return; }
      const titulo = TESTS_ANTERIORES[test]?.titulo ?? "Años anteriores";
      empezar("test", titulo, barajar(candidatas).slice(0, Number(elegidas("cuantas")[0])));
    },
  });
}

/* ---------- 7. PREPARAR UN SIMULACRO ---------- */

// Cuántas preguntas de cada norma lleva cada modelo de simulacro.
// "banco" dice de qué lista salen: las creadas para la web o las de años anteriores.
const SIMULACROS = {
  completo: { titulo: "Examen completo", banco: BANCO,
              reparto: { igualdad: 10, prl: 10, lgtbi: 10, ferro: 20, reglamento: 40, manual: 30 },
              texto: "120 preguntas: 30 del temario general y 90 del específico" },
  antiguo:  { titulo: "Examen con años anteriores", banco: ANTERIORES,
              reparto: { igualdad: 15, prl: 15, ferro: 20, reglamento: 70 },
              texto: "120 preguntas de los tests antiguos, con 3 respuestas" },
  general:  { titulo: "Temario general", banco: BANCO,
              reparto: { igualdad: 10, prl: 10, lgtbi: 10 },
              texto: "30 preguntas, las mismas que tendrá el examen de esta parte" },
  especifico: { titulo: "Temario específico", banco: BANCO,
              reparto: { ferro: 10, reglamento: 20, manual: 15 },
              texto: "45 preguntas, la mitad de las que tendrá el examen de esta parte" },
};

function pintarSimulacro() {
  pintar(`<section class="banda amarilla estrecha">
      <h2>Simulacro con las reglas del examen</h2>
      <p>Cada acierto suma 0,5 puntos y cada error resta 0,25. Las que dejes en blanco no restan. La nota se pasa a la escala de 60 puntos y se aprueba con 30. No verás las soluciones hasta el final.</p>
      ${selectorOpciones()}
      <div class="menu-juegos">${Object.entries(SIMULACROS).map(([k, s]) =>
        `<button data-hacer="empezar" data-valor="${k}"><b>${s.titulo}</b><span>${s.texto}</span></button>`).join("")}</div>
      <small>Las bases no dicen cuánto dura la prueba, así que el reloj solo cuenta el tiempo que tardas. Tampoco dicen cómo se reparten las 90 del temario específico: el reparto es aproximado y no incluye el plano zonal.</small>
    </section>`, {
    empezar: k => {
      const { titulo, banco, reparto } = SIMULACROS[k];
      const preguntas = Object.entries(reparto).flatMap(([ley, n]) =>
        barajar(banco.filter(p => p.ley === ley)).slice(0, n));
      empezar("simulacro", titulo, preguntas);
    },
  });
}

/* ---------- 8. SESIÓN: contestar un test o un simulacro ---------- */

// Orden en que se ven las respuestas. El número 0 es siempre la correcta.
// Si hay más falsas de las que se han pedido, se quitan las que sobran al azar.
function ordenar(p) {
  if (p.ordenFijo) return p.ordenFijo;
  const falsas = p.opciones.map((_, i) => i).slice(1);
  return barajar([0, ...barajar(falsas).slice(0, estado.numOpciones - 1)]);
}

function empezar(tipo, titulo, preguntas) {
  estado.sesion = {
    tipo, titulo, actual: 0, segundos: 0,
    // Para cada pregunta: su código, el orden de las respuestas y la elegida.
    lista: preguntas.map(p => ({ id: p.id, elegida: null, orden: ordenar(p) })),
  };
  guardar();
  pintarSesion();
}

// Apunta en la memoria si una pregunta se ha acertado o fallado
function anotar(id, acierto) {
  const [bien = 0, mal = 0] = estado.notas[id] ?? [];
  estado.notas[id] = acierto ? [bien + 1, mal, 1] : [bien, mal + 1, 0];
}

const minutos = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

function pintarSesion() {
  pararReloj();
  const s = estado.sesion, esTest = s.tipo === "test";
  const turno = s.lista[s.actual], p = POR_ID.get(turno.id);
  // Si se borró una pregunta del banco, el test guardado ya no sirve
  if (s.lista.some(t => !POR_ID.has(t.id))) { estado.sesion = null; guardar(); return navegar(); }

  const contestada = turno.elegida !== null, ultima = s.actual === s.lista.length - 1;
  const resuelta = esTest && contestada; // en el test se corrige al momento
  const acierto = turno.elegida === 0;

  const respuestas = turno.orden.map((num, i) => {
    let clase = "";
    if (resuelta && num === 0) clase = "bien";
    else if (resuelta && num === turno.elegida) clase = "mal";
    else if (!esTest && num === turno.elegida) clase = "elegida";
    return `<button class="respuesta ${clase}" data-hacer="responder" data-valor="${num}"
      ${resuelta ? "disabled" : ""} ${esTest ? "" : `aria-pressed="${num === turno.elegida}"`}><b>${letra(i)}</b><span>${p.opciones[num]}</span></button>`;
  }).join("");

  const blancas = s.lista.filter(t => t.elegida === null).length;
  const pieTest = `<div aria-live="polite">${resuelta ? `<div class="aviso">
      <strong>${acierto ? "Correcto" : `La correcta es la ${letra(turno.orden.indexOf(0))}`}</strong>${p.porque}</div>` : ""}</div>
    <div class="fila">${resuelta ? `<button class="boton principal" id="siguiente" data-hacer="${ultima ? "acabar" : "mover"}" data-valor="1">${ultima ? "Ver resultado" : "Siguiente"}</button>` : ""}
      <button class="boton" data-hacer="salir">Salir y seguir luego</button></div>`;
  const pieSimulacro = `<div class="fila">
      <button class="boton" data-hacer="mover" data-valor="-1" ${s.actual ? "" : "disabled"}>Anterior</button>
      <button class="boton principal" id="siguiente" data-hacer="mover" data-valor="1" ${ultima ? "disabled" : ""}>Siguiente</button>
      <button class="boton" data-hacer="blanco" ${contestada ? "" : "disabled"}>Dejar en blanco</button></div>
    <div class="indice" aria-label="Ir a una pregunta">${s.lista.map((t, i) =>
      `<button class="${t.elegida === null ? "" : "puesta"}" data-hacer="ir" data-valor="${i}" ${i === s.actual ? "aria-current=true" : ""}>${i + 1}</button>`).join("")}</div>
    <div class="fila"><button class="boton" data-hacer="entregar">Entregar${blancas ? ` con ${blancas} en blanco` : ""}</button>
      <button class="boton" data-hacer="salir">Salir y seguir luego</button></div>`;

  pintar(`<section class="banda amarilla estrecha">
      <div class="fila"><strong>${s.titulo}: ${s.actual + 1} de ${s.lista.length}</strong>${esTest ? "" : `<span id="tiempo">${minutos(s.segundos)}</span>`}</div>
      <div class="avance"><i style="width:${100 * (s.actual + (resuelta ? 1 : 0)) / s.lista.length}%"></i></div>
      ${esTest ? origenDe(p) : ""}
      <p class="enunciado">${p.texto}</p>
      <div class="respuestas">${respuestas}</div>
      ${esTest ? pieTest : pieSimulacro}</section>`, {
    responder: num => {
      turno.elegida = Number(num);
      if (esTest) anotar(turno.id, turno.elegida === 0);
      guardar(); pintarSesion();
      document.getElementById("siguiente")?.focus({ preventScroll: true });
    },
    blanco: () => { turno.elegida = null; guardar(); pintarSesion(); },
    mover: paso => { s.actual += Number(paso); guardar(); pintarSesion(); scrollTo(0, 0); },
    ir: i => { s.actual = Number(i); guardar(); pintarSesion(); scrollTo(0, 0); },
    acabar: terminar,
    // Entregar no tiene vuelta atrás: el botón pide una segunda pulsación
    entregar: (_, boton) => {
      if (boton.dataset.seguro) return terminar();
      boton.dataset.seguro = "sí"; boton.classList.add("principal"); boton.textContent = "Pulsa otra vez para entregar";
    },
    salir: () => { if (location.hash === "#mapa") navegar(); else location.hash = "mapa"; },
  });

  // En el simulacro, un reloj suma un segundo cada 1000 milisegundos
  if (!esTest) reloj = setInterval(() => {
    s.segundos++; guardar();
    document.getElementById("tiempo").textContent = minutos(s.segundos);
  }, 1000);
}

// Se puede contestar con el teclado: teclas A-D o 1-4
document.addEventListener("keydown", e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const i = "abcd".includes(e.key.toLowerCase()) ? "abcd".indexOf(e.key.toLowerCase()) : "1234".indexOf(e.key);
  if (i >= 0) document.querySelectorAll(".respuesta:enabled")[i]?.click();
});

/* ---------- 9. RESULTADO ---------- */

function terminar() {
  pararReloj();
  const s = estado.sesion, esSimulacro = s.tipo === "simulacro";
  const bien = s.lista.filter(t => t.elegida === 0).length;
  const blanco = s.lista.filter(t => t.elegida === null).length;
  const mal = s.lista.length - bien - blanco;
  // En el test ya se anotó cada respuesta; en el simulacro se anotan ahora
  if (esSimulacro) for (const t of s.lista) if (t.elegida !== null) anotar(t.id, t.elegida === 0);
  estado.sesion = null; guardar();

  // Fórmula de las bases y paso a la escala de 60 puntos
  const puntos = bien * EXAMEN.acierto - mal * EXAMEN.error;
  const nota = puntos / (s.lista.length * EXAMEN.acierto) * EXAMEN.notaMaxima;
  const aprobado = nota >= EXAMEN.notaMinima;

  const porRepasar = s.lista.filter(t => t.elegida !== 0);
  const repaso = porRepasar.map(t => {
    const p = POR_ID.get(t.id);
    return `<li>${origenDe(p)}
      <strong>${p.texto}</strong>
      <span>${t.elegida === null ? "La dejaste en blanco." : `Contestaste: ${conPunto(p.opciones[t.elegida])}`}</span>
      <span><b>Correcta: ${conPunto(p.opciones[0])}</b> ${p.porque}</span></li>`;
  }).join("");

  pintar(`<section class="banda amarilla estrecha">
      <h2>${esSimulacro ? (aprobado ? "Simulacro aprobado" : "Todavía no llega al aprobado") : "Test terminado"}</h2>
      <div class="cifras">
        ${esSimulacro ? `<div><b>${decimales(nota)}</b>puntos sobre 60</div>` : ""}
        <div><b>${bien}</b>aciertos</div><div><b>${mal}</b>errores</div>
        ${esSimulacro ? `<div><b>${blanco}</b>en blanco</div><div><b>${minutos(s.segundos)}</b>de tiempo</div>` : ""}</div>
      ${esSimulacro ? `<p>El cálculo: ${bien} × 0,5 − ${mal} × 0,25 = ${decimales(puntos)} puntos de ${decimales(s.lista.length * EXAMEN.acierto)} posibles, que en la escala de 60 son ${decimales(nota)}. Se aprueba con 30.</p>` : ""}
      <div class="fila">${porRepasar.length ? `<button class="boton principal" data-hacer="repetir">Repetir las falladas</button>` : ""}
        <a class="boton" style="color:inherit;text-decoration:none" href="#mapa" data-hacer="mapa">Volver al mapa</a></div>
    </section>
    ${repaso ? `<section class="banda estrecha"><h2>Para repasar</h2><ul class="repaso">${repaso}</ul></section>` : ""}`, {
    repetir: () => empezar("test", "Repaso", barajar(porRepasar.map(t => POR_ID.get(t.id)))),
    mapa: () => { if (location.hash === "#mapa") navegar(); },
  });
  scrollTo(0, 0);
}

/* ---------- 10. FALLOS ---------- */

function pintarFallos() {
  const falladas = TODAS.filter(p => estado.notas[p.id]?.[2] === 0);
  const lista = falladas.map(p => `<li>${origenDe(p)}
      <strong>${p.texto}</strong><span><b>${conPunto(p.opciones[0])}</b> ${p.porque}</span></li>`).join("");
  pintar(`<section class="banda amarilla estrecha">
      <h2>${falladas.length ? `${falladas.length} ${falladas.length === 1 ? "pregunta" : "preguntas"} por recuperar` : "No tienes fallos pendientes"}</h2>
      <p>${falladas.length ? "Una pregunta sale de aquí en cuanto la aciertas." : "Las preguntas que falles en los tests y simulacros aparecerán aquí."}</p>
      <div class="fila"><button class="boton principal" data-hacer="repasar" ${falladas.length ? "" : "disabled"}>Repasar fallos</button>
        <button class="boton" data-hacer="borrar">Borrar todo mi progreso</button></div>
      <small>El progreso se guarda solo en este navegador y en este dispositivo.</small></section>
    ${lista ? `<section class="banda estrecha"><ul class="repaso">${lista}</ul></section>` : ""}`, {
    repasar: () => empezar("test", "Repaso de fallos", barajar(falladas)),
    borrar: (_, boton) => {
      if (!boton.dataset.seguro) { boton.dataset.seguro = "sí"; boton.textContent = "Pulsa otra vez para borrarlo todo"; return; }
      estado.notas = {}; estado.marcas = {}; estado.sesion = null; guardar(); pintarFallos();
    },
  });
}

/* ---------- 11. NAVEGACIÓN Y ARRANQUE ---------- */

// Qué función pinta cada sección. pintarJuegos está en "juegos.js".
const SECCIONES = { mapa: pintarMapa, test: pintarTest, anteriores: pintarAnteriores,
  simulacro: pintarSimulacro, juegos: () => pintarJuegos(), fallos: pintarFallos };

function navegar() {
  pararReloj();
  const nombre = SECCIONES[location.hash.slice(1)] ? location.hash.slice(1) : "mapa";
  // "Años anteriores" no tiene enlace propio en el menú: se marca Test
  const enlace = "#" + (nombre === "anteriores" ? "test" : nombre);
  for (const a of document.querySelectorAll("nav a")) {
    if (a.hash === enlace) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  }
  SECCIONES[nombre]();
  scrollTo(0, 0);
}

function arrancar(anterior) {
  cargar();
  if (anterior?.estado) Object.assign(estado, anterior.estado);
  window.claude?.hot?.snapshot?.(() => ({ estado }));
  addEventListener("hashchange", navegar);
  // Pulsar la sección en la que ya estás la vuelve a abrir desde el principio
  document.querySelector("nav").addEventListener("click", e => { if (e.target.hash === location.hash) navegar(); });
  navegar();
}
