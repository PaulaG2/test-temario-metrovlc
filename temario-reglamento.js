/* =====================================================================
   REGLAMENTO DE CIRCULACIÓN FERROVIARIO Y TRANVIARIO (versión V1-05)
   ---------------------------------------------------------------------
   Igual que "temario-manual.js": AÑADE contenido a las listas creadas en
   "preguntas.js" y "juegos-datos.js", así que se carga después de ellas.

   Formato de cada pregunta:
     [artículo, enunciado, [CORRECTA, falsa, falsa, falsa], explicación]

   Cómo se lee un artículo, por ejemplo III.04.06:
     III = título     04 = capítulo     06 = número de artículo
   ===================================================================== */

PREGUNTAS.reglamento = [

  /* ---------- TÍTULO I: disposición preliminar ---------- */
  ["I.01.01","Las modificaciones del Reglamento se dan a conocer al personal mediante:",["Consignas de seguridad del Área de Operaciones","Avisos publicados por cada Jefatura de Línea","Órdenes de servicio de la Gerencia de FGV","Boletines de Órdenes e Informaciones (BOI)"],"Además es preceptiva la conformidad previa del Área de Seguridad en la Circulación (ASC)."],
  ["I.01.02","¿Cómo se llaman las hojas que sustituyen a otras del Reglamento?",["Modificativos","Consignas","Anexos","Avisos"],"El Reglamento se edita por el sistema de hojas intercambiables."],
  ["I.01.05","¿Qué reloj marca la hora oficial para todos los procesos de circulación?",["El reloj patrón del Puesto de Mando","El reloj de cada estación servida","El reloj de la cabina de conducción","El teléfono móvil del maquinista"],"Está regulado por el estándar de Tiempo Universal Coordinado (UTC)."],
  ["I.01.06","En la numeración «Art. IV.01.06», el número 01 indica:",["El capítulo","El título","El orden del artículo","La versión"],"Título IV, capítulo 01, artículo 06."],
  ["I.02.02","Se toma un desvío «de punta» cuando el tren circula:",["Desde la punta de la aguja hacia el talón","Desde el talón de la aguja hacia la punta","Siempre por la vía desviada","Siempre a contravía"],"De punta se puede ir a una vía o a otra. De talón solo se puede salir de una vía."],
  ["I.02.02","¿Qué ocurre si se talona un desvío que no es talonable?",["Se produce su rotura","Se bloquea el enclavamiento","No ocurre nada, vuelve solo","Se activa el efecto pedal"],"Los talonables están señalizados con una T."],
  ["I.02.07","Según el Reglamento, «circulación» es todo vehículo ferroviario que:",["En movimiento o parado, intercepte la vía general","Se encuentre en movimiento por cualquier vía","Transporte viajeros entre dos estaciones","Tenga asignado un número en el Libro de Itinerarios"],"También cuenta si está parado, siempre que intercepte la vía general."],
  ["I.02.24","En el empuje de trenes, la responsabilidad es:",["Compartida por ambos maquinistas","Del maquinista de la composición de cabeza","Del maquinista de la composición de cola","Del Gestor/a de Tráfico Centralizado"],"A doble tracción o remolcando, en cambio, responde quien circula en primer lugar."],
  ["I.02.25","El régimen de maniobras consiste en circular:",["Con marcha a la vista, sin exceder los 30 km/h","Con marcha a la vista, sin exceder los 10 km/h","Con marcha normal, sin exceder los 30 km/h","Con marcha normal, sin exceder los 40 km/h"],"Con marcha a la vista y 10 km/h es «paso de persona»."],
  ["I.02.25","Circular a «paso de persona» significa no exceder de:",["10 km/h","5 km/h","15 km/h","30 km/h"],"Siempre con marcha a la vista."],
  ["I.02.27","En ERT, los apeaderos o paradas son paradas facultativas:",["Todos, excepto los de final de trayecto","Todos, sin ninguna excepción","Solo los que marque el Libro de Itinerarios","Ninguno, siempre hay que parar"],"El tren se detiene si alguien quiere subir o bajar."],
  ["I.02.36","A efectos del Reglamento, el retroceso de trenes es:",["El cambio del sentido de la marcha debido a una incidencia","La marcha de un tren par por la vía impar en vía doble","Cualquier movimiento de maniobras dentro de un depósito","La vuelta de un tren lanzadera a su estación de origen"],"Salvo excepción justificada, hay que cambiar de cabina para ver la vía."],
  ["I.02.35","El rebase es efectivo cuando ha sobrepasado completamente la señal:",["El último vehículo del tren","El primer eje del tren","La cabina de conducción","La mitad de la composición"],"Por ejemplo, la señal de Fin de Velocidad Limitada."],
  ["I.02.46","Un tren especial es aquel que:",["No figura en el Libro de Itinerarios","No tiene parada hasta su destino","No tiene fijados los días en que circula","No lleva nunca viajeros"],"El que figura es «regular»; si no tiene fijados los días, «discrecional»."],
  ["I.02.45","El tren que no tiene parada prescrita hasta su destino es:",["Directo","Semidirecto","Lanzadera","Especial"],"El semidirecto no para en algunas estaciones."],
  ["I.02.44","¿Cuál es la finalidad de un tren de trabajos?",["Transportar materiales y revisar, mantener o reparar la infraestructura","Llevar viajeros cuando no figura en el Libro de Itinerarios","Hacer de forma continua el mismo trayecto de ida y vuelta entre dos estaciones","Trasladar unidades de tren sin viajeros hasta el depósito"],"Trasladar unidades sin pasaje es un tren especial de material vacío."],
  ["I.04.02","El BOI se formaliza:",["Por duplicado: el original para el maquinista y la copia para la dependencia","Por duplicado: la copia para el maquinista y el original para la dependencia","Por triplicado: maquinista, dependencia y Puesto de Mando","En un solo ejemplar, que conserva siempre el Puesto de Mando"],"Debe firmarlo quien lo recibe y ambos anotan su número de agente."],
  ["I.04.02","Si a un tren se le cambia la denominación, ¿qué órdenes del BOI deja de poder aplicar sin nueva autorización?",["La autorización de rebase de señales","Las limitaciones de velocidad","La información de pasos a nivel averiados","La información sobre trabajos"],"El rebase debe autorizarse otra vez por teléfono o con otro BOI."],
  ["I.05.01","En las comunicaciones, en lugar de «sí» y «no» debe decirse:",["«Afirmativo» y «negativo»","«Correcto» y «falso»","«Vale» y «para nada»","«Recibido, sí» y «recibido, no»"],"Se busca un lenguaje profesional sin palabras confusas."],
  ["I.05.01","Para garantizar la comprensión de un mensaje, el receptor debe:",["Repetir el mensaje recibido","Contestar «vale» y colgar","Anotarlo sin responder nada","Pedir confirmación por escrito"],"Es el principio de confirmación."],
  ["I.05.02","¿Cuál es el sistema preferente para comunicar incidencias con el material móvil?",["La telefonía móvil","El teléfono selectivo","El teléfono de piñón","La megafonía"],"Si el maquinista abandona el tren, se lleva el teléfono móvil consigo."],
  ["I.06.04","A falta de comunicación con el PM, su autoridad la asumen:",["Los/las JC, maquinistas y mandos intermedios","El personal de atención al cliente de cada estación","El Área de Seguridad en la Circulación","Los encargados/as de los trabajos en vía"],"Actuarán según lo previsto para los casos de anormalidad."],

  /* ---------- TÍTULO II: señales ---------- */
  ["II.01.03","La señal situada antes de la de entrada o la intermedia, y que avisa de su aspecto, es la:",["De avanzada","De retroceso","De maniobra","De petición de itinerario"],"No da indicación de parada. Se identifica con A o E'."],
  ["II.01.03","¿Con qué letra se identifica la señal de petición de itinerario?",["P","E","I","M"],"Está situada ante una señal E."],
  ["II.01.04","Las señales fijas se instalan generalmente:",["A la derecha, según el sentido de la marcha","A la izquierda, según el sentido de la marcha","Entre las dos vías, a ambos lados","Siempre sobre la vía, en un pórtico"],"En vía doble, las que afectan a la contravía suelen ir a la izquierda."],
  ["II.01.05","Si en un mismo lugar hay varias señales contradictorias, el maquinista:",["Se atiene a la indicación más restrictiva","Obedece a la situada más a la derecha","Obedece a la situada a mayor altura","Continúa la marcha hasta la siguiente señal"],"Si son compatibles entre sí, las obedece todas."],
  ["II.01.05","En ERF, ante una señal fija apagada, el maquinista actuará:",["Como si diera la indicación más restrictiva que pueda dar","Como si la señal no existiera, a la velocidad normal de la línea","Como si diera indicación de vía libre, con precaución","Reduciendo a 40 km/h hasta la señal siguiente"],"En ERT se aplica igual, salvo para la señal P."],
  ["II.01.06","Una señal con dos listones blancos en forma de aspa por delante:",["Está fuera de servicio y se considera inexistente","Ordena parada inmediata ante ella","Anuncia una zona de trabajos en la vía","Marca el final de una limitación temporal de velocidad"],"También puede estar girada o tapada."],
  ["II.02.01","En la señal de vía libre, el aspecto amarillo a destellos indica que:",["La circulación se realizará a contravía","La circulación se realizará por la vía normal","La señal siguiente puede estar en parada","Hay un paso a nivel averiado en el trayecto"],"El aspecto verde indica circulación por vía normal."],
  ["II.02.03","La señal que ordena regular la velocidad para poder parar ante la señal siguiente es:",["Anuncio de parada","Anuncio de precaución","Rebase autorizado","Parada momentánea"],"El anuncio de precaución informa de que la siguiente puede presentar anuncio de parada."],
  ["II.02.05","La señal de rebase autorizado ordena rebasarla:",["En régimen de maniobras, hasta el punto de estacionamiento","A marcha normal, sin limitación, hasta la señal siguiente","A paso de persona, hasta el final del andén","En modo ATO, hasta la siguiente estación"],"Siempre que nada se oponga."],
  ["II.02.06","Ante una señal azul, un tren que NO circula en ATO, ATP DO ni con códigos de velocidad debe:",["Parar ante ella sin rebasarla","Continuar en régimen de maniobras","Continuar a marcha normal","Detenerse un momento y seguir"],"Si circula en esos modos, sigue las indicaciones del sistema."],
  ["II.02.08","La señal de parada momentánea ordena detenerse y después:",["Continuar con marcha a la vista","Esperar la autorización del Puesto de Mando","Continuar a marcha normal","Retroceder hasta el andén"],"Hasta el estacionamiento o la siguiente señal fija fundamental."],
  ["II.02.14","El aspecto normal de la señal P de petición de itinerario es:",["Apagado","Rojo fijo","Blanco intermitente","Verde fijo"],"Por eso es la excepción a la regla de las señales apagadas en ERT."],
  ["II.03.05","Ante un indicador de paso a nivel con aspa roja o apagada, el maquinista debe:",["Parar al llegar al paso y reanudar a paso de persona","Seguir con precaución sin necesidad de parar","Seguir a velocidad normal dando la señal acústica","Retroceder hasta la estación anterior"],"Reanuda cuando los vehículos lo permitan y con señal acústica de atención."],
  ["II.03.05","El aspa verde intermitente de un paso a nivel indica que:",["Funciona, pero puede haber falta de seguridad en el futuro","El paso está averiado y hay que parar ante él","El cierre a la carretera es correcto y se sigue con marcha normal","El paso está cubierto por un agente con banderín"],"Ordena seguir con precaución hasta el paso."],
  ["II.03.06","El piquete de entrevías indica:",["El punto hasta el que es compatible circular por ambas vías","El punto donde empieza el Bloqueo Automático en un tramo de vía doble","La distancia que falta hasta la siguiente estación","El lugar donde se debe bajar el pantógrafo"],"Está en el ángulo de convergencia de dos vías."],
  ["II.03.11","Los cartelones de carácter temporal tienen el fondo:",["Amarillo","Blanco","Rojo","Azul"],"Lo mismo ocurre con las señales de limitación de velocidad temporales."],
  ["II.03.09","Por un seccionamiento o un aislador de sección se pasa:",["Con el manipulador en cero, sin detenerse","Con el pantógrafo bajado, sin detenerse","Con el manipulador en cero, tras detenerse","Traccionando al máximo para no quedarse parado"],"Lo ordenan las señales indicadoras para la tracción eléctrica."],
  ["II.04.03","Tras la señal de fin de velocidad limitada, el tren reanuda la marcha normal:",["Cuando se realiza el rebase efectivo","Cuando la cabina llega a la señal","Cuando lo autoriza el PM por teléfono","Cuando llega a la siguiente estación"],"Es decir, cuando ha pasado el tren entero."],
  ["II.05.02","La señal de precaución a mano, de noche, se hace con:",["Farol de luz amarilla fija","Farol de luz roja fija","Farol de luz amarilla a destellos","Farol de luz verde fija"],"De día, con el banderín amarillo desplegado."],
  ["II.05.03","Tras rebasar una señal de parada a mano que el PM desconocía, sin ver a nadie ni anormalidad, la marcha normal se reanuda a los:",["500 metros","300 metros","200 metros","100 metros"],"Hasta entonces se circula en régimen de maniobras."],
  ["II.05.04","En trabajos compatibles, la señal portátil de protección se coloca del punto efectivo de trabajo a:",["300 metros","100 metros","200 metros","500 metros"],"Es luz amarilla a destellos. En intervalo no comercial es roja y va a 100 m."],
  ["II.06.03","Un tren con todo el alumbrado de cabeza averiado se considera:",["Unidad o máquina inútil","Apto para circular a 40 km/h","Apto si hay luz en los andenes","Tren especial de pruebas"],"Se refiere a la noche, a túneles no iluminados de 300 m o más y a la mala visibilidad."],
  ["II.07.02","¿Cómo es la señal acústica de marcha atrás?",["Dos silbidos o toques de campana sostenidos","Un silbido o toque de campana sostenido","Silbidos cortos realizados de forma reiterada","Tres silbidos cortos y uno sostenido"],"Uno sostenido es atención; cortos reiterados es alarma."],
  ["II.07.03","La señal acústica de alarma ordena:",["La parada inmediata de todos los trenes y maniobras","Reducir la velocidad a paso de persona","El desalojo inmediato del pasaje","Prestar atención al siguiente paso a nivel sin protección"],"Son silbidos o toques de campana cortos y reiterados."],
  ["II.08.02","En la señal de prioridad semafórica, la luz fija informa de que:",["El tren ha sido detectado por el sistema","Faltan unos segundos para la apertura","El semáforo está averiado","El cruce está ocupado por peatones"],"Intermitente: faltan unos segundos para la apertura."],

  /* ---------- TÍTULO III: circulación ---------- */
  ["III.01.02","¿Quién puede autorizar la creación o supresión de toda clase de trenes?",["Las Jefaturas de Línea y el PM","Los/las Jefes/as de Circulación","Los/las maquinistas","El personal de atención al cliente"],"Los demás pueden proponerlo, pero no autorizarlo."],
  ["III.01.04","¿Qué cifra lleva en la centena un tren de viajeros creado por el PM?",["5","4","9","6"],"4 = material vacío creado por el PM; 9 = material creado por Orden de Servicio."],
  ["III.01.04","En los trenes de los Libros de Itinerarios, la centena puede ser:",["0, 1, 2 o 3","4 o 5","6, 7 u 8","Solo 9"],"6, 7 y 8 son trenes de viajeros creados por Orden de Servicio."],
  ["III.01.04","La numeración de los trenes se inicia cada día a las:",["4:00 h","0:00 h","5:00 h","6:00 h"],"El primer tren impar lleva el 1 y el primer par, el 2."],
  ["III.02.03","¿Con cuánta antelación debe estar en el andén el maquinista que recibe un tren en un relevo?",["2 minutos","1 minuto","5 minutos","10 minutos"],"Respecto a la hora grafiada de llegada."],
  ["III.04.01","En vía doble, el sentido normal de circulación es:",["Por la derecha, en dirección al destino","Por la izquierda, en dirección al destino","Por la vía que marque el maquinista","Por cualquiera de las dos vías"],"Vía par o descendente; vía impar o ascendente."],
  ["III.04.06","¿Cuánto espera un tren detenido ante una señal en parada antes de llamar al/a la GTC?",["1 minuto","2 minutos","3 minutos","4 minutos"],"Si no había sido autorizado antes a rebasarla."],
  ["III.04.06","Al paso por andenes sin sistema de protección operativo, en ERF no se excederá de:",["40 km/h","30 km/h","25 km/h","50 km/h"],"En ERT, 30 km/h."],
  ["III.05.01","¿A partir de qué retraso en destino hay que anotarlo en el Boletín de Tracción?",["4 minutos","1 minuto","3 minutos","10 minutos"],"Retrasos iguales o superiores a 4 minutos, con sus causas."],
  ["III.05.01","Con visibilidad muy difícil, la velocidad debe permitir detener el tren:",["En la mitad de la distancia visible","En toda la distancia visible","En un tercio de la distancia visible","En menos de 100 metros"],"Es una de las obligaciones generales del maquinista."],
  ["III.05.03","Si un tren se detiene al paso por una señal fija fundamental que indica vía libre:",["Debe llamar al/a la GTC antes de continuar","Puede continuar porque la señal lo permite","Debe retroceder hasta dejarla libre","Espera un minuto y continúa a la vista"],"Se llama con independencia del aspecto de la señal."],
  ["III.05.05","En ERT sin BA, entre trenes parados en el trayecto se guarda una distancia aproximada de:",["2 metros","5 metros","10 metros","1 metro"],"También aparece en la tabla del Anexo I."],
  ["III.05.06","En las travesías de ERT sin BA, como norma general, tiene prioridad el tren que:",["Viene por la derecha","Viene por la izquierda","Llega con más retraso","Lleva más viajeros"],"Siempre con especial precaución."],
  ["III.06.01","La velocidad máxima a contravía en ERF, sin sistema de protección automática, es:",["40 km/h","30 km/h","25 km/h","50 km/h"],"En ERT es de 25 km/h."],
  ["III.06.01","La velocidad máxima a contravía en ERT es:",["25 km/h","15 km/h","30 km/h","40 km/h"],"En ERF, 40 km/h."],
  ["III.07.01","¿Cuándo se circula por Vía Única Temporal?",["Cuando en vía doble no se pueda usar una de las vías, o lo disponga una consigna o el PM","Cuando en vía única haya dos trenes esperando para cruzarse en una misma estación o apeadero","Cuando un tren hace continuamente el mismo trayecto de ida y vuelta por una vía","Cuando no funciona el Bloqueo Automático en un tramo de vía única"],"No se aplica en ERT sin BA."],
  ["III.08.01","En Régimen Lanzadera, ¿cuántas composiciones pueden circular por trayecto?",["Una","Dos","Tres","Las que decida el PM"],"El tren conserva su número en todos los movimientos."],
  ["III.08.01","En Régimen Lanzadera, la autorización de rebase de una señal vale:",["Una única vez","Para todo el servicio","Mientras conserve el número","Durante una hora"],"Hay que volver a aplicar el PRS cada vez que se pase por la señal."],
  ["III.09.03","Como norma general, la zona protegida de maniobras está comprendida entre:",["Las señales de entrada","Las señales de salida","Los piquetes de entrevías","Los extremos del andén"],"Puede extenderse hasta el cartelón de límite de maniobra."],
  ["III.09.05","Las maniobras con viajeros a bordo:",["Solo se hacen en casos excepcionales, con autorización del/de la GTC","Están permitidas siempre, a condición de no superar los 10 km/h","Están prohibidas en todo caso, sin ninguna excepción","Se pueden hacer si lo decide el/la maquinista"],"La norma general es sin pasaje."],
  ["III.10.01","Ante un paso a nivel sin protección, pero cubierto por un agente, el maquinista:",["Detiene el tren y reanuda a paso de persona cuando se lo indiquen","Continúa sin detenerse, atento a las señales del agente","Continúa a 30 km/h y da la señal acústica de alarma hasta rebasarlo","Espera a que la avería del paso quede reparada"],"Al iniciar la marcha hace la señal acústica de atención."],

  /* ---------- TÍTULO IV: bloqueos ---------- */
  ["IV.01.02","¿Cuál de estos NO es un sistema de bloqueo según el Reglamento?",["Régimen Lanzadera","Bloqueo Automático","Bloqueo por Ocupación","Bloqueo por PRS"],"El RL y la VUT son condiciones de circulación, no bloqueos."],
  ["IV.01.04","En BA, el cantón de bloqueo es la parte de vía comprendida entre:",["Dos señales de bloqueo consecutivas","Dos estaciones servidas consecutivas","Dos puntos kilométricos cualesquiera","Una señal de avanzada y otra de entrada"],"O entre circuitos de vía, si el equipamiento lo permite."],
  ["IV.01.06","¿Cuántos Libros de Rebase de Señales existen?",["Tres: pares, impares y vía única","Dos: pares e impares","Uno para todos los trenes","Cuatro: dos por cada sentido de marcha"],"Dos para vía doble y uno para vía única."],
  ["IV.01.06","En el Libro de Rebase de Señales se anotan:",["Las autorizaciones con agrupación de señales","Las averías de los trenes que están en circulación","Las publicaciones pendientes de firmar","Los relevos entre maquinistas"],"Está foliado y numerado, sin arrancar hojas ni dejar líneas en blanco."],
  ["IV.02.02","Las señales de BA, salvo algunas intermedias, permanecen normalmente:",["En indicación de parada","En indicación de vía libre","Apagadas","En anuncio de parada"],"Vuelven a parada en cuanto el tren las rebasa."],
  ["IV.02.09","Si falla el CTC, pero funcionan el BA y el mando local de las estaciones:",["No se cambia el sistema de bloqueo","Se pasa a Bloqueo por Ocupación en todo el tramo","Se pasa a Bloqueo por PRS","Se suspende la circulación"],"Las estaciones servidas designadas informan al PM de la salida de trenes."],
  ["IV.03.01","¿Para cuál de estos casos se aplica el Bloqueo por Ocupación?",["Trenes con deficiencia de shuntado","Señal de salida apagada","Trenes en Régimen Lanzadera","Avería de un cruce semafórico en ERT"],"También trabajos incompatibles, trenes de trabajos y protección de la vía."],
  ["IV.03.02","¿Entre quiénes se establece el Bloqueo por Ocupación?",["El/la GTC y el/la encargado/a de trabajos o maquinista","El/la piloto de seguridad y el/la maquinista","Dos Jefes/as de Circulación de estaciones contiguas","El/la JC y el/la agente caracterizado/a"],"Es indispensable que haya comunicación telefónica."],
  ["IV.04.01","El Bloqueo por PRS se utiliza:",["Tren a tren, con señales apagadas o en parada","Para todos los trenes de una misma jornada","Solo para los trenes de trabajos en vía","Solo en ERT sin Bloqueo Automático"],"Lo establecen el/la GTC y el/la maquinista por teléfono."],
  ["IV.04.03","Para autorizar el rebase de varias señales con agrupación, estas deben ser:",["Consecutivas","Del mismo color","De estaciones distintas","De la misma vía par"],"La última de la agrupación es la primera señal a obedecer."],
  ["IV.04.03","Tras un PRS con agrupación, ¿qué debe comunicar el maquinista al/a la GTC?",["El rebase efectivo de la primera señal a obedecer","El rebase de cada una de las señales de la agrupación","La llegada del tren a su destino final","La velocidad a la que ha rebasado las señales"],"O el estacionamiento, si la agrupación llega hasta el final del trayecto."],
  ["IV.06.02","Con dos o más enclavamientos consecutivos averiados que no funcionan ni en local, el/la GTC:",["Establece un cantón único para cada sentido y aplica PRS con agrupación","Establece Bloqueo por Ocupación entre cada dos estaciones","Suspende la circulación en todo el tramo hasta que termine la reparación","Ordena circular con marcha a la vista sin autorización"],"Solo puede haber un tren en cada cantón."],

  /* ---------- TÍTULO V: trabajos ---------- */
  ["V.01.01","En ERF, ¿con qué trabajos es incompatible el modo de conducción ATO?",["Con cualquier tipo de trabajos","Solo con los de intervalo no comercial","Solo con los itinerantes","Con ninguno"],"Lo dice el artículo de generalidades de los trabajos."],
  ["V.01.03","La Zona de Peligro o Gálibo llega desde los carriles exteriores hasta:",["2 metros","3 metros","1 metro","5 metros"],"La Zona de Riesgo llega hasta los 3 metros."],
  ["V.02.01","Una misma persona NO puede ser a la vez, en el mismo trabajo:",["Piloto de Seguridad y Encargado/a de Trabajos","Encargado/a de Trabajos y maquinista","Interlocutor/a y agente de FGV","Encargado/a de Trabajos y mando natural del equipo"],"Tampoco Piloto de Seguridad e Interlocutor/a."],
  ["V.02.03","La misión fundamental del Piloto de Seguridad es:",["Proteger al personal en trabajos compatibles con la circulación","Dirigir y ejecutar los trabajos en la vía como responsable del equipo","Conducir el tren de trabajos hasta el tajo","Intervenir en el Bloqueo por Ocupación con el PM"],"No puede hacer ninguna tarea ajena a esa protección."],
  ["V.03.01","Los trabajos compatibles con la circulación se realizan:",["En los intervalos existentes entre las circulaciones","Interrumpiendo la circulación de trenes","Solo entre el último tren del día y el primero del siguiente","Únicamente en los depósitos y talleres"],"Garantizando el paso de las circulaciones por el tajo."],
  ["V.03.02","¿Cómo se señalizan los trabajos incompatibles con la circulación?",["No se señalizan, porque los protege el BO","Con cartelones situados a 300 metros","Con luz roja a destellos a 100 metros","Con un piloto de seguridad a cada lado del tajo"],"Entre sí son compatibles si se hacen sin trenes de trabajos."],
  ["V.03.04","Los trabajos de simple operación los realizan equipos de:",["Dos o tres personas en un punto fijo","Dos o tres personas que se desplazan","Más de cinco personas en un punto fijo","Una sola persona con piloto"],"Si se desplazan a lo largo de la vía son trabajos itinerantes."],
  ["V.03.04","Los trabajos de simple operación no se pueden realizar en:",["Tramos subterráneos","Vía única","Tramos con vía única","ERF"],"Tampoco donde el personal no se pueda apartar: túneles, puentes, trincheras."],
  ["V.04.02","Los trenes de trabajos sin garantía de shuntado circulan al amparo del:",["Bloqueo por Ocupación","Bloqueo Automático","Bloqueo por PRS","Régimen Lanzadera"],"Con garantía de shuntado pueden usar cualquier bloqueo."],

  /* ---------- TÍTULO VI: averías, incidentes y accidentes ---------- */
  ["VI.01.01","Todo agente que observe un peligro para la circulación debe avisar inmediatamente a:",["Al PM o, en su defecto, al/a la JC","A su Jefatura, siempre por escrito","A la Agència de Seguretat Ferroviària","Al Área de Mantenimientos"],"Además hará la señal de alarma o la de parada a mano."],
  ["VI.02.01","¿En cuál de estos casos debe detener el tren el maquinista por propia iniciativa?",["Al apreciar una resistencia imprevista en la marcha","Al circular con dos minutos de retraso","Al solicitarlo un viajero por megafonía","Al pasar por un andén en el que no tiene parada prescrita"],"También con obstáculos, incendios, arrollamientos, colisiones, etc."],
  ["VI.02.05","Para desalojar un tren en un túnel con humo, el sentido de la evacuación será:",["Contrario al del humo","El mismo que el del humo","Hacia la estación más cercana","Siempre hacia la cola del tren"],"Se coordina con el/la GTC, tras asegurar la vía contigua."],
  ["VI.03.01","En vía con balasto en superficie, no se circula por una zona inundada cuando:",["El agua supera la cabeza del carril o no se ve el balasto","El agua supera en 10 cm la cabeza del carril, pero nunca antes","El agua llega al pie del carril","Hay cualquier cantidad de agua en la vía"],"En plataforma tranviaria, el límite son unos 10 cm sobre la cabeza del carril."],
  ["VI.03.01","Cuando se autoriza excepcionalmente pasar por una zona inundada, no se excederá de:",["10 km/h","15 km/h","5 km/h","30 km/h"],"Requiere que alguien responsable valore el nivel: como mucho 10 cm."],
  ["VI.03.01","¿A qué distancia del obstáculo se protege la vía interceptada con la señal de parada a mano?",["300 metros","100 metros","200 metros","500 metros"],"Es la misma distancia que para proteger un tren descarrilado."],
  ["VI.03.02","¿Cuándo puede un maquinista retroceder sin autorización?",["Ante un peligro inminente y solo lo preciso para evitarlo","Cuando se haya pasado un andén y haya viajeros esperando en él","Cuando lleve más de diez minutos detenido","Cuando circule por vía única sin cruce"],"Por ejemplo, riesgo de asfixia en un túnel o inundación."],
  ["VI.03.03","Tras un descarrilamiento, el maquinista NO debe:",["Intentar encarrilar el tren arbitrariamente","Bajar el pantógrafo","Asegurar que toda la composición está bien frenada","Atender e informar al pasaje"],"Avisa urgentemente al PM indicando si invade el gálibo contrario."],
  ["VI.04.03","Si se interrumpe la corriente en la línea de contacto, el maquinista debe:",["Poner el manipulador a cero y aprovechar la inercia para detenerse en lugar adecuado","Mantener el manipulador en tracción, sin detenerse, hasta que vuelva la corriente a la línea","Aplicar de inmediato el freno de urgencia en el lugar donde se encuentre","Bajar del tren y pedir por teléfono el corte urgente de la tensión"],"Es el PM quien comunica cuándo se reanuda la marcha."],
  ["VI.04.08","Ante un incendio en marcha dentro de un túnel, el maquinista debe:",["Seguir la distancia mínima indispensable para salir de él","Detener el tren inmediatamente en el túnel y desalojar al pasaje","Retroceder hasta la estación anterior","Continuar hasta el final del trayecto"],"Si está muy cerca de un andén, sigue hasta estacionar en él."],
  ["VI.04.09","En un arrollamiento con víctima mortal, el maquinista, como norma general:",["Permanece custodiando el cadáver hasta que lleguen las autoridades","Retira el cadáver de la vía y continúa la marcha","Continúa hasta la siguiente estación y avisa desde allí a las autoridades","Deja a un viajero custodiando y sigue"],"Solo podrá seguir con autorización del PM y un agente custodiando."],
  ["VI.05.03","Una vez pedido el socorro, el tren averiado:",["Permanece parado hasta que se anule la petición y autorice el PM","Puede reanudar la marcha por su cuenta si antes consigue repararse","Puede retroceder hasta el andén más cercano","Avanza a paso de persona hacia el socorro"],"Así el tren de socorro sabe exactamente dónde está."],
  ["VI.05.03","Siempre que sea posible, a un tren averiado lo socorre:",["El primer tren que haya detrás","El primer tren que haya delante","Una locomotora del depósito","El tren de trabajos más cercano"],"Se procura desalojar a los viajeros en un andén."],
];

