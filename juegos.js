/* =====================================================================
   JUEGOS
   ---------------------------------------------------------------------
   Los textos están en "juegos-datos.js". Usa las ayudas de "app.js":
   pintar, barajar, estado, guardar, LEYES, nombreArt, reloj…
   ===================================================================== */

// Se queda con los datos de la ley elegida (o con todos)
const deMiLey = (lista, leer = x => x[0]) =>
  lista.filter(x => estado.leyJuego === "todas" || leer(x) === estado.leyJuego);

// Ficha de cada juego: nombre, descripción, función que lo inicia y si tiene datos
const JUEGOS = {
  semaforo:  { titulo: "Semáforo", texto: "Verde si es verdad, rojo si es falso. Tienes 60 segundos.", jugar: jugarSemaforo, hay: () => deMiLey(FRASES).length },
  parejas:   { titulo: "Parejas", texto: "Une cada concepto con su dato o su definición.", jugar: jugarParejas, hay: () => deMiLey(PAREJAS).length },
  huecos:    { titulo: "La palabra exacta", texto: "Completa la frase con la palabra que usa la norma.", jugar: jugarHuecos, hay: () => deMiLey(HUECOS).length },
  clasifica: { titulo: "Clasifica", texto: "Manda cada tarjeta a su caja.", jugar: jugarClasifica, hay: () => deMiLey(CLASIFICA, x => x.ley).length },
  ordena:    { titulo: "Ordena los pasos", texto: "Pulsa los pasos en el orden correcto.", jugar: jugarOrdena, hay: () => deMiLey(ORDENA, x => x.ley).length },
  delegados: { titulo: "¿Cuántos delegados?", texto: "Calcula los Delegados de Prevención según la plantilla.", jugar: jugarDelegados, hay: () => ["todas", "prl"].includes(estado.leyJuego) },
};

function pintarJuegos() {
  const leyes = [["todas", "Todas"], ...Object.entries(LEYES).map(([k, d]) => [k, d.nombre])];
  pintar(`<section class="banda amarilla">
      <h2>Elige un juego</h2>
      <div class="fila" role="group" aria-label="Norma">${leyes.map(([k, texto]) =>
        `<button class="boton ${k === estado.leyJuego ? "elegida" : ""}" aria-pressed="${k === estado.leyJuego}" data-hacer="ley" data-valor="${k}">${texto}</button>`).join("")}</div>
      <div class="menu-juegos">${Object.entries(JUEGOS).map(([k, j]) =>
        `<button data-hacer="jugar" data-valor="${k}" ${j.hay() ? "" : "disabled"}><b>${j.titulo}</b><span>${j.hay() ? j.texto : "No hay partidas de esta norma."}</span>
          ${estado.marcas[k] ? `<span>Tu mejor marca: ${estado.marcas[k]}</span>` : ""}</button>`).join("")}</div>
    </section>`, {
    ley: k => { estado.leyJuego = k; guardar(); pintarJuegos(); },
    jugar: k => JUEGOS[k].jugar(),
  });
}

// Pantalla final común a todos los juegos
function finJuego(clave, texto, extra = "") {
  pararReloj();
  pintar(`<section class="banda amarilla estrecha"><h2>${texto}</h2>${extra}
    <div class="fila"><button class="boton principal" data-hacer="otra">Otra partida</button>
      <button class="boton" data-hacer="menu">Ver los juegos</button></div></section>`, {
    otra: () => JUEGOS[clave].jugar(), menu: pintarJuegos,
  });
  scrollTo(0, 0);
}

// Guarda la marca si supera la anterior (más es mejor)
function marca(clave, valor) {
  if (valor > (estado.marcas[clave] ?? 0)) { estado.marcas[clave] = valor; guardar(); return true; }
  return false;
}

const origen = (ley, art) => `<p class="origen" style="--c:${LEYES[ley].color}">${LEYES[ley].norma}, ${minuscula(nombreArt(art))}</p>`;

// Repaso que cierra todos los juegos: la solución de cada jugada y su porqué.
// Cada jugada es un objeto { bien, texto, solucion, porque, fuente }.
// "fuente" es opcional: la línea de color con la norma y el artículo.
const listaRepaso = jugadas => `<h2>Soluciones</h2><ul class="repaso">${jugadas.map(j => `<li>
    ${j.fuente ?? ""}<strong>${j.texto}</strong>
    <span class="${j.bien ? "acertada" : "fallada"}">${j.bien ? "Acertaste" : "Fallaste"}</span>
    <span><b>${conPunto(j.solucion)}</b> ${j.porque}</span></li>`).join("")}</ul>`;

