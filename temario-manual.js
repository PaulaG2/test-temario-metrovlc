/* =====================================================================
   MANUAL BÁSICO DE LA OPERACIÓN FERROVIARIA (versión 04, julio de 2025)
   ---------------------------------------------------------------------
   Este archivo AÑADE contenido a las listas que ya crearon
   "preguntas.js" y "juegos-datos.js". Por eso se carga después de ellas.
   Aquí solo hay textos: el programa que los usa está en app.js y juegos.js.

   Formato de cada pregunta (igual que en preguntas.js):
     [apartado, enunciado, [CORRECTA, falsa, falsa, falsa], explicación]
   La primera opción es siempre la buena; la web las baraja al mostrarlas.
   ===================================================================== */

PREGUNTAS.manual = [

  /* ---------- PARTE 1: gestión de la circulación ---------- */
  ["1.1","A efectos de la Ley de Seguridad Ferroviaria, FGV es una entidad ferroviaria que tiene la función de:",["Operadora ferroviaria y administradora de la infraestructura","Operadora ferroviaria, pero no administradora de la infraestructura","Administradora de la infraestructura, pero no operadora","Autoridad responsable de la seguridad ferroviaria"],"FGV tiene en la actualidad la doble función: opera los trenes y administra la infraestructura."],
  ["1.1","Según el Manual, ¿cuántas líneas tiene Metrovalencia?",["Diez","Nueve","Seis","Doce"],"Diez líneas y 146 estaciones. El TRAM d'Alacant tiene seis líneas."],
  ["1.1","Según el Manual, ¿cuántas estaciones tiene el TRAM d'Alacant?",["71","146","36","111"],"71 estaciones en 111,708 km y 13 municipios. Las 146 son de Metrovalencia."],
  ["1.1","¿Qué tipo de entidad es FGV según el Manual?",["Una empresa de derecho público","Una sociedad anónima cotizada","Un organismo autónomo estatal","Una concesionaria privada"],"FGV es una empresa de derecho público que explota y gestiona líneas dentro de la Comunitat Valenciana."],
  ["2.1.1","En la Explotación en Régimen Ferroviario (ERF), en los puntos de cruce prevalece:",["La circulación ferroviaria frente a cualquier otro tráfico","El tráfico viario frente a la circulación ferroviaria","El vehículo que llegue en primer lugar al punto de cruce","Lo que marque en cada momento el sistema semafórico"],"En ERF prevalece el tren y hay plataforma reservada de uso exclusivo."],
  ["2.1.1","¿Cuál de estos bloqueos se usa en ERF para la protección de trabajos en la vía?",["Bloqueo por Ocupación (BO)","Bloqueo Automático (BA)","Bloqueo por PRS","Marcha a la vista"],"El BO protege los trabajos en vía. El PRS se usa si falla la señalización luminosa del BA."],
  ["2.1.1","El bloqueo por PRS se utiliza en ERF:",["En caso de avería o incidencias en la señalización luminosa del BA","Siempre que haya trabajos programados en la vía o en la catenaria","Como sistema normal de circulación en las líneas tranviarias","Solo cuando los trenes circulan sin viajeros hacia los depósitos"],"PRS significa Procedimiento de Rebase de Señales en indicación de parada."],
  ["2.1.2","En FGV, ¿cómo se circula en Explotación en Régimen Tranviario (ERT)?",["Con marcha a la vista, aunque en algunos tramos también al amparo del BA","Siempre al amparo del Bloqueo Automático, sin excepción en ningún tramo de la red","Con Bloqueo por Ocupación entre cada dos paradas consecutivas","Con marcha normal, sin atender a los obstáculos de la vía"],"Cuando además hay Bloqueo Automático, el Reglamento lo denomina «ERT con BA»."],
  ["2.1.2","En ERT, ¿quién marca la preferencia en los puntos de cruce con el tráfico viario?",["El propio sistema regulador, en cada momento","Siempre el tranvía, por su mayor masa","Siempre los vehículos que circulan por la carretera","El Puesto de Mando, por telefonema"],"El tranvía comparte con el sistema viario la regulación del tráfico en los cruces."],
  ["2.1.2.1","La marcha a la vista ordena al personal de conducción:",["Avanzar con prudencia, de modo que pueda detener el tren ante cualquier obstáculo o señal de parada","Circular a la velocidad máxima de la línea mientras no vea ningún obstáculo ni ninguna señal de parada","Detenerse en todas las señales y esperar la autorización del Puesto de Mando","Circular siempre a 15 km/h, sea cual sea la visibilidad de la vía que tiene delante"],"La velocidad se regula según la parte de vía que va apareciendo por delante."],
  ["2.2","¿Cómo detecta un circuito de vía la presencia de un tren?",["Las ruedas y los ejes cortocircuitan el circuito eléctrico de la sección","Unas balizas leen la identificación que emiten las antenas del tren","Un sistema lógico cuenta los ejes que entran en la sección y los que salen de ella","Un hilo enterrado registra una variación de la inductancia"],"A ese cortocircuito se le llama «shuntar». Las otras opciones son ECB, contadores de ejes y espiras."],
  ["2.2","Los contadores electrónicos de ejes están especialmente indicados para:",["Secciones de vía de difícil aislamiento y con problemas de shuntaje","Cruces semafóricos de tranvía en calles con mucho tráfico de carretera","Pasos a nivel no enclavados y alejados de las estaciones","Tramos en vía única sin Bloqueo Automático ni señales"],"Su funcionamiento no depende de las condiciones de la vía."],
  ["2.2","¿Qué sistema de detección se basa en la variación de inductancia de un hilo enterrado?",["Las espiras","Los circuitos de vía","Las balizas ECB","Los pedales de aviso"],"Se usan sobre todo en enclavamientos tranviarios y en cruces semafóricos."],
  ["2.2","En el sistema ECB, ¿dónde están las antenas que emiten la identificación de la unidad?",["Embarcadas, en los extremos del tren","Enterradas, a lo largo de la calzada","Fijadas al carril, junto a cada señal","En la cabina de la central evaluadora"],"Las balizas de la vía captan los mensajes y los envían a la Central Evaluadora."],
  ["2.2","¿Qué detectan los pedales de aviso y rearme instalados en el carril?",["La pestaña de la rueda","El pantógrafo del tren","La masa metálica de la caja","La antena embarcada"],"Sirven, por ejemplo, para dar aviso de cierre a los pasos a nivel."],
  ["2.2","El contacto rueda-carril del ferrocarril tiene como inconveniente que:",["Se pierde distancia de frenado","Se gasta más energía al circular","Aumenta mucho el rozamiento","Obliga a usar ruedas elásticas"],"El bajo rozamiento ahorra energía, pero alarga la distancia de frenado."],
  ["2.3.2","El sistema o proceso que garantiza la seguridad de los trenes manteniendo entre ellos la distancia para que no se alcancen ni choquen es:",["El bloqueo","El enclavamiento","La habilitación","El itinerario"],"No lo confundas con el enclavamiento, que relaciona agujas, señales y pasos a nivel."],
  ["2.3.4","A efectos del Reglamento, los límites de una estación quedan definidos entre:",["Las señales de entrada de cada sentido de circulación","Los extremos de los andenes de cada una de las vías","Las señales de avanzada de cada sentido de circulación","Los piquetes de entrevías de cada uno de los desvíos"],"Si no hay señal de entrada, cuenta la señal anterior al estacionamiento situada en su vía."],
  ["2.3.4","A efectos del Reglamento, una estación debe estar dotada de:",["Un enclavamiento y un cuadro de mando que se pueda manejar en Local","Una taquilla con personal y máquinas de autoventa en el vestíbulo","Andenes a ambos lados de la vía y un paso inferior entre ellos","Un gabinete de circulación con Jefe/a de Circulación permanente"],"Por eso la mayoría de los sitios donde suben viajeros NO son estaciones a efectos del RC."],
  ["2.3.5","¿Qué es una estación abierta?",["La que está incluida en el CTC","La que tiene Jefe/a de Circulación en servicio","La que está abierta al público todo el día","La que está situada en superficie"],"La abierta que además tiene Jefe/a de Circulación en servicio es la «servida»."],
  ["2.3.6","Una estación servida es:",["La estación abierta que tiene Jefe/a de Circulación en servicio","La estación incluida en el Control de Tráfico Centralizado","La estación con personal de taquilla y de atención al cliente","La estación con andenes destinados a la subida de viajeros"],"Servida = abierta + Jefe/a de Circulación en servicio."],
  ["2.3.8","La instalación con andenes destinados a la subida y bajada de viajeros/as se define como:",["Apeadero o parada","Estación servida","Puesto de Circulación","Apartadero"],"La estación, a efectos del RC, exige además desvíos, señales y enclavamiento."],
  ["2.3.10","¿Cuál de estas dependencias es una bifurcación de líneas ferroviarias de València?",["Empalme","Foios","Carlet","Natzaret"],"El Manual cita Empalme, Jesús, Alameda, Roses-Aeroport-Riba-Roja y Torrent Avinguda-Torrent."],
  ["2.3.11","¿A qué líneas da servicio el depósito de los talleres Hermanos Machado?",["Líneas 3, 5, 7 y 9","Líneas 1 y 2","Líneas 4, 6 y 8","Línea 10"],"València Sud: 1 y 2. Naranjos: 4, 6 y 8. Natzaret y estación de Alicante: 10."],
  ["2.3.11","Los talleres Naranjos corresponden a las líneas:",["4, 6 y 8","1 y 2","3, 5, 7 y 9","Solo la 10"],"Son las líneas de tranvía de València, salvo la L10."],
  ["2.3.13","¿Cómo se llama el registro diario del desarrollo del servicio que confecciona el Puesto de Mando?",["Parte de Explotación","Libro de Itinerarios","Libro de Rebase de Señales","Cuadro de servicios"],"Lo confecciona el Puesto de Mando."],
  ["2.3.13","El Puesto de Mando de las líneas de Metrovalencia está en:",["València Sud, con uno de respaldo en Talleres Machado","Talleres Naranjos, con uno de respaldo en Natzaret","La Marina, con uno de respaldo en El Campello","Empalme, con uno de respaldo en Torrent Avinguda"],"El del TRAM d'Alacant está en la estación de La Marina."],
  ["2.3.14","¿Cuándo puede una estación tomar el Mando Local de su enclavamiento sin autorización del/de la GTC?",["Solo si lo tiene que hacer por alguna emergencia","Siempre que tenga Jefe/a de Circulación en servicio","Cuando circulen trenes especiales por la estación","Nunca, ni siquiera cuando haya una emergencia"],"Es uno de los principios básicos del CTC."],
  ["2.3.14","Según el Manual, en la actualidad en FGV están dotadas de CTC:",["Todas las líneas, ferroviarias y tranviarias","Solo las líneas ferroviarias de València","Solo las líneas con ATP Distancia Objetivo","Todas menos las del TRAM d'Alacant"],"Todas las líneas ferroviarias y tranviarias."],
  ["2.3.15","Un punto de cruce técnico es:",["El puesto de circulación que no está dotado de andenes","El cruce de trenes que se realiza en plena vía","El lugar donde se separan dos o más líneas","El cruce de la vía con una carretera al mismo nivel"],"«Punto de cruce técnico» es el sitio; «cruce técnico» es la acción de cruzarse en plena vía."],
  ["2.4.1","¿Quién ejerce el mando del personal que intervenga en cualquier proceso de circulación?",["El/la Gestor/a de Tráfico","El/la Maquinista","El/la Agente Caracterizado/a","El/la Encargado/a de Trabajos"],"El/la Jefe/a de Circulación ejerce el mando funcional solo en su dependencia."],
  ["2.4.4","¿Quién realiza por delegación del PM funciones como mover desvíos o cubrir pasos a nivel?",["El/la Agente Caracterizado/a","El/la Gestor/a de Tráfico","El/la Encargado/a de Trabajos","El/la Operador/a de Averías"],"Necesita también la debida habilitación."],
  ["2.6.10","¿Cuál es el tiempo máximo de conducción continuada?",["Cuatro horas","Cinco horas","Seis horas","Tres horas"],"Lo fija la disposición adicional tercera de la Ley 7/2018, que el Manual recoge."],
  ["2.6.10","El tiempo de conducción diaria no podrá exceder de:",["Ocho horas en período diurno y siete en nocturno","Siete horas en período diurno y ocho en nocturno","Nueve horas en período diurno y ocho en nocturno","Ocho horas, tanto en período diurno como nocturno"],"Con independencia de la hora en que se inicie."],
  ["2.6.10","Las jornadas de trabajo continuadas se limitarán a:",["Siete días en ciclos diurnos y cuatro en nocturnos","Seis días en ciclos diurnos y tres en nocturnos","Cinco días en ciclos diurnos y cinco en nocturnos","Siete días en ciclos diurnos y siete en nocturnos"],"Siete de día, cuatro de noche."],
  ["2.7.1","En una malla de trenes, ¿qué se representa en el eje de abscisas (eje x)?",["El tiempo","El espacio recorrido","La velocidad media","El número de tren"],"En el eje de ordenadas (y) van las estaciones, es decir, el espacio."],
  ["2.7.1","En la malla, los trenes con pendiente positiva son normalmente:",["Ascendentes o impares","Descendentes o pares","Ascendentes o pares","Descendentes o impares"],"Ascendente = impar. Descendente = par, con pendiente negativa."],
  ["2.7.2","El número de trenes que circulan en un sentido por un tramo en un periodo concreto, normalmente una hora, es:",["La frecuencia de circulación","El intervalo de paso entre trenes","La velocidad media","El ciclo de material"],"El intervalo es el tiempo que pasa entre un tren y el siguiente."],
  ["2.7.2","La velocidad media de marcha es el cociente entre:",["La distancia del trayecto y la duración del recorrido","La duración del recorrido y la distancia del trayecto","El número de trenes y las horas del servicio diario","La distancia entre dos trenes y su intervalo de paso"],"La distancia sale del Libro de Itinerarios y la duración, del propio gráfico."],
  ["2.8","El total de horas a trabajar por un agente en un año se establece en:",["El Convenio Colectivo","El cuadro de servicios","El Libro de Itinerarios","Una orden de servicio"],"Es la llamada jornada anual."],
  ["2.9.1","¿Cómo se identifican las Consignas de Seguridad Operacional, salvo las de trabajo?",["Con una «S» mayúscula en la esquina superior derecha","Con una «C» mayúscula en la esquina superior izquierda","Con una franja roja en el margen de cada una de las hojas","Con una «T» mayúscula en el centro del encabezado"],"Las consignas de trabajo tienen un formato distinto (consigna T)."],
  ["2.9.2","La creación, el anuncio y la supresión de trenes se comunican mediante:",["Órdenes de servicio","Consignas de seguridad","Avisos","Libros de Itinerarios"],"También dan a conocer novedades que no estén reguladas por consigna."],
  ["2.9.3","El documento utilizado para recordar, informar o aclarar normas, cuando no convenga hacerlo en otro de mayor rango, es:",["El aviso","La consigna","La orden de servicio","El telefonema"],"Lo publica la Jefatura o la Dirección que corresponda."],
  ["2.9.4","¿Quién publica los Libros de Itinerarios?",["El Área de Operaciones, con el visto bueno de la Gerencia","El Área de Seguridad en la Circulación, por su cuenta","El Puesto de Mando, con el visto bueno de cada estación","La Agència Valenciana de Seguretat Ferroviària"],"Dan a conocer el servicio de trenes, la numeración, las horas de paso y los nemónicos."],
  ["2.9.5","¿Qué día de cada mes se retiran las publicaciones pendientes de firmar del mes anterior?",["El día 20","El día 1","El día 15","El último día"],"Las retira el/la Jefe/a de Circulación del punto de toma de servicio."],

  /* ---------- PARTE 2: vía, enclavamientos, catenaria y estaciones ---------- */
  ["3.2.1","¿Cuál es el ancho de vía de FGV?",["1.000 mm","1.435 mm","1.668 mm","914 mm"],"Vía métrica: 1.000 mm."],
  ["3.2.1","En la vía en placa, el carril se apoya sobre:",["Una losa de hormigón armado","Un lecho elástico de balasto","Traviesas de madera","Una capa de asfalto"],"No lleva balasto y su mantenimiento es mucho menor."],
  ["3.2.2","El carril más utilizado en ERF en FGV es:",["UIC 54, de tipo Vignole","Ri 60, de tipo Phoenix","UIC 60, de tipo Vignole","Ri 54, de garganta"],"UIC 54 significa 54 kg por metro. El Ri 60, o Phoenix, es el de garganta de los tranvías."],
  ["3.2.2","¿Para qué sirve la garganta del carril Phoenix?",["Para alojar la pestaña de las ruedas","Para evacuar el agua de la lluvia","Para sujetar el carril a la traviesa","Para llevar el cable de retorno"],"Permite pavimentar a ambos lados y que circulen vehículos de carretera."],
  ["3.2.3","La principal misión de la traviesa es:",["Mantener constante el ancho de vía y la inclinación de los carriles","Evitar el encharcamiento y facilitar el drenaje de toda la plataforma","Guiar la pestaña de la rueda en el paso por los desvíos","Unir eléctricamente los dos carriles de una misma vía"],"También transmite los esfuerzos del tren al balasto."],
  ["3.2.3","En una traviesa bibloque, la pieza metálica que une los dos bloques se llama:",["Riostra","Mangueta","Espadín","Marmita"],"Las semitraviesas no tienen riostra."],
  ["3.2.4","¿Cuál de estas NO es una función del balasto?",["Conducir la corriente de tracción","Repartir las cargas del tren al terreno","Drenar el agua de la vía","Dar elasticidad a la vía"],"El balasto reparte cargas, da elasticidad, drena y ayuda a conservar la geometría."],
  ["3.2.5","La posición normal o «a la recta» de un desvío se simboliza con:",["+","−","0","×"],"La posición invertida o a desviada es «−»."],
  ["3.2.5.1","¿A qué velocidad permiten el paso a vía desviada los desvíos de tipo ferroviario de FGV?",["30 km/h","15 km/h","20 km/h","45 km/h"],"Los de tipo tranviario, a 15 km/h."],
  ["3.2.5.5","¿A qué velocidad permiten el paso a vía desviada los desvíos de tipo tranviario?",["15 km/h","30 km/h","10 km/h","25 km/h"],"La mitad que los ferroviarios (30 km/h)."],
  ["3.2.5.2","El efecto pedal sirve para:",["Evitar que se accione la aguja cuando está ocupado su circuito de vía","Asegurar mecánicamente la aguja en la posición en que se encuentra en ese momento","Mover la aguja a mano cuando falta la energía eléctrica","Comprobar que los espadines acoplan perfectamente"],"El cerrojo asegura la aguja y el comprobador vigila el acoplamiento."],
  ["3.2.5.2","Para mover a mano un desvío con motor averiado, lo primero es:",["Girar la palanca a la posición «desconectado»","Introducir la manivela y girarla hasta el final","Dar la orden de movimiento desde el cuadro","Rearmar los motores desde el enclavamiento"],"Así se corta la corriente del motor y queda libre el orificio de la manivela."],
  ["3.2.5.2","¿Dónde están los desvíos tipo Contec de Metrovalencia?",["En Benimàmet y Les Carolines, en la L2","En Natzaret y Alicante, en la L10","En València Sud y Jesús, en la L1","En Machado y Alameda, en la L3"],"Usan circuitos hidráulicos en lugar de motores eléctricos."],
  ["3.2.6","Dos desvíos sencillos sobre vías contiguas, en sentido opuesto y con las vías desviadas en prolongación, forman:",["Un escape o diagonal","Una bretelle","Una travesía de unión doble","Un bucle"],"Dos escapes superpuestos forman una bretelle."],
  ["3.2.7","La bretelle o doble diagonal está compuesta por:",["Dos escapes de diferentes manos superpuestos","Dos travesías paralelas y consecutivas en una vía","Un desvío sencillo y una travesía","Dos vías que se cruzan sin desvíos"],"En el centro se cruzan las dos vías desviadas."],
  ["3.2.8","El aparato que permite el cruce de dos vías cuyos ejes se cortan es:",["La travesía","El escape","El desvío sencillo","El contracarril"],"La travesía permite cruzar, no cambiar de vía."],
  ["3.2.9","El deslizamiento orientado es una funcionalidad que:",["Orienta y enclava los desvíos de forma automática, sin control del/de la GTC o JC","Permite mover una aguja aunque su circuito de vía esté ocupado por un tren","Establece de nuevo el mismo itinerario cada vez que pasa un tren por la estación de cruce","Obliga al tren a frenar cuando supera la velocidad máxima del tramo"],"Busca que un tren que rebase el punto de detención disponga de la ruta más segura."],
  ["3.2.10","Antes de anular el efecto pedal de una aguja hay que asegurarse de que:",["No exista ninguna circulación al paso por esa aguja","El circuito de vía de la aguja aparezca libre","La aguja esté bloqueada en posición normal","Haya un itinerario establecido y enclavado sobre la aguja"],"La aguja se moverá aunque el tren esté encima y podría descarrilar."],
  ["3.3.1","Las señales pasan automáticamente a su indicación más restrictiva cuando:",["El primer eje del tren alcanza el circuito de vía que sigue a la señal","El último eje del tren libera el circuito de vía de estacionamiento","El tren alcanza el circuito de vía anterior a la señal","El tren se detiene por completo en el andén de la estación"],"Ocurre al ser rebasadas. La señal de avanzada no da indicación de parada tras el paso del tren."],
  ["3.3.1.1","Una señal identificada como S1/I-LC es:",["De salida, sentido ascendente, vía I, estación de Luceros","De salida, sentido descendente, vía I, estación de Luceros","Intermedia, sentido ascendente, vía S, estación de Luceros","De entrada, sentido ascendente, vía I, estación de Luceros"],"S = salida, 1 = impar o ascendente, I = vía 1, LC = nemónico."],
  ["3.3.1.1","En la placa de una señal, el número 2 en la segunda posición indica:",["Sentido par o descendente","Sentido impar o ascendente","Que pertenece a la vía dos","Que es una señal intermedia"],"1 = ascendente o impar; 2 = descendente o par."],
  ["3.3.2","¿Cuál es la posición normal de trabajo del mando local de un paso a nivel?",["Automático","Subir","Bajar","Desconectado"],"El armario del paso tiene tres posiciones: Automático, subir y bajar."],
  ["3.3.2","¿Qué provoca en los pasos a nivel la caída del enclavamiento?",["Su bajada","Su subida","Ningún efecto","Su paso a manual"],"Es la condición más segura. Tras el rearme hay que dar la orden de subir."],
  ["3.4.1.2","El automatismo que repite el mismo itinerario al liberarse tras el paso de cada tren es:",["La sucesión automática","La secuencia automática","La vuelta automática","El cruce automático"],"La vuelta automática, en cambio, es propia de las terminales."],
  ["3.4.1.2","En el cruce automático en vía única, los itinerarios de salida se lanzan:",["Cuando los dos estacionamientos están ocupados","Cuando el primer tren da el aviso de proximidad","Cuando el/la GTC lo ordena por telefonema","Cuando uno de los trenes abre sus puertas"],"Los de entrada se lanzan con el aviso en el circuito de proximidad."],
  ["3.4.1.2","El mando de un enclavamiento en posición «C» se ejerce desde:",["El CTC","El cuadro de mando local","El armario del paso a nivel","La cabina del tren"],"C = Central; L = Local."],
  ["3.4.1.4","Dos entradas simultáneas al mismo circuito de estacionamiento desde sentidos opuestos son incompatibles:",["Por condición","Por aguja","Por gálibo","Por velocidad"],"Por aguja es cuando los dos movimientos piden posiciones distintas de la misma aguja."],
  ["3.4.1.5","En los cuadros de movimientos, ¿qué significa una «X»?",["Movimiento incompatible por aguja","Movimiento incompatible por condición","Movimiento compatible","Movimiento fuera de servicio"],"X = por aguja; O = por condición; C o en blanco = compatible."],
  ["3.5.1","¿Qué tensión tiene la catenaria de la red ferroviaria de València?",["1.500 V en corriente continua","750 V en corriente continua","3.000 V en corriente continua","2.200 V en corriente alterna"],"Los tranvías de València y el TRAM d'Alacant usan 750 V."],
  ["3.5.1","En el circuito de tracción, el polo negativo lo constituyen:",["Los carriles de rodadura","Los postes de catenaria","El cable de guarda","El hilo de contacto"],"El positivo es la catenaria."],
  ["3.5.1","¿Por qué el hilo de contacto está descentrado respecto al eje de la vía?",["Para que el pantógrafo no se desgaste siempre por el centro","Para compensar la dilatación del hilo de contacto por el calor","Para reducir las caídas de tensión en la línea","Para facilitar el paso por los túneles estrechos"],"Es la catenaria poligonal atirantada."],
  ["3.5.1","La distancia entre postes contiguos de catenaria se llama:",["Vano","Cantón","Gálibo","Delta"],"Los vanos habituales son de 60, 54, 40 o 30 metros."],
  ["3.5.1","La catenaria rígida se instala en:",["Tramos subterráneos o túneles de gálibo reducido","Tramos tranviarios en el centro de las ciudades","Los depósitos y talleres situados en superficie","Las líneas sin subestaciones cercanas"],"Es un carril rígido de aluminio donde va el hilo de contacto."],
  ["3.5.6","El cable que incrementa la sección conductora en líneas con mucha circulación o perfil sinuoso es:",["El feeder de refuerzo","El feeder de alimentación","El cable de guarda","El cable sustentador"],"El feeder de alimentación lleva la energía de la subestación a un punto de la línea."],
  ["3.5.7","Al pasar por un aislador de sección, el/la maquinista debe:",["Pasar sin traccionar y sin detenerse en él","Detenerse y pedir autorización al PM","Pasar traccionando a la máxima potencia","Bajar el pantógrafo y pasar a 15 km/h"],"Una señal específica lo ordena en la línea."],
  ["3.5.9","La catenaria de tranvía se caracteriza porque:",["No tiene cable sustentador","Tiene siempre dos hilos de contacto","Usa corriente alterna trifásica","No necesita postes ni ménsulas"],"La suspensión se hace mediante el sistema llamado delta."],
  ["4.1.1","¿En qué cuarto están los elementos del enclavamiento de una estación subterránea?",["CCD","CGBT","CT","EBA"],"En las estaciones de superficie es el cuarto de relés."],
  ["4.1.2","El cuarto donde están los cuadros eléctricos con las protecciones de los equipos de la estación es:",["El CGBT","El CCD","El CT","El PCL"],"Cuarto General de Baja Tensión."],
  ["4.1.3","En el CT se reduce la tensión de:",["2.200 V a 380 V en alterna trifásica","1.500 V a 750 V en continua","2.200 V a 1.500 V en continua","380 V a 110 V en continua"],"CT = Cuarto de Transformación."],
  ["5.2","En la línea de validación, un aspa de color rojo indica al viajero que:",["El paso no está habilitado para él","El billete no tiene saldo suficiente","El paso es solo para personas con PMR","Se ha pulsado la seta de emergencia"],"Puede estar configurado en sentido contrario o averiado. La flecha verde indica paso habilitado."],
  ["5.5","¿A quién se comunican las averías de las instalaciones de la estación?",["Al OAM","Al OAV","Al CdZ","Al ASC"],"OAM = Operador de Averías y Mantenimiento. Además se anota en el Libro de Averías."],
  ["6.1","El teléfono selectivo está operativo actualmente en:",["El TRAM d'Alacant","Toda Metrovalencia","Las líneas 1 y 2","La línea 10"],"Solo queda en el TRAM d'Alacant."],
  ["6.2","¿Cuántas cifras tiene el código del teléfono corporativo de extensiones?",["Seis","Cuatro","Cinco","Nueve"],"Con él se habla con cualquier dependencia de FGV."],
  ["6.7","¿Con qué antelación mínima deben exponerse al público los cambios de horarios y tarifas?",["48 horas","24 horas","72 horas","Una semana"],"El Manual dice «al menos 48 de antelación»."],
  ["6.11.2","Un banderín desplegado de color amarillo es señal de:",["Precaución a mano","Parada a mano","Marcha a mano","Fin de tren"],"Rojo desplegado es parada."],
  ["6.11.3","¿Con qué antelación mínima debe llamar la persona interesada para pedir la rampa portátil?",["120 minutos","60 minutos","90 minutos","24 horas"],"La llamada se hace al SIAC."],

  /* ---------- PARTE 3: material móvil y protección automática ---------- */
  ["7.1.1","¿Cuál de estos es un inconveniente de la tracción eléctrica?",["Mayor coste de implantación","Más gasto de energía","Más averías del material motor","Más costes de conservación"],"Hay que construir catenaria y subestaciones. Lo demás son justo sus ventajas."],
  ["7.1","En los motores eléctricos, el par motor es máximo:",["Al inicio del arranque","A la velocidad máxima","Durante el frenado","A régimen constante"],"Por eso son idóneos para la tracción ferroviaria."],
  ["7.2","¿Qué serie de unidades dispone de tracción dual, eléctrica y diésel?",["UT 5000","UT 4100","UT 4200","UT 4300"],"Fabricada por Stadler; la parte diésel es el «power-pack»."],
  ["7.3","¿Por qué las UT 3800 necesitan bucles de vía para invertir el sentido?",["Porque son monocabina","Porque no llevan bogies","Porque son diésel","Porque miden demasiado"],"Prestan servicio en la línea 4 y se las llama «Siemens»."],
  ["7.3","¿Qué unidades prestan servicio en las líneas de metro de València?",["UT 4300","UT 4200","UT 3800","UT 4100"],"Fabricadas por Vossloh, a 1.500 V."],
  ["7.3","Las UT 4300 de cinco coches solo pueden circular por las líneas:",["3, 5, 7 y 9","1 y 2","1, 2, 3 y 5","4, 6 y 8"],"Hay 22 unidades de 4 coches y 20 de 5 coches."],
  ["7.3","La composición de una UT 4300 de cinco coches es:",["M1-R1-M3-R2-M2","M1-R1-R2-M2","A-D-C-E-B","M1-M3-R1-M2-R2"],"M = motor, R = remolque. La de cuatro coches es M1-R1-R2-M2; A-D-C-E-B es la UT 4200."],
  ["7.4","La dresina es un vehículo destinado a:",["Transportar personal y material de conservación","Remolcar trenes de viajeros averiados","Prestar servicio de viajeros como refuerzo en hora punta","Medir la velocidad de los demás trenes"],"Es un vehículo ligero y automotor."],
  ["7.7.3","La unión mecánica entre la caja del coche y el bogie la establece:",["La traviesa bailadora","La caja de grasa","La placa de guarda","El bastidor de la caja"],"Transmite aceleración, frenado y peso."],
  ["7.7.6","¿Qué elemento permite el giro de los ejes y soporta el peso del bogie a través de la suspensión primaria?",["La caja de grasa","La traviesa bailadora","El reductor","El velo"],"Lubrica y refrigera las manguetas del eje."],
  ["7.7.7.1","La parte de la rueda destinada a impedir el descarrilamiento es:",["La pestaña","El velo","El cubo","La banda de rodadura"],"El velo une la llanta al cubo; el cubo une la rueda y el eje."],
  ["7.7.7","¿Para qué sirve la conicidad de la rueda?",["Para centrar el vehículo en recta y dar efecto diferencial en curva","Para reducir el consumo de energía y aumentar la adherencia al frenar","Para amortiguar los ruidos y las vibraciones de la marcha","Para alojar la pestaña en la garganta del carril tranviario"],"La inclinación típica es 1:20, igual que la de los carriles."],
  ["7.7.9","Los enganches semipermanentes:",["Acoplan los vehículos que forman la unidad y requieren un operario","Acoplan automáticamente los trenes y están en los extremos","Solo se utilizan para remolcar unidades averiadas en línea","Unen la caja del coche con el bogie y transmiten el esfuerzo de frenado"],"Los automáticos son los de los extremos del tren."],
  ["7.7.10","¿Qué elemento capta la corriente de la catenaria?",["El pantógrafo","El disyuntor","El ondulador","El compresor"],"Lo hace por contacto directo con el hilo."],
  ["7.7.11","El disyuntor principal tiene por objeto:",["Abrir el circuito de alta tensión para protegerlo","Transformar la corriente continua en alterna","Disipar en forma de calor la energía del frenado","Suministrar aire comprimido a la suspensión"],"Corta la corriente desde el pantógrafo al resto del tren."],
  ["7.7.14","La misión del ondulador es:",["Convertir corriente continua en alterna trifásica","Convertir corriente alterna trifásica en continua","Cargar las baterías a 24 o 110 voltios","Captar la corriente de la catenaria"],"Alimenta los motores asíncronos trifásicos."],
  ["7.7.12","Devolver a la catenaria la energía producida por los motores al frenar es:",["Freno de recuperación","Freno reostático","Freno neumático","Freno de urgencia"],"En el reostático esa energía se convierte en calor en las resistencias."],
  ["7.7.16","¿Qué proporciona el compresor principal?",["Aire comprimido","Corriente continua","Aceite a presión","Refrigeración"],"Para la suspensión neumática, los areneros, los silbatos, etc."],
  ["7.7.17","El convertidor estático suministra energía a los servicios auxiliares a:",["400 V de corriente alterna y 50 Hz","750 V de corriente continua","110 V de corriente continua","1.500 V de corriente alterna y 60 Hz"],"Toma la energía de la línea de alta tensión."],
  ["8.1","El modo de conducción semiautomática del ATP DO se denomina:",["ATO","FAP","ERTMS","APR"],"Automatic Train Operation."],
  ["8.1","¿Qué sistema de protección es de tipo continuo y recibe códigos de velocidad por los carriles?",["ATP DO","FAP ZSI 27","ATP ZSI 127","ATP CAS-E"],"Los otros tres son puntuales: reciben la información por balizas."],
  ["8.1","El sistema instalado en las líneas del TRAM d'Alacant es:",["ATP ZSI 127","FAP ZSI 27","ATP CAS-E","ATP DO"],"El CAS-E está en la L10 de València."],
  ["8.2","La filosofía «Fail Safe» significa que, ante un fallo de un equipo, el sistema:",["Aplica la condición más segura y detiene el tren","Avisa al maquinista y mantiene la marcha","Desconecta la protección hasta llegar al taller","Limita la velocidad del tren a 30 km/h"],"Detiene el tren automáticamente, incluso con freno de urgencia."],
];