/* ---------- SEMÁFORO: [documento, artículo, frase, ¿es verdad?, por qué] ---------- */
FRASES.push(...[
  ["reglamento","I.02.25","Régimen de maniobras: marcha a la vista sin exceder los 30 km/h.",true,"A 10 km/h es paso de persona."],
  ["reglamento","I.02.24","En el empuje de trenes responde solo el maquinista de cabeza.",false,"La responsabilidad es compartida."],
  ["reglamento","I.05.01","En las comunicaciones puede decirse «vale».",false,"Se dice «conforme», «enterado», «afirmativo»..."],
  ["reglamento","II.01.03","La señal de avanzada da indicación de parada.",false,"Solo avisa del aspecto de la siguiente."],
  ["reglamento","II.01.05","Dos señales contradictorias: obedezco la más restrictiva.",true,"Si son compatibles, todas."],
  ["reglamento","II.07.03","Silbidos cortos y reiterados: señal de alarma.",true,"Ordena parada inmediata de todos los trenes."],
  ["reglamento","II.03.11","Un cartelón con fondo amarillo es temporal.",true,"Igual que las limitaciones temporales de velocidad."],
  ["reglamento","III.04.01","En vía doble se circula por la izquierda.",false,"Por la derecha, en dirección al destino."],
  ["reglamento","III.05.03","Si me detengo sobre una señal en vía libre, puedo seguir sin llamar.",false,"Hay que llamar al/a la GTC sea cual sea el aspecto."],
  ["reglamento","III.06.01","En ERT, a contravía, el máximo es 25 km/h.",true,"En ERF, 40 km/h."],
  ["reglamento","III.08.01","En Régimen Lanzadera pueden circular dos composiciones por trayecto.",false,"Solo una."],
  ["reglamento","IV.02.02","Las señales de BA están normalmente en vía libre.",false,"Normalmente en parada, salvo algunas intermedias."],
  ["reglamento","IV.03.01","Los trabajos incompatibles se protegen con el BO.",true,"Por eso no se señalizan."],
  ["reglamento","V.01.03","La Zona de Riesgo llega hasta los 2 metros.",false,"3 metros. La de Peligro, 2 metros."],
  ["reglamento","V.02.01","El Piloto de Seguridad puede ser también Encargado de ese trabajo.",false,"Son funciones incompatibles."],
  ["reglamento","VI.05.03","Si reparo el tren tras pedir socorro, sigo sin más.",false,"Hay que anular la petición y tener autorización del PM."],
  ["reglamento","VI.03.01","La vía interceptada se protege a 300 metros.",true,"Con la señal de parada a mano."],
  ["reglamento","III.04.06","Ante una señal en parada, llamo al/a la GTC al cabo de 1 minuto.",true,"Si no tenía ya autorización para rebasarla."],
]);