/* ---------- SEMÁFORO ---------- */
function jugarSemaforo() {
  const mazo = barajar(deMiLey(FRASES)), jugadas = [];
  let turno = 0, aciertos = 0, segundos = 60, enPausa = false;

  const acabar = () => {
    const record = marca("semaforo", aciertos);
    finJuego("semaforo", `${aciertos} ${aciertos === 1 ? "acierto" : "aciertos"}${record ? ", tu mejor marca" : ""}`,
      jugadas.length ? listaRepaso(jugadas) : "");
  };

  const pintarTurno = fallo => {
    const frase = mazo[turno];
    pintar(`<section class="banda amarilla estrecha">
        <div class="fila"><strong>Aciertos: ${aciertos}</strong><span id="tiempo">${segundos} s</span></div>
        <div class="avance"><i id="barra" style="width:${100 * segundos / 60}%"></i></div>
        <p class="enunciado">${frase[2]}</p>
        <div class="semaforo"><button class="rojo" data-hacer="decir" data-valor="0" ${fallo ? "disabled" : ""}>Falso</button>
          <button class="verde" data-hacer="decir" data-valor="1" ${fallo ? "disabled" : ""}>Verdad</button></div>
        <div aria-live="polite">${fallo ? `<div class="aviso"><strong>Era ${frase[3] ? "verdad" : "falso"}</strong>${frase[4]} El reloj está parado.</div>` : ""}</div>
        ${fallo ? `<div class="fila"><button class="boton principal" id="seguir" data-hacer="seguir">Seguir</button></div>` : ""}
      </section>`, {
      decir: valor => {
        const [ley, art, texto, esVerdad, porque] = frase, bien = (valor === "1") === esVerdad;
        jugadas.push({ bien, texto, porque, solucion: esVerdad ? "Verdad" : "Falso", fuente: origen(ley, art) });
        if (bien) { aciertos++; siguiente(); }
        else { enPausa = true; pintarTurno(true); document.getElementById("seguir").focus(); }
      },
      seguir: () => { enPausa = false; siguiente(); },
    });
  };
  const siguiente = () => { turno++; if (turno === mazo.length) acabar(); else pintarTurno(false); };

  pintarTurno(false);
  pararReloj();
  reloj = setInterval(() => {
    if (enPausa) return;
    segundos--;
    if (segundos <= 0) return acabar();
    document.getElementById("tiempo").textContent = `${segundos} s`;
    document.getElementById("barra").style.width = `${100 * segundos / 60}%`;
  }, 1000);
}

/* ---------- PAREJAS ---------- */
function jugarParejas() {
  // Elegimos 6 parejas sin repetir dato, para que cada concepto tenga una sola solución
  const usados = new Set();
  const ronda = barajar(deMiLey(PAREJAS)).filter(p => !usados.has(p[2]) && usados.add(p[2])).slice(0, 6);
  const derecha = barajar(ronda.map((_, i) => i));
  const hechas = new Set(), conError = new Set(); // conError: conceptos que has fallado alguna vez
  let elegido = null, errores = 0, fallo = null, ultima = null;

  const acabar = () => finJuego("parejas",
    errores ? `Completado con ${errores} ${errores === 1 ? "error" : "errores"}` : "Todas a la primera",
    listaRepaso(ronda.map(([ley, concepto, dato, art, porque], i) =>
      ({ bien: !conError.has(i), texto: concepto, solucion: dato, porque, fuente: origen(ley, art) }))));

  const pintarRonda = () => pintar(`<section class="banda amarilla">
      <h2>Une las parejas</h2><p>Pulsa un concepto y después su dato. Errores: ${errores}</p>
      <div class="columnas">
        <div>${ronda.map((p, i) => `<button class="boton ${hechas.has(i) ? "bien" : i === elegido ? "elegida" : ""}" aria-pressed="${i === elegido}" ${hechas.has(i) ? "disabled" : ""} data-hacer="izq" data-valor="${i}">${p[1]}</button>`).join("")}</div>
        <div>${derecha.map(i => `<button class="boton ${hechas.has(i) ? "bien" : i === fallo ? "mal" : ""}" ${hechas.has(i) ? "disabled" : ""} data-hacer="der" data-valor="${i}">${ronda[i][2]}</button>`).join("")}</div>
      </div>
      <div aria-live="polite">${ultima ? `<div class="aviso"><strong>${ultima[1]}: ${ultima[2]}</strong>${ultima[4]}</div>` : ""}</div></section>`, {
    izq: i => { elegido = Number(i); fallo = null; pintarRonda(); },
    der: i => {
      if (elegido === null) return;
      if (Number(i) === elegido) { hechas.add(elegido); ultima = ronda[elegido]; elegido = null; fallo = null; }
      else { errores++; conError.add(elegido); fallo = Number(i); }
      if (hechas.size === ronda.length) acabar();
      else pintarRonda();
    },
  });
  pintarRonda();
}