/* ---------- SEMÁFORO: [documento, apartado, frase, ¿es verdad?, por qué] ----------
   Los tres puntos (...) "abren" la lista: push añade cada frase por separado. */
FRASES.push(...[
  ["manual","2.3.5","Una estación abierta es la que tiene Jefe/a de Circulación en servicio.",false,"Esa es la servida. La abierta es la incluida en el CTC."],
  ["manual","2.7.1","En la malla, el eje vertical representa las estaciones.",true,"Eje y = espacio; eje x = tiempo."],
  ["manual","3.2.1","El ancho de vía de FGV es de 1.000 mm.",true,"Es vía métrica."],
  ["manual","3.2.5.5","Un desvío tranviario permite el paso a desviada a 30 km/h.",false,"A 15 km/h. Los 30 km/h son del ferroviario."],
  ["manual","3.2.5","El símbolo «+» indica la posición normal o a la recta.",true,"Invertida o desviada es «−»."],
  ["manual","3.3.1.1","El número 1 en la placa de una señal indica sentido ascendente.",true,"1 = impar o ascendente."],
  ["manual","3.3.2","Si cae el enclavamiento, los pasos a nivel se suben.",false,"Se bajan, que es lo más seguro."],
  ["manual","3.5.1","La catenaria constituye el polo negativo del circuito.",false,"Es el positivo; el negativo son los carriles."],
  ["manual","3.5.1","El TRAM d'Alacant funciona a 750 V de corriente continua.",true,"Igual que el tranvía de València."],
  ["manual","7.3","Las UT 4200 son monocabina.",false,"Las monocabina son las UT 3800."],
  ["manual","7.7.7.1","La pestaña de la rueda evita el descarrilamiento.",true,"Es el aro saliente de la llanta."],
  ["manual","8.1","El FAP es un sistema de protección de tipo continuo.",false,"Es puntual, por balizas. El continuo es el ATP DO."],
  ["manual","2.3.14","El CTC permite manejar enclavamientos en mando central.",true,"Desde el Puesto de Mando."],
  ["manual","7.7.12","El freno reostático devuelve la energía a la catenaria.",false,"La convierte en calor. La devuelve el de recuperación."],
]);