/* ---------- PAREJAS: [documento, concepto, dato, artículo, por qué] ---------- */
PAREJAS.push(...[
  ["reglamento","Paso de persona","10 km/h","Anexo I","Es marcha a la vista sin exceder los 10 km/h (cap. I.02)."],
  ["reglamento","Desvío tranviario a desviada","15 km/h","Anexo I","En ERT, 15 km/h. En ERF son 30, el doble."],
  ["reglamento","Contravía en ERT","25 km/h","Anexo I","25 km/h sin sistema de protección automática de trenes. En ERF son 40."],
  ["reglamento","Régimen de maniobras","30 km/h","Anexo I","Es marcha a la vista sin exceder los 30 km/h (cap. I.02)."],
  ["reglamento","Contravía en ERF","40 km/h","Anexo I","40 km/h sin sistema de protección automática de trenes. En ERT son 25."],
  ["reglamento","Líneas de ERT sin BA","50 km/h","Anexo I","50 km/h es el límite al circular sin Bloqueo Automático en régimen tranviario."],
  ["reglamento","Zona de Peligro o Gálibo","A 2 metros","V.01.03","Se mide a dos metros de los carriles exteriores."],
  ["reglamento","Zona de Riesgo","A 3 metros","V.01.03","Se mide a tres metros de los carriles exteriores: un metro más que la de Peligro."],
  ["reglamento","Señal en trabajo no comercial","A 100 metros","II.05.04","En intervalo no comercial, a 100 m. En trabajos compatibles, a 300 m."],
  ["reglamento","Protección de un descarrilamiento","A 300 metros","VI.03.03","Las señales de parada a mano se colocan a 300 metros."],
  ["reglamento","Silbido sostenido","Atención","II.07.01","Un solo silbido o toque de campana sostenido."],
  ["reglamento","Dos silbidos sostenidos","Marcha atrás","II.07.02","Dos toques sostenidos anuncian la marcha atrás."],
  ["reglamento","Silbidos cortos reiterados","Alarma","II.07.03","Ordena la parada inmediata de todos los trenes y maniobras."],
  ["reglamento","BO","Bloqueo por Ocupación","IV.03.01","Protege, entre otros casos, los trabajos incompatibles con la circulación."],
  ["reglamento","PRS","Rebase de señales","IV.04.03","Es el Procedimiento de Rebase de Señales: autoriza a pasar señales en parada."],
  ["reglamento","VUT","Vía Única Temporal","III.07.01","Se usa cuando en vía doble solo queda disponible una de las vías."],
  ["reglamento","Retraso que se justifica","4 minutos","III.05.01","Los retrasos en destino de 4 minutos o más se anotan en el Boletín de Tracción."],
  ["reglamento","Centena 5 en el número de tren","Viajeros, creado por el PM","III.01.04","El PM usa el 4 para trenes vacíos y el 5 para trenes de viajeros."],
  ["reglamento","Centena 9 en el número de tren","Material, por Orden de Servicio","III.01.04","Por Orden de Servicio: 6, 7 y 8 son de viajeros, y 9 de material o vacío."],
]);