/* ---------- LA PALABRA EXACTA ---------- */
function jugarHuecos() {
  const ronda = barajar(deMiLey(HUECOS)).slice(0, 10), jugadas = [];
  let turno = 0, aciertos = 0;

  const pintarTurno = (orden, elegida) => {
    const [ley, art, texto, palabras, porque] = ronda[turno];
    const visto = elegida !== undefined;
    pintar(`<section class="banda amarilla estrecha">
        <strong>${turno + 1} de ${ronda.length}. Aciertos: ${aciertos}</strong>${origen(ley, art)}
        <p class="enunciado">${texto.replace("___", `<span class="hueco">${visto ? palabras[0] : "&nbsp;".repeat(12)}</span>`)}</p>
        <div class="fila">${orden.map(i => `<button class="boton ${visto && i === 0 ? "bien" : visto && i === elegida ? "mal" : ""}" ${visto ? "disabled" : ""} data-hacer="elegir" data-valor="${i}">${palabras[i]}</button>`).join("")}</div>
        <div aria-live="polite">${visto ? `<div class="aviso"><strong>${elegida === 0 ? "Correcto" : `La palabra es «${palabras[0]}»`}</strong>${porque}</div>` : ""}</div>
        ${visto ? `<div class="fila"><button class="boton principal" id="seguir" data-hacer="seguir">Seguir</button></div>` : ""}
      </section>`, {
      elegir: i => {
        const bien = i === "0";
        if (bien) aciertos++;
        jugadas.push({ bien, texto: texto.replace("___", "…"), solucion: palabras[0], porque, fuente: origen(ley, art) });
        pintarTurno(orden, Number(i)); document.getElementById("seguir").focus();
      },
      seguir: () => {
        turno++;
        if (turno < ronda.length) return pintarTurno(barajar([0, 1, 2]));
        marca("huecos", aciertos);
        finJuego("huecos", `${aciertos} de ${ronda.length} palabras exactas`, listaRepaso(jugadas));
      },
    });
  };
  pintarTurno(barajar([0, 1, 2]));
}

/* ---------- CLASIFICA ---------- */
let ultimaClasifica = null; // para no repetir la misma ronda dos veces seguidas
function jugarClasifica() {
  const posibles = deMiLey(CLASIFICA, x => x.ley);
  const juego = barajar(posibles).find(j => j !== ultimaClasifica) ?? posibles[0];
  ultimaClasifica = juego;
  const tarjetas = barajar(juego.items), resultados = [];

  const pintarTurno = () => {
    const [texto, caja, porque] = tarjetas[resultados.length], previo = resultados.at(-1);
    pintar(`<section class="banda amarilla estrecha">
        <h2>${juego.titulo}</h2><strong>Tarjeta ${resultados.length + 1} de ${tarjetas.length}</strong>
        <p class="tarjeta-grande">${texto}</p>
        <div class="fila">${juego.cajas.map((c, i) => `<button class="boton" data-hacer="caja" data-valor="${i}">${c}</button>`).join("")}</div>
        <div aria-live="polite">${previo ? `<div class="aviso"><strong>${previo.bien ? "Bien" : "No"}. ${previo.texto}: ${previo.solucion}</strong>${previo.porque}</div>` : ""}</div>
      </section>`, {
      caja: i => {
        resultados.push({ bien: Number(i) === caja, texto, solucion: juego.cajas[caja], porque });
        if (resultados.length < tarjetas.length) return pintarTurno();
        finJuego("clasifica", `${resultados.filter(r => r.bien).length} de ${tarjetas.length} en su caja`,
          `<p>${juego.porque}</p>${listaRepaso(resultados)}`);
      },
    });
  };
  pintarTurno();
}