/* ---------- PAREJAS: [documento, concepto, dato, apartado, por qué] ---------- */
PAREJAS.push(...[
  ["manual","CCD","Enclavamiento y SAI","4.1.1","Es el cuarto de corrientes débiles: guarda el enclavamiento y los SAI y baterías que lo mantienen con energía."],
  ["manual","CGBT","Cuadros eléctricos y protecciones","4.1.2","Es el cuarto general de baja tensión: sus protecciones cubren escaleras, ascensores, alumbrado y demás equipos."],
  ["manual","CT","Transformadores","4.1.3","Es el cuarto de transformación: sus transformadores bajan la tensión de 2.200 V a 380 V."],
  ["manual","UT 3800","Monocabina, línea 4","7.3","Al tener una sola cabina, necesita bucles de vía para cambiar de sentido."],
  ["manual","UT 4300","Líneas de metro a 1.500 V","7.3","Presta servicio en las líneas 1, 2, 3, 5, 7 y 9."],
  ["manual","UT 5000","Tracción dual","7.3","Combina tracción eléctrica a 750 V y tracción diésel con el «power-pack»."],
  ["manual","UT 4100","Tren-tram de Alicante","7.3","Presta servicio en las líneas 1 y 3 del TRAM d'Alacant, a 750 V."],
  ["manual","València Sud","Depósito de las líneas 1 y 2","2.3.11","El depósito de València Sud atiende las líneas 1 y 2."],
  ["manual","Machado","Depósito de las líneas 3, 5, 7 y 9","2.3.11","Los talleres Hermanos Machado atienden las líneas 3, 5, 7 y 9."],
  ["manual","Naranjos","Depósito de las líneas 4, 6 y 8","2.3.11","Los talleres Naranjos atienden tres líneas de tranvía: 4, 6 y 8."],
  ["manual","Pantógrafo","Capta la corriente","7.7.10","Es el elemento del tren que toma la corriente de la catenaria."],
  ["manual","Ondulador","De continua a alterna trifásica","7.7.14","Los motores de tracción necesitan alterna trifásica, y la catenaria da continua."],
  ["manual","Bretelle","Doble diagonal","3.2.7","Son dos escapes de diferentes manos superpuestos, que se cruzan en el centro."],
  ["manual","Travesía","Cruce de dos vías","3.2.8","Los ejes de las dos vías se cortan."],
  ["manual","Vano","Distancia entre postes","3.5.1","Es la distancia entre dos postes contiguos de la catenaria."],
  ["manual","Riostra","Une los dos bloques de la traviesa","3.2.3","Es la pieza metálica de las traviesas bibloque."],
]);