/* ---------- HUECOS: [documento, artículo, "texto ___", [correcta, falsa, falsa], por qué] ---------- */
HUECOS.push(...[
  ["reglamento","I.02.25","Se denomina paso de persona a circular con marcha a la vista sin exceder los ___ km/h.",["10","15","30"],"El límite de 30 km/h es el del régimen de maniobras."],
  ["reglamento","I.01.05","La hora oficial es la del reloj patrón del ___.",["Puesto de Mando","Depósito","Área de Operaciones"],"Así todos los procesos de circulación usan una única hora."],
  ["reglamento","II.01.05","Si las señales son contradictorias, se atendrá a la indicación más ___.",["restrictiva","permisiva","cercana"],"Ante la duda se elige siempre lo más seguro."],
  ["reglamento","III.01.04","La numeración de los trenes se iniciará a las ___ de cada día.",["4:00 h","0:00 h","6:00 h"],"El día de servicio no empieza a medianoche."],
  ["reglamento","III.02.03","Quien recibe el tren estará en el andén ___ minutos antes.",["2","5","10"],"Se cuentan desde la hora grafiada de llegada al punto de relevo."],
  ["reglamento","III.05.01","Con mala visibilidad se debe poder detener el tren en la ___ de la distancia visible.",["mitad","totalidad","cuarta parte"],"Así queda margen por si aparece un obstáculo."],
  ["reglamento","III.09.03","La zona protegida de maniobras es la comprendida entre las señales de ___.",["entrada","salida","avanzada"],"Como norma general. Con enclavamiento electrónico puede llegar hasta el cartelón de límite de maniobra."],
  ["reglamento","IV.03.02","Los límites de un cantón de BO no se rebasan aunque las ___ lo permitan.",["señales","consignas","agujas"],"El tren o el trabajo está protegido solo dentro del cantón que se le ha entregado."],
  ["reglamento","V.03.04","Los trabajos de simple operación los hacen equipos de ___ personas.",["dos o tres","cuatro o cinco","seis o más"],"Son reparaciones o tareas de conservación en un punto fijo."],
  ["reglamento","VI.03.03","Tras descarrilar, el maquinista bajará el ___.",["pantógrafo","freno","disyuntor"],"Además, no debe intentar encarrilar el tren y asegura que toda la composición está frenada."],
  ["reglamento","VI.03.01","En la zona inundada autorizada no se excederá de ___ km/h.",["10","15","25"],"Con un máximo de 10 cm de agua por encima de la cabeza del carril (anexo I)."],
]);