/* ---------- ORDENA LOS PASOS ---------- */
let ultimaOrdena = null;
function jugarOrdena() {
  const posibles = deMiLey(ORDENA, x => x.ley);
  const juego = barajar(posibles).find(j => j !== ultimaOrdena) ?? posibles[0];
  ultimaOrdena = juego;
  const mezcla = barajar(juego.pasos.map((_, i) => i));
  let colocados = 0, errores = 0, fallo = null;

  // Los pasos ya colocados, cada uno con su justificación debajo
  const listaHecha = () => `<ol class="ordenados">${juego.pasos.slice(0, colocados).map(([paso, porque]) =>
    `<li>${paso}<span>${porque}</span></li>`).join("")}</ol>`;
  const pintarTurno = () => pintar(`<section class="banda amarilla estrecha">
      <h2>${juego.titulo}</h2><p>¿Cuál va en el puesto ${colocados + 1}? Errores: ${errores}</p>
      ${listaHecha()}
      <div class="respuestas">${mezcla.filter(i => i >= colocados).map(i =>
        `<button class="boton ${i === fallo ? "mal" : ""}" style="text-align:left" data-hacer="paso" data-valor="${i}">${juego.pasos[i][0]}</button>`).join("")}</div>
    </section>`, {
    paso: i => {
      if (Number(i) === colocados) { colocados++; fallo = null; } else { errores++; fallo = Number(i); }
      if (colocados === juego.pasos.length) finJuego("ordena", errores ? `Ordenado con ${errores} ${errores === 1 ? "error" : "errores"}` : "Orden perfecto",
        `<p>${juego.titulo}. Este es el orden correcto:</p>${listaHecha()}`);
      else pintarTurno();
    },
  });
  pintarTurno();
}

/* ---------- ¿CUÁNTOS DELEGADOS? ---------- */
function jugarDelegados() {
  // De 31 a 49 trabajadores hay 1 delegado; a partir de 50 manda la escala
  const tramos = [[31, 49, 1], ...ESCALA], total = 10, jugadas = [];
  let turno = 0, aciertos = 0;

  // Inventa una plantilla. Una de cada tres veces usa el límite exacto del tramo, que es donde más se falla
  const nuevo = () => {
    const [desde, hasta, delegados] = tramos[Math.floor(Math.random() * tramos.length)];
    const alAzar = desde + Math.floor(Math.random() * (hasta - desde + 1));
    const plantilla = Math.random() < 1 / 3 ? (Math.random() < 0.5 || desde === 4001 ? desde : hasta) : alAzar;
    return { plantilla, desde, hasta, delegados };
  };
  const cifra = n => n.toLocaleString("es-ES", { useGrouping: "always" });

  // Explica en qué tramo de la escala cae la plantilla
  const explicar = ({ desde, hasta, delegados }) => {
    const tramo = desde === 4001 ? "De 4.001 trabajadores en adelante" : `De ${cifra(desde)} a ${cifra(hasta)} trabajadores`;
    return `${tramo}: ${delegados}. Art. 35.2 de la Ley 31/1995.`;
  };

  const pintarTurno = (caso, dicho) => {
    const visto = dicho !== undefined;
    pintar(`<section class="banda amarilla estrecha">
        <strong>${turno + 1} de ${total}. Aciertos: ${aciertos}</strong>
        <p class="enunciado">Una empresa tiene ${cifra(caso.plantilla)} trabajadores. ¿Cuántos Delegados de Prevención le corresponden?</p>
        <div class="fila digitos">${[1, 2, 3, 4, 5, 6, 7, 8].map(n => `<button class="boton ${visto && n === caso.delegados ? "bien" : visto && n === dicho ? "mal" : ""}" ${visto ? "disabled" : ""} data-hacer="decir" data-valor="${n}">${n}</button>`).join("")}</div>
        <div aria-live="polite">${visto ? `<div class="aviso"><strong>${dicho === caso.delegados ? "Correcto" : `Son ${caso.delegados}`}</strong>${explicar(caso)}</div>` : ""}</div>
        ${visto ? `<div class="fila"><button class="boton principal" id="seguir" data-hacer="seguir">Seguir</button></div>` : ""}
      </section>`, {
      decir: n => {
        const bien = Number(n) === caso.delegados;
        if (bien) aciertos++;
        jugadas.push({ bien, texto: `${cifra(caso.plantilla)} trabajadores`, porque: explicar(caso),
          solucion: `${caso.delegados} ${caso.delegados === 1 ? "delegado" : "delegados"}` });
        pintarTurno(caso, Number(n)); document.getElementById("seguir").focus();
      },
      seguir: () => {
        turno++;
        if (turno < total) return pintarTurno(nuevo());
        marca("delegados", aciertos);
        finJuego("delegados", `${aciertos} de ${total} plantillas bien calculadas`, listaRepaso(jugadas));
      },
    });
  };
  pintarTurno(nuevo());
}