/* ---------- HUECOS: [documento, apartado, "texto ___", [correcta, falsa, falsa], por qué] ---------- */
HUECOS.push(...[
  ["manual","2.3.6","La estación servida es la estación abierta que tiene ___ en servicio.",["Jefe/a de Circulación","Gestor/a de Tráfico","personal de taquilla"],"Una estación abierta sin JC en servicio no es servida."],
  ["manual","2.6.10","El tiempo de conducción continuada no podrá exceder de ___ horas.",["cuatro","cinco","seis"],"Es el mismo límite que fija la D. A. 3.ª de la Ley 7/2018."],
  ["manual","2.6.10","La pausa mínima que interrumpe la conducción continuada es de ___ minutos.",["45","30","60"],"También la interrumpe una pausa superior al 18,75 % del tiempo conducido, o el fin de la jornada."],
  ["manual","3.2.2","El carril más utilizado en ERF es el UIC ___ de tipo Vignole.",["54","60","45"],"El 54 indica su peso: 54 kg por metro. En ERT se usa el de garganta, Ri 60."],
  ["manual","3.5.1","La catenaria del metro de València tiene ___ voltios.",["1.500","750","3.000"],"Son 1.500 V en la red ferroviaria y 750 V en la tranviaria."],
  ["manual","3.5.7","Por los aisladores se pasa sin ___ y sin detenerse.",["traccionar","frenar","avisar"],"El aislador separa eléctricamente dos tramos del hilo de contacto."],
  ["manual","6.11.3","Para pedir la rampa hay que llamar con ___ minutos de antelación.",["120","60","45"],"Son dos horas de antelación."],
  ["manual","7.7.18","La batería da corriente continua de 110 o de ___ voltios.",["24","12","48"],"Depende de la serie de la unidad: unas usan 110 V y otras 24 V."],
]);