/* ---------- CLASIFICA: tarjetas [texto, número de su caja (0, 1 o 2), por qué] ---------- */
CLASIFICA.push(
  { ley:"reglamento", titulo:"¿Qué sistema se aplica?", cajas:["BA","BO","PRS"],
    porque:"El BO protege trabajos y trenes que no shuntan. El PRS se usa cuando hay señales apagadas o en parada.",
    items:[
      ["Circulación normal con señales automáticas", 0, "Las señales protegen al tren de forma automática."],
      ["Trabajo incompatible con la circulación", 1, "El BO entrega el cantón bloqueado a quien trabaja."],
      ["Tren que no shunta", 1, "Si no shunta, los circuitos de vía no lo detectan."],
      ["Señal de salida apagada", 2, "Hay que autorizar al tren a rebasarla."],
      ["Enclavamiento averiado", 2, "Sus señales quedan en parada y hay que autorizar el rebase."],
      ["Avería del CTC con las señales funcionando", 0, "Art. IV.02.09: si el BA funciona, no se cambia de sistema."],
    ] },
  { ley:"reglamento", titulo:"¿Velocidad de ERF o de ERT?", cajas:["ERF","ERT"],
    porque:"ERF: desvío a 30, andén a 40 y contravía a 40. ERT: desvío a 15, andén a 30 y contravía a 25.",
    items:[
      ["Desvío a desviada: 30 km/h", 0, "En ERF, el doble que en ERT."],
      ["Desvío a desviada: 15 km/h", 1, "En ERT, la mitad que en ERF."],
      ["Paso por andén: 40 km/h", 0, "En ERF, sin detención y sin protección automática."],
      ["Paso por andén: 30 km/h", 1, "En ERT, sin detención y sin protección automática."],
      ["Contravía: 40 km/h", 0, "En ERF, sin protección automática."],
      ["Contravía: 25 km/h", 1, "En ERT, sin protección automática."],
    ] },
  { ley:"reglamento", titulo:"¿Quién lo hace en los trabajos?", cajas:["Encargado/a de Trabajos","Piloto de Seguridad"],
    porque:"El/la Encargado/a dirige el trabajo e interviene en el BO; el Piloto solo protege al personal.",
    items:[
      ["Interviene en el Bloqueo por Ocupación", 0, "Art. V.02.02: interviene junto con el PM."],
      ["Dirige y ejecuta el trabajo", 0, "Art. V.02.02: dirige, controla y, si procede, ejecuta."],
      ["Devuelve la vía libre al/a la GTC en el BO", 0, "Art. V.02.02: la entrega sin trenes, personas ni materiales."],
      ["Avisa cuando se aproxima un tren", 1, "Art. V.02.03: hace señales ópticas o acústicas de aviso."],
      ["No hace nada ajeno a la protección", 1, "Art. V.02.03: así no se distrae de su misión."],
      ["Hace la señal de parada ante un riesgo inminente", 1, "Art. V.02.03: muestra al maquinista la señal de parada a mano."],
    ] }
);