/* ---------- CLASIFICA: tarjetas [texto, número de su caja (0 o 1), por qué] ---------- */
CLASIFICA.push(
  { ley:"manual", titulo:"¿Línea de metro o de tranvía? (València)", cajas:["Metro (1.500 V)","Tranvía (750 V)"],
    porque:"En València, las líneas 1, 2, 3, 5, 7 y 9 son de metro. Las 4, 6, 8 y 10 son de tranvía.",
    items:[
      ["Línea 1", 0, "La recorren unidades de metro 4300."],
      ["Línea 3", 0, "La recorren unidades de metro 4300."],
      ["Línea 9", 0, "La recorren unidades de metro 4300."],
      ["Línea 4", 1, "La recorren tranvías 3800 y 4200."],
      ["Línea 6", 1, "La recorren tranvías 4200."],
      ["Línea 10", 1, "La recorren tranvías 4200."],
    ] },
  { ley:"manual", titulo:"¿Equipo eléctrico o neumático?", cajas:["Eléctrico","Neumático"],
    porque:"El equipo neumático trabaja con aire comprimido; el eléctrico, con la corriente de la catenaria.",
    items:[
      ["Pantógrafo", 0, "Capta la corriente de la catenaria."],
      ["Disyuntor extra-rápido", 0, "Corta la alta tensión para proteger el circuito."],
      ["Convertidores", 0, "Transforman la corriente."],
      ["Compresor", 1, "Produce el aire comprimido."],
      ["Balonas de suspensión", 1, "Son cojines llenos de aire."],
      ["Depósitos y tuberías de aire", 1, "Guardan y reparten el aire comprimido."],
    ] }
);