/* ---------- ORDENA: pasos [texto, por qué], escritos ya en su orden correcto ---------- */
ORDENA.push(
  { ley:"reglamento", titulo:"De menor a mayor velocidad",
    pasos:[
      ["Paso de persona", "10 km/h. Es marcha a la vista muy lenta."],
      ["Desvío tranviario a desviada", "15 km/h. En ERF, el desvío a desviada se pasa a 30."],
      ["Contravía en ERT", "25 km/h, sin protección automática de trenes."],
      ["Régimen de maniobras", "30 km/h. Es marcha a la vista con ese tope."],
      ["Contravía en ERF", "40 km/h, sin protección automática de trenes."],
      ["Líneas de ERT sin BA", "50 km/h. Es la más alta de esta lista."],
    ] },
  { ley:"reglamento", titulo:"Desalojo entre estaciones (art. VI.02.05)",
    pasos:[
      ["Solicitar la detención de trenes por la vía contigua", "Paso 2.1: se pide al/a la GTC, para que nadie sea arrollado."],
      ["Asegurarse de que se ha interrumpido", "Paso 2.2: no basta con pedirlo, hay que confirmarlo."],
      ["Coordinar el sentido de la evacuación", "Paso 2.3: si hay humo, en sentido contrario a este."],
      ["Dar instrucciones al pasaje", "Paso 2.4: qué puertas se usan y hacia dónde ir."],
      ["Abrir las puertas y ayudar a bajar", "Paso 2.5: las puertas se abren al final, cuando ya es seguro."],
    ] },
  { ley:"reglamento", titulo:"PRS con agrupación de señales (art. IV.04.03)",
    pasos:[
      ["El/la GTC autoriza el rebase", "Nombra la primera señal a rebasar y la primera a obedecer."],
      ["El/la maquinista repite la autorización", "Repetirla confirma que la ha entendido bien."],
      ["Rebasa las señales consecutivas", "Solo las de la agrupación autorizada."],
      ["La composición rebasa entera la primera señal a obedecer", "Cuenta cuando ha pasado el tren entero, no solo la cabeza."],
      ["Comunica el rebase efectivo", "Así el/la GTC sabe que el tramo ha quedado libre y lo anota en el Libro de Rebases."],
      ["El PM da la conformidad", "Cierra el procedimiento."],
    ] }
);