/* ---------- ORDENA: pasos [texto, por qué], escritos ya en su orden correcto ---------- */
ORDENA.push(
  { ley:"manual", titulo:"Mover a mano un desvío con motor averiado",
    pasos:[
      ["Girar la palanca a «desconectado»", "Corta la corriente del motor y libera el orificio."],
      ["Introducir la manivela en el orificio", "El orificio solo queda libre después de desconectar."],
      ["Girarla para mover los espadines", "Los espadines son las agujas del desvío."],
      ["Oír el golpe del encerrojamiento", "Confirma que el motor ha quedado encerrojado."],
      ["Sacar la manivela", "El mecanismo no la suelta si el movimiento no se ha completado."],
    ] },
  { ley:"manual", titulo:"Llamar al Puesto de Mando por el teléfono selectivo",
    pasos:[
      ["Pulsar la tecla amarilla Puesto de Mando", "Primero se elige con quién se quiere hablar."],
      ["Pulsar una vez la tecla de llamada", "Una sola pulsación."],
      ["Descolgar y decir el nombre de la estación", "Así el PM sabe quién llama."],
      ["Esperar a que el/la GTC se dirija a nosotros", "Puede haber otras conversaciones en la línea."],
      ["Pulsar alarma/desconexión al acabar", "Cierra la comunicación."],
    ] }
);
