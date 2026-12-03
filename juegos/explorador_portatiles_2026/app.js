/* ==================================================================
 * AÑADIDOS 2026 — seguridad, niveles de tiempo y vídeo «Cómo se juega»
 * ================================================================== */
// (1) Seguridad: se bloquea el clic derecho (menú contextual) en toda la página.
document.addEventListener('contextmenu', e => { e.preventDefault(); }, { capture: true });

// (4) Niveles de tiempo por etiqueta: 20 s, 1 min o sin tiempo.
//     La cuenta atrás se reinicia cada vez que se coloca una etiqueta nueva.
const TXT = { titulo: 'Tiempo por elemento:', sin: 'Sin tiempo', agotado: '⏱ ¡Tiempo agotado!', video: '▶ Cómo se juega', hud: 'Tiempo restante para localizar el elemento' };
const TIEMPO = (() => {
  const KEY = 'nivel-tiempo:' + location.pathname;
  const NIVELES = [{ s: 20, t: '20 s' }, { s: 60, t: '1 min' }, { s: 0, t: null }];
  let nivel = 20;
  try { const v = localStorage.getItem(KEY); if (v !== null && [0, 20, 60].includes(+v)) nivel = +v; } catch (e) { /* sin almacenamiento */ }
  let quedan = 0, iv = 0, hud = null, alAgotar = null, pausado = false;
  function selector(clase, titulo) {
    const box = document.createElement('div');
    box.className = 'tl-picker' + (clase ? ' ' + clase : '');
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', 'Nivel de tiempo');
    box.innerHTML = `<span class="tl-tit">${titulo || TXT.titulo}</span>` +
      NIVELES.map(n => `<button type="button" data-s="${n.s}" class="${n.s === nivel ? 'on' : ''}" aria-pressed="${n.s === nivel}">${n.t || TXT.sin}</button>`).join('');
    box.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
      nivel = +b.dataset.s;
      try { localStorage.setItem(KEY, String(nivel)); } catch (e) { /* nada */ }
      box.querySelectorAll('button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
    }));
    return box;
  }
  function crearHud(clase) {
    const h = document.createElement('div');
    h.className = 'tl-hud' + (clase ? ' ' + clase : '');
    h.setAttribute('aria-live', 'polite');
    h.title = TXT.hud;
    return h;
  }
  function pintar() {
    if (!hud) return;
    hud.textContent = nivel ? '⏱ ' + Math.max(0, quedan) + ' s' : '⏱ ' + TXT.sin;
    hud.classList.toggle('tl-low', !!nivel && quedan <= 5);
  }
  function tick() {
    if (pausado) return;
    quedan--; pintar();
    if (quedan <= 0) { parar(); const cb = alAgotar; alAgotar = null; if (cb) cb(); }
  }
  function iniciar(h, cb) { parar(); hud = h; alAgotar = cb; quedan = nivel; pausado = false; pintar(); if (nivel) iv = setInterval(tick, 1000); }
  function reiniciar() { if (!nivel || !iv) return; quedan = nivel; pintar(); }
  function parar() { clearInterval(iv); iv = 0; }
  return {
    selector, crearHud, iniciar, reiniciar, parar,
    pausar(v) { pausado = v; },
    get nivel() { return nivel; }, get quedan() { return quedan; }, get activo() { return !!iv; }
  };
})();

// Aviso breve («¡Tiempo agotado!») dentro de un contenedor
function avisoTiempo(cont, texto) {
  const a = document.createElement('div');
  a.className = 'tl-toast';
  a.textContent = texto || TXT.agotado;
  cont.append(a);
  setTimeout(() => a.remove(), 1400);
}

// (5) Vídeo «Cómo se juega» (archivo como-se-juega.mp4 junto a index.html)
function botonVideo(clase) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'tl-video-btn' + (clase ? ' ' + clase : '');
  b.textContent = TXT.video;
  b.addEventListener('click', abrirVideo);
  return b;
}
function abrirVideo() {
  if (document.querySelector('.tl-modal')) return;
  TIEMPO.pausar(true);
  const m = document.createElement('div');
  m.className = 'tl-modal';
  m.setAttribute('role', 'dialog');
  m.setAttribute('aria-label', 'Vídeo: cómo se juega');
  m.innerHTML = `<div class="tl-box"><button type="button" class="tl-close" aria-label="Cerrar">✕</button>
    <video src="como-se-juega.mp4" controls autoplay playsinline controlslist="nodownload"></video></div>`;
  const cerrar = () => { m.remove(); document.removeEventListener('keydown', esc); TIEMPO.pausar(false); };
  const esc = e => { if (e.key === 'Escape') cerrar(); };
  m.addEventListener('click', e => { if (e.target === m) cerrar(); });
  m.querySelector('.tl-close').addEventListener('click', cerrar);
  document.addEventListener('keydown', esc);
  document.body.append(m);
}

/* ==================================================================
 * IDIOMAS 2026 — 25 lenguas: español, valenciano, inglés y el resto de lenguas oficiales de la UE
 * La interfaz y los contenidos se escriben en español en el código y
 * se traducen al vuelo con los diccionarios DIC.va y DIC.en.
 * El idioma elegido se comparte con el portal y el resto de juegos.
 * ================================================================== */
const IDIOMA = (() => {
  const KEY = 'idioma-juegos';
  const LISTA = [['es', 'ES', 'Español'], ['va', 'VA', 'Valencià'], ['en', 'EN', 'English'], ['bg', 'BG', 'Български'], ['cs', 'CS', 'Čeština'], ['da', 'DA', 'Dansk'], ['de', 'DE', 'Deutsch'], ['el', 'EL', 'Ελληνικά'], ['et', 'ET', 'Eesti'], ['fi', 'FI', 'Suomi'], ['fr', 'FR', 'Français'], ['ga', 'GA', 'Gaeilge'], ['hr', 'HR', 'Hrvatski'], ['hu', 'HU', 'Magyar'], ['it', 'IT', 'Italiano'], ['lt', 'LT', 'Lietuvių'], ['lv', 'LV', 'Latviešu'], ['mt', 'MT', 'Malti'], ['nl', 'NL', 'Nederlands'], ['pl', 'PL', 'Polski'], ['pt', 'PT', 'Português'], ['ro', 'RO', 'Română'], ['sk', 'SK', 'Slovenčina'], ['sl', 'SL', 'Slovenščina'], ['sv', 'SV', 'Svenska']];
  let lang = 'es';
  try {
    const q = new URLSearchParams(location.search).get('lang');
    const v = q || localStorage.getItem(KEY);
    if (v && LISTA.some(l => l[0] === v)) lang = v;
  } catch (e) { /* sin almacenamiento */ }
  // ---- diccionarios (t: textos exactos · r: patrones con $1 = literal, {1} = traducido)
  const DIC = {
    va: {"t":{"Tiempo por etiqueta:":"Temps per etiqueta:","Tiempo por elemento:":"Temps per element:","Tiempo por componente:":"Temps per component:","Tiempo:":"Temps:","Sin tiempo":"Sense temps","⏱ Sin tiempo":"⏱ Sense temps","⏱ ¡Tiempo agotado!":"⏱ S'ha acabat el temps!","▶ Cómo se juega":"▶ Com es juga","Tiempo restante para colocar la siguiente etiqueta":"Temps restant per a col·locar la següent etiqueta","Tiempo restante para localizar el elemento":"Temps restant per a localitzar l'element","Tiempo restante para localizar el componente":"Temps restant per a localitzar el component","Nivel de tiempo":"Nivell de temps","Vídeo: cómo se juega":"Vídeo: com es juga","Cerrar":"Tanca","Pantalla completa":"Pantalla completa","Siguiente":"Següent","Reiniciar":"Reinicia","Participante":"Participant","Participante:":"Participant:","Cargando por Favor Espere...":"Carregant, espereu...","Sitio Web diseñado por Henry Gutierrez":"Lloc web dissenyat per Henry Gutierrez","Explorador de Portátiles 2026 - Edición PcComponentes":"Explorador de portàtils 2026 - Edició PcComponentes","Explorador de Portátiles 2026":"Explorador de portàtils 2026","Top Valorados PcComponentes · Entrenador de Conectores y Arquitectura":"Els més ben valorats a PcComponentes · Entrenador de connectors i arquitectura","Equipo:":"Equip:","Modo Estudio":"Mode estudi","Modo Desafío":"Mode desafiament","Desafío Mixto":"Desafiament mixt","Lateral Izquierdo":"Lateral esquerre","Lateral Derecho / Trasero":"Lateral dret / posterior","Interior (Placa / Chasis)":"Interior (placa / xassís)","Puntos:":"Punts:","Racha:":"Ratxa:","Vidas:":"Vides:","LOCALIZA EL ELEMENTO:":"LOCALITZA L'ELEMENT:","FICHA DE INSPECCIÓN":"FITXA D'INSPECCIÓ","Selecciona un conector o componente":"Selecciona un connector o component","Haz clic en cualquier punto numerado del esquema o en la lista inferior para inspeccionar su estándar y función técnica.":"Fes clic en qualsevol punt numerat de l'esquema o en la llista inferior per a inspeccionar-ne l'estàndard i la funció tècnica.","Elementos en esta vista (":"Elements en esta vista (","RESULTADO DE CERTIFICACIÓN":"RESULTAT DE LA CERTIFICACIÓ","Técnico Hardware Junior":"Tècnic de maquinari júnior","Aciertos:":"Encerts:","Fallos:":"Errades:","Precisión:":"Precisió:","Repetir Evaluación":"Repeteix l'avaluació","Activar/Desactivar sonido":"Activa/desactiva el so","¿Cómo se denomina el elemento resaltado en naranja?":"Com s'anomena l'element ressaltat en taronja?","Aprendiz de Taller":"Aprenent de taller","Repasa las vistas laterales e internas en Modo Estudio para memorizar cada interfaz.":"Repassa les vistes laterals i internes en el mode estudi per a memoritzar cada interfície.","Ingeniero Certificado PcComponentes 2026":"Enginyer certificat PcComponentes 2026","Dominio sobresaliente de conectividad externa, estándares de transferencia y arquitectura interna.":"Domini excel·lent de la connectivitat externa, els estàndards de transferència i l'arquitectura interna.","Técnico Especialista en Portátiles":"Tècnic especialista en portàtils","Buen conocimiento general de I/O y componentes internos, con margen para perfeccionar detalles.":"Bon coneixement general d'E/S i components interns, amb marge per a perfeccionar detalls.","Categoría":"Categoria","Estándar / Especificación":"Estàndard / especificació","Función Técnica":"Funció tècnica","💡 Consejo Técnico:":"💡 Consell tècnic:","ARQUITECTURA INTERNA · TAPA INFERIOR RETIRADA":"ARQUITECTURA INTERNA · TAPA INFERIOR RETIRADA","VISTA TÉCNICA: LEFT · ESCALA 1:1":"VISTA TÈCNICA: ESQUERRA · ESCALA 1:1","VISTA TÉCNICA: RIGHT · ESCALA 1:1":"VISTA TÈCNICA: DRETA · ESCALA 1:1","Almacenamiento":"Emmagatzematge","Audio":"Àudio","Carga / Datos":"Càrrega / dades","Conectividad Trasera":"Connectivitat posterior","Conectividad":"Connectivitat","Datos / Vídeo":"Dades / vídeo","Datos":"Dades","Docking":"Acoblament","Empresa / Oficina":"Empresa / oficina","Energía":"Energia","Gaming / Creadores":"Gaming / creadors","Gaming Extremo":"Gaming extrem","Gaming Ligero":"Gaming lleuger","Memoria RAM":"Memòria RAM","Multifunción":"Multifunció","Multimedia":"Multimèdia","Periféricos":"Perifèrics","Privacidad":"Privadesa","Red Corporativa":"Xarxa corporativa","Red":"Xarxa","Refrigeración":"Refrigeració","Seguridad Física":"Seguretat física","Seguridad":"Seguretat","Ultrabook / Estudiantes":"Ultrabook / estudiants","Vídeo / Datos":"Vídeo / dades","Vídeo":"Vídeo"},"r":[["Número (\\d+)","Número $1"],["¡Felicidades (.*?) ?!","Enhorabona, $1!"],["(.+) — Haz clic sobre su ubicación exacta en el esquema\\.","$1 — Fes clic sobre la seua ubicació exacta en l'esquema."],["Pista técnica: (.+)","Pista tècnica: {1}"],["¡Correcto! \\+(\\d+) pts","Correcte! +$1 pts"],["Incorrecto · Era: (.+)","Incorrecte · Era: {1}"]]},
    en: {"t":{"Tiempo por etiqueta:":"Time per label:","Tiempo por elemento:":"Time per item:","Tiempo por componente:":"Time per component:","Tiempo:":"Time:","Sin tiempo":"No limit","⏱ Sin tiempo":"⏱ No limit","⏱ ¡Tiempo agotado!":"⏱ Time's up!","▶ Cómo se juega":"▶ How to play","Tiempo restante para colocar la siguiente etiqueta":"Time left to place the next label","Tiempo restante para localizar el elemento":"Time left to find the item","Tiempo restante para localizar el componente":"Time left to find the component","Nivel de tiempo":"Time level","Vídeo: cómo se juega":"Video: how to play","Cerrar":"Close","Pantalla completa":"Full screen","Siguiente":"Next","Reiniciar":"Restart","Participante":"Participant","Participante:":"Participant:","Cargando por Favor Espere...":"Loading, please wait...","Sitio Web diseñado por Henry Gutierrez":"Website designed by Henry Gutierrez","Explorador de Portátiles 2026 - Edición PcComponentes":"Laptop Explorer 2026 - PcComponentes Edition","Explorador de Portátiles 2026":"Laptop Explorer 2026","Top Valorados PcComponentes · Entrenador de Conectores y Arquitectura":"Top rated at PcComponentes · Connector and architecture trainer","Equipo:":"Laptop:","Modo Estudio":"Study mode","Modo Desafío":"Challenge mode","Desafío Mixto":"Mixed challenge","Lateral Izquierdo":"Left side","Lateral Derecho / Trasero":"Right side / rear","Interior (Placa / Chasis)":"Inside (board / chassis)","Puntos:":"Points:","Racha:":"Streak:","Vidas:":"Lives:","LOCALIZA EL ELEMENTO:":"FIND THE ITEM:","FICHA DE INSPECCIÓN":"INSPECTION SHEET","Selecciona un conector o componente":"Select a connector or component","Haz clic en cualquier punto numerado del esquema o en la lista inferior para inspeccionar su estándar y función técnica.":"Click any numbered point on the diagram or in the list below to inspect its standard and technical function.","Elementos en esta vista (":"Items in this view (","RESULTADO DE CERTIFICACIÓN":"CERTIFICATION RESULT","Técnico Hardware Junior":"Junior hardware technician","Aciertos:":"Correct:","Fallos:":"Mistakes:","Precisión:":"Accuracy:","Repetir Evaluación":"Retake assessment","Activar/Desactivar sonido":"Sound on/off","¿Cómo se denomina el elemento resaltado en naranja?":"What is the item highlighted in orange called?","Aprendiz de Taller":"Workshop apprentice","Repasa las vistas laterales e internas en Modo Estudio para memorizar cada interfaz.":"Review the side and internal views in Study mode to memorise each interface.","Ingeniero Certificado PcComponentes 2026":"PcComponentes 2026 certified engineer","Dominio sobresaliente de conectividad externa, estándares de transferencia y arquitectura interna.":"Outstanding command of external connectivity, transfer standards and internal architecture.","Técnico Especialista en Portátiles":"Laptop specialist technician","Buen conocimiento general de I/O y componentes internos, con margen para perfeccionar detalles.":"Good general knowledge of I/O and internal components, with room to polish the details.","Categoría":"Category","Estándar / Especificación":"Standard / specification","Función Técnica":"Technical function","💡 Consejo Técnico:":"💡 Technical tip:","ARQUITECTURA INTERNA · TAPA INFERIOR RETIRADA":"INTERNAL LAYOUT · BOTTOM COVER REMOVED","VISTA TÉCNICA: LEFT · ESCALA 1:1":"TECHNICAL VIEW: LEFT · SCALE 1:1","VISTA TÉCNICA: RIGHT · ESCALA 1:1":"TECHNICAL VIEW: RIGHT · SCALE 1:1","Almacenamiento":"Storage","Audio":"Audio","Carga / Datos":"Charging / data","Conectividad Trasera":"Rear connectivity","Conectividad":"Connectivity","Datos / Vídeo":"Data / video","Datos":"Data","Docking":"Docking","Empresa / Oficina":"Business / office","Energía":"Power","Gaming / Creadores":"Gaming / creators","Gaming Extremo":"Extreme gaming","Gaming Ligero":"Light gaming","Memoria RAM":"RAM","Multifunción":"Multi-function","Multimedia":"Multimedia","Periféricos":"Peripherals","Privacidad":"Privacy","Red Corporativa":"Corporate network","Red":"Network","Refrigeración":"Cooling","Seguridad Física":"Physical security","Seguridad":"Security","Ultrabook / Estudiantes":"Ultrabook / students","Vídeo / Datos":"Video / data","Vídeo":"Video"},"r":[["Número (\\d+)","Number $1"],["¡Felicidades (.*?) ?!","Congratulations, $1!"],["(.+) — Haz clic sobre su ubicación exacta en el esquema\\.","$1 — Click its exact location on the diagram."],["Pista técnica: (.+)","Technical hint: {1}"],["¡Correcto! \\+(\\d+) pts","Correct! +$1 pts"],["Incorrecto · Era: (.+)","Wrong · It was: {1}"]]},
    bg: {"t":{"Tiempo por etiqueta:":"Време за етикет:","Tiempo por elemento:":"Време за елемент:","Tiempo por componente:":"Време за компонент:","Tiempo:":"Време:","Sin tiempo":"Без ограничение","⏱ Sin tiempo":"⏱ Без ограничение","⏱ ¡Tiempo agotado!":"⏱ Времето изтече!","▶ Cómo se juega":"▶ Как се играе","Tiempo restante para colocar la siguiente etiqueta":"Оставащо време за поставяне на следващия етикет","Tiempo restante para localizar el elemento":"Оставащо време за намиране на елемента","Tiempo restante para localizar el componente":"Оставащо време за намиране на компонента","Nivel de tiempo":"Ниво на времето","Vídeo: cómo se juega":"Видео: как се играе","Cerrar":"Затвори","Pantalla completa":"Цял екран","Siguiente":"Напред","Reiniciar":"Започни отначало","Participante":"Участник","Participante:":"Участник:","Cargando por Favor Espere...":"Зарежда се, моля изчакайте...","Sitio Web diseñado por Henry Gutierrez":"Уебсайт, създаден от Henry Gutierrez","Explorador de Portátiles 2026 - Edición PcComponentes":"Изследовател на лаптопи 2026 - Издание PcComponentes","Explorador de Portátiles 2026":"Изследовател на лаптопи 2026","Top Valorados PcComponentes · Entrenador de Conectores y Arquitectura":"Най-високо оценените в PcComponentes · Тренажор за конектори и архитектура","Equipo:":"Лаптоп:","Modo Estudio":"Режим учене","Modo Desafío":"Режим предизвикателство","Desafío Mixto":"Смесено предизвикателство","Lateral Izquierdo":"Лява страна","Lateral Derecho / Trasero":"Дясна страна / гръб","Interior (Placa / Chasis)":"Вътрешност (платка / корпус)","Puntos:":"Точки:","Racha:":"Серия:","Vidas:":"Животи:","LOCALIZA EL ELEMENTO:":"НАМЕРИ ЕЛЕМЕНТА:","FICHA DE INSPECCIÓN":"КАРТА ЗА ПРОВЕРКА","Selecciona un conector o componente":"Избери конектор или компонент","Haz clic en cualquier punto numerado del esquema o en la lista inferior para inspeccionar su estándar y función técnica.":"Щракни върху номерирана точка от схемата или от списъка по-долу, за да видиш стандарта и техническата функция.","Elementos en esta vista (":"Елементи в този изглед (","RESULTADO DE CERTIFICACIÓN":"РЕЗУЛТАТ ОТ СЕРТИФИЦИРАНЕТО","Técnico Hardware Junior":"Младши техник по хардуер","Aciertos:":"Верни:","Fallos:":"Грешки:","Precisión:":"Точност:","Repetir Evaluación":"Повтори оценяването","Activar/Desactivar sonido":"Звук вкл./изкл.","¿Cómo se denomina el elemento resaltado en naranja?":"Как се казва елементът, оцветен в оранжево?","Aprendiz de Taller":"Чирак в работилница","Repasa las vistas laterales e internas en Modo Estudio para memorizar cada interfaz.":"Прегледай страничните и вътрешните изгледи в режим учене, за да запомниш всеки интерфейс.","Ingeniero Certificado PcComponentes 2026":"Сертифициран инженер PcComponentes 2026","Dominio sobresaliente de conectividad externa, estándares de transferencia y arquitectura interna.":"Отлично владеене на външната свързаност, стандартите за пренос и вътрешната архитектура.","Técnico Especialista en Portátiles":"Техник, специалист по лаптопи","Buen conocimiento general de I/O y componentes internos, con margen para perfeccionar detalles.":"Добри общи знания за входа/изхода и вътрешните компоненти, с място за усъвършенстване на детайлите.","Categoría":"Категория","Estándar / Especificación":"Стандарт / спецификация","Función Técnica":"Техническа функция","💡 Consejo Técnico:":"💡 Технически съвет:","ARQUITECTURA INTERNA · TAPA INFERIOR RETIRADA":"ВЪТРЕШНА АРХИТЕКТУРА · ДОЛНИЯТ КАПАК Е СВАЛЕН","VISTA TÉCNICA: LEFT · ESCALA 1:1":"ТЕХНИЧЕСКИ ИЗГЛЕД: ЛЯВО · МАЩАБ 1:1","VISTA TÉCNICA: RIGHT · ESCALA 1:1":"ТЕХНИЧЕСКИ ИЗГЛЕД: ДЯСНО · МАЩАБ 1:1","Almacenamiento":"Съхранение","Audio":"Аудио","Carga / Datos":"Зареждане / данни","Conectividad Trasera":"Задна свързаност","Conectividad":"Свързаност","Datos / Vídeo":"Данни / видео","Datos":"Данни","Docking":"Докинг","Empresa / Oficina":"Бизнес / офис","Energía":"Захранване","Gaming / Creadores":"Игри / създатели","Gaming Extremo":"Екстремни игри","Gaming Ligero":"Леки игри","Memoria RAM":"RAM памет","Multifunción":"Многофункционален","Multimedia":"Мултимедия","Periféricos":"Периферия","Privacidad":"Поверителност","Red Corporativa":"Корпоративна мрежа","Red":"Мрежа","Refrigeración":"Охлаждане","Seguridad Física":"Физическа защита","Seguridad":"Сигурност","Ultrabook / Estudiantes":"Ултрабук / студенти","Vídeo / Datos":"Видео / данни","Vídeo":"Видео"},"r":[["Número (\\d+)","Номер $1"],["¡Felicidades (.*?) ?!","Поздравления, $1!"],["(.+) — Haz clic sobre su ubicación exacta en el esquema\\.","$1 — Щракни върху точното място в схемата."],["Pista técnica: (.+)","Техническа подсказка: {1}"],["¡Correcto! \\+(\\d+) pts","Вярно! +$1 т."],["Incorrecto · Era: (.+)","Грешка · Беше: {1}"]]},
    cs: {"t":{"Tiempo por etiqueta:":"Čas na štítek:","Tiempo por elemento:":"Čas na prvek:","Tiempo por componente:":"Čas na součástku:","Tiempo:":"Čas:","Sin tiempo":"Bez limitu","⏱ Sin tiempo":"⏱ Bez limitu","⏱ ¡Tiempo agotado!":"⏱ Čas vypršel!","▶ Cómo se juega":"▶ Jak hrát","Tiempo restante para colocar la siguiente etiqueta":"Zbývající čas na umístění dalšího štítku","Tiempo restante para localizar el elemento":"Zbývající čas na nalezení prvku","Tiempo restante para localizar el componente":"Zbývající čas na nalezení součástky","Nivel de tiempo":"Úroveň času","Vídeo: cómo se juega":"Video: jak hrát","Cerrar":"Zavřít","Pantalla completa":"Celá obrazovka","Siguiente":"Další","Reiniciar":"Začít znovu","Participante":"Účastník","Participante:":"Účastník:","Cargando por Favor Espere...":"Načítání, čekejte...","Sitio Web diseñado por Henry Gutierrez":"Web navrhl Henry Gutierrez","Explorador de Portátiles 2026 - Edición PcComponentes":"Průzkumník notebooků 2026 - Edice PcComponentes","Explorador de Portátiles 2026":"Průzkumník notebooků 2026","Top Valorados PcComponentes · Entrenador de Conectores y Arquitectura":"Nejlépe hodnocené v PcComponentes · Trenažér konektorů a architektury","Equipo:":"Notebook:","Modo Estudio":"Režim studia","Modo Desafío":"Režim výzvy","Desafío Mixto":"Smíšená výzva","Lateral Izquierdo":"Levý bok","Lateral Derecho / Trasero":"Pravý bok / zadní strana","Interior (Placa / Chasis)":"Vnitřek (deska / šasi)","Puntos:":"Body:","Racha:":"Série:","Vidas:":"Životy:","LOCALIZA EL ELEMENTO:":"NAJDI PRVEK:","FICHA DE INSPECCIÓN":"INSPEKČNÍ KARTA","Selecciona un conector o componente":"Vyber konektor nebo součástku","Haz clic en cualquier punto numerado del esquema o en la lista inferior para inspeccionar su estándar y función técnica.":"Klikni na očíslovaný bod ve schématu nebo v seznamu níže a uvidíš normu a technickou funkci.","Elementos en esta vista (":"Prvky v tomto pohledu (","RESULTADO DE CERTIFICACIÓN":"VÝSLEDEK CERTIFIKACE","Técnico Hardware Junior":"Junior technik hardwaru","Aciertos:":"Správně:","Fallos:":"Chyby:","Precisión:":"Přesnost:","Repetir Evaluación":"Opakovat hodnocení","Activar/Desactivar sonido":"Zvuk zap./vyp.","¿Cómo se denomina el elemento resaltado en naranja?":"Jak se jmenuje prvek zvýrazněný oranžově?","Aprendiz de Taller":"Učeň dílny","Repasa las vistas laterales e internas en Modo Estudio para memorizar cada interfaz.":"Projdi boční a vnitřní pohledy v režimu studia a zapamatuj si každé rozhraní.","Ingeniero Certificado PcComponentes 2026":"Certifikovaný inženýr PcComponentes 2026","Dominio sobresaliente de conectividad externa, estándares de transferencia y arquitectura interna.":"Výborné zvládnutí vnější konektivity, přenosových norem a vnitřní architektury.","Técnico Especialista en Portátiles":"Technik specialista na notebooky","Buen conocimiento general de I/O y componentes internos, con margen para perfeccionar detalles.":"Dobré celkové znalosti V/V a vnitřních součástek, s prostorem pro doladění detailů.","Categoría":"Kategorie","Estándar / Especificación":"Norma / specifikace","Función Técnica":"Technická funkce","💡 Consejo Técnico:":"💡 Technický tip:","ARQUITECTURA INTERNA · TAPA INFERIOR RETIRADA":"VNITŘNÍ ARCHITEKTURA · SPODNÍ KRYT SEJMUT","VISTA TÉCNICA: LEFT · ESCALA 1:1":"TECHNICKÝ POHLED: LEVÝ · MĚŘÍTKO 1:1","VISTA TÉCNICA: RIGHT · ESCALA 1:1":"TECHNICKÝ POHLED: PRAVÝ · MĚŘÍTKO 1:1","Almacenamiento":"Úložiště","Audio":"Zvuk","Carga / Datos":"Nabíjení / data","Conectividad Trasera":"Zadní konektivita","Conectividad":"Konektivita","Docking":"Dokování","Empresa / Oficina":"Firma / kancelář","Energía":"Napájení","Gaming / Creadores":"Hraní / tvůrci","Gaming Extremo":"Extrémní hraní","Gaming Ligero":"Lehké hraní","Memoria RAM":"Paměť RAM","Multifunción":"Multifunkční","Multimedia":"Multimédia","Periféricos":"Periferie","Privacidad":"Soukromí","Red Corporativa":"Firemní síť","Red":"Síť","Refrigeración":"Chlazení","Seguridad Física":"Fyzické zabezpečení","Seguridad":"Zabezpečení","Ultrabook / Estudiantes":"Ultrabook / studenti"},"r":[["Número (\\d+)","Číslo $1"],["¡Felicidades (.*?) ?!","Gratulujeme, $1!"],["(.+) — Haz clic sobre su ubicación exacta en el esquema\\.","$1 — Klikni na přesné místo ve schématu."],["Pista técnica: (.+)","Technická nápověda: {1}"],["¡Correcto! \\+(\\d+) pts","Správně! +$1 b"],["Incorrecto · Era: (.+)","Chyba · Bylo to: {1}"]]},
    da: {"t":{"Tiempo por etiqueta:":"Tid pr. etiket:","Tiempo por elemento:":"Tid pr. element:","Tiempo por componente:":"Tid pr. komponent:","Tiempo:":"Tid:","Sin tiempo":"Ingen grænse","⏱ Sin tiempo":"⏱ Ingen grænse","⏱ ¡Tiempo agotado!":"⏱ Tiden er gået!","▶ Cómo se juega":"▶ Sådan spiller du","Tiempo restante para colocar la siguiente etiqueta":"Tid tilbage til at placere næste etiket","Tiempo restante para localizar el elemento":"Tid tilbage til at finde elementet","Tiempo restante para localizar el componente":"Tid tilbage til at finde komponenten","Nivel de tiempo":"Tidsniveau","Vídeo: cómo se juega":"Video: sådan spiller du","Cerrar":"Luk","Pantalla completa":"Fuld skærm","Siguiente":"Næste","Reiniciar":"Start forfra","Participante":"Deltager","Participante:":"Deltager:","Cargando por Favor Espere...":"Indlæser, vent venligst...","Sitio Web diseñado por Henry Gutierrez":"Hjemmeside designet af Henry Gutierrez","Explorador de Portátiles 2026 - Edición PcComponentes":"Udforsker til bærbare 2026 - PcComponentes-udgave","Explorador de Portátiles 2026":"Udforsker til bærbare 2026","Top Valorados PcComponentes · Entrenador de Conectores y Arquitectura":"Bedst bedømt hos PcComponentes · Træner for stik og arkitektur","Equipo:":"Bærbar:","Modo Estudio":"Studietilstand","Modo Desafío":"Udfordringstilstand","Desafío Mixto":"Blandet udfordring","Lateral Izquierdo":"Venstre side","Lateral Derecho / Trasero":"Højre side / bagside","Interior (Placa / Chasis)":"Indvendigt (kort / kabinet)","Puntos:":"Point:","Racha:":"Stime:","Vidas:":"Liv:","LOCALIZA EL ELEMENTO:":"FIND ELEMENTET:","FICHA DE INSPECCIÓN":"INSPEKTIONSKORT","Selecciona un conector o componente":"Vælg et stik eller en komponent","Haz clic en cualquier punto numerado del esquema o en la lista inferior para inspeccionar su estándar y función técnica.":"Klik på et nummereret punkt i diagrammet eller i listen nedenfor for at se standard og teknisk funktion.","Elementos en esta vista (":"Elementer i denne visning (","RESULTADO DE CERTIFICACIÓN":"CERTIFICERINGSRESULTAT","Técnico Hardware Junior":"Junior hardwaretekniker","Aciertos:":"Rigtige:","Fallos:":"Fejl:","Precisión:":"Præcision:","Repetir Evaluación":"Tag vurderingen igen","Activar/Desactivar sonido":"Lyd til/fra","¿Cómo se denomina el elemento resaltado en naranja?":"Hvad hedder det element, der er markeret med orange?","Aprendiz de Taller":"Værkstedslærling","Repasa las vistas laterales e internas en Modo Estudio para memorizar cada interfaz.":"Gennemgå side- og indvendige visninger i studietilstand for at huske hver grænseflade.","Ingeniero Certificado PcComponentes 2026":"Certificeret ingeniør PcComponentes 2026","Dominio sobresaliente de conectividad externa, estándares de transferencia y arquitectura interna.":"Fremragende beherskelse af ekstern forbindelse, overførselsstandarder og intern arkitektur.","Técnico Especialista en Portátiles":"Tekniker med speciale i bærbare","Buen conocimiento general de I/O y componentes internos, con margen para perfeccionar detalles.":"God generel viden om I/O og interne komponenter, med plads til at finpudse detaljerne.","Categoría":"Kategori","Estándar / Especificación":"Standard / specifikation","Función Técnica":"Teknisk funktion","💡 Consejo Técnico:":"💡 Teknisk tip:","ARQUITECTURA INTERNA · TAPA INFERIOR RETIRADA":"INTERN ARKITEKTUR · BUNDDÆKSEL FJERNET","VISTA TÉCNICA: LEFT · ESCALA 1:1":"TEKNISK VISNING: VENSTRE · SKALA 1:1","VISTA TÉCNICA: RIGHT · ESCALA 1:1":"TEKNISK VISNING: HØJRE · SKALA 1:1","Almacenamiento":"Lagring","Audio":"Lyd","Carga / Datos":"Opladning / data","Conectividad Trasera":"Forbindelse bagtil","Conectividad":"Forbindelse","Empresa / Oficina":"Erhverv / kontor","Energía":"Strøm","Gaming / Creadores":"Gaming / skabere","Gaming Extremo":"Ekstrem gaming","Gaming Ligero":"Let gaming","Memoria RAM":"RAM-hukommelse","Multifunción":"Multifunktion","Periféricos":"Ydre enheder","Privacidad":"Privatliv","Red Corporativa":"Virksomhedsnetværk","Red":"Netværk","Refrigeración":"Køling","Seguridad Física":"Fysisk sikkerhed","Seguridad":"Sikkerhed","Ultrabook / Estudiantes":"Ultrabook / studerende"},"r":[["Número (\\d+)","Nummer $1"],["¡Felicidades (.*?) ?!","Tillykke, $1!"],["(.+) — Haz clic sobre su ubicación exacta en el esquema\\.","$1 — Klik på den præcise placering i diagrammet."],["Pista técnica: (.+)","Teknisk hint: {1}"],["¡Correcto! \\+(\\d+) pts","Rigtigt! +$1 point"],["Incorrecto · Era: (.+)","Forkert · Det var: {1}"]]},
    de: {"t":{"Tiempo por etiqueta:":"Zeit pro Etikett:","Tiempo por elemento:":"Zeit pro Element:","Tiempo por componente:":"Zeit pro Bauteil:","Tiempo:":"Zeit:","Sin tiempo":"Ohne Zeitlimit","⏱ Sin tiempo":"⏱ Ohne Zeitlimit","⏱ ¡Tiempo agotado!":"⏱ Zeit abgelaufen!","▶ Cómo se juega":"▶ So wird gespielt","Tiempo restante para colocar la siguiente etiqueta":"Verbleibende Zeit für das nächste Etikett","Tiempo restante para localizar el elemento":"Verbleibende Zeit, um das Element zu finden","Tiempo restante para localizar el componente":"Verbleibende Zeit, um das Bauteil zu finden","Nivel de tiempo":"Zeitstufe","Vídeo: cómo se juega":"Video: So wird gespielt","Cerrar":"Schließen","Pantalla completa":"Vollbild","Siguiente":"Weiter","Reiniciar":"Neu starten","Participante":"Teilnehmer","Participante:":"Teilnehmer:","Cargando por Favor Espere...":"Wird geladen, bitte warten...","Sitio Web diseñado por Henry Gutierrez":"Website gestaltet von Henry Gutierrez","Explorador de Portátiles 2026 - Edición PcComponentes":"Laptop-Explorer 2026 - PcComponentes-Edition","Explorador de Portátiles 2026":"Laptop-Explorer 2026","Top Valorados PcComponentes · Entrenador de Conectores y Arquitectura":"Bestbewertet bei PcComponentes · Trainer für Anschlüsse und Aufbau","Modo Estudio":"Lernmodus","Modo Desafío":"Herausforderung","Desafío Mixto":"Gemischte Herausforderung","Lateral Izquierdo":"Linke Seite","Lateral Derecho / Trasero":"Rechte Seite / Rückseite","Interior (Placa / Chasis)":"Innenraum (Platine / Gehäuse)","Puntos:":"Punkte:","Racha:":"Serie:","Vidas:":"Leben:","LOCALIZA EL ELEMENTO:":"FINDE DAS ELEMENT:","FICHA DE INSPECCIÓN":"PRÜFBLATT","Selecciona un conector o componente":"Wähle einen Anschluss oder ein Bauteil","Haz clic en cualquier punto numerado del esquema o en la lista inferior para inspeccionar su estándar y función técnica.":"Klicke auf einen nummerierten Punkt im Schema oder in der Liste unten, um Standard und Funktion zu sehen.","Elementos en esta vista (":"Elemente in dieser Ansicht (","RESULTADO DE CERTIFICACIÓN":"ZERTIFIZIERUNGSERGEBNIS","Técnico Hardware Junior":"Junior-Hardwaretechniker","Aciertos:":"Richtig:","Fallos:":"Fehler:","Precisión:":"Genauigkeit:","Repetir Evaluación":"Bewertung wiederholen","Activar/Desactivar sonido":"Ton ein/aus","¿Cómo se denomina el elemento resaltado en naranja?":"Wie heißt das orange markierte Element?","Aprendiz de Taller":"Werkstatt-Lehrling","Repasa las vistas laterales e internas en Modo Estudio para memorizar cada interfaz.":"Wiederhole die Seiten- und Innenansichten im Lernmodus, um jede Schnittstelle zu lernen.","Ingeniero Certificado PcComponentes 2026":"Zertifizierter Ingenieur PcComponentes 2026","Dominio sobresaliente de conectividad externa, estándares de transferencia y arquitectura interna.":"Hervorragende Beherrschung externer Anschlüsse, Übertragungsstandards und des inneren Aufbaus.","Técnico Especialista en Portátiles":"Fachtechniker für Laptops","Buen conocimiento general de I/O y componentes internos, con margen para perfeccionar detalles.":"Gutes Allgemeinwissen über E/A und innere Bauteile, bei den Details noch ausbaufähig.","Categoría":"Kategorie","Estándar / Especificación":"Standard / Spezifikation","Función Técnica":"Technische Funktion","💡 Consejo Técnico:":"💡 Technischer Tipp:","ARQUITECTURA INTERNA · TAPA INFERIOR RETIRADA":"INNERER AUFBAU · BODENABDECKUNG ENTFERNT","VISTA TÉCNICA: LEFT · ESCALA 1:1":"TECHNISCHE ANSICHT: LINKS · MASSSTAB 1:1","VISTA TÉCNICA: RIGHT · ESCALA 1:1":"TECHNISCHE ANSICHT: RECHTS · MASSSTAB 1:1","Almacenamiento":"Speicher","Carga / Datos":"Laden / Daten","Conectividad Trasera":"Anschlüsse hinten","Conectividad":"Konnektivität","Datos / Vídeo":"Daten / Video","Datos":"Daten","Empresa / Oficina":"Business / Büro","Energía":"Stromversorgung","Gaming / Creadores":"Gaming / Kreative","Gaming Extremo":"Extremes Gaming","Gaming Ligero":"Leichtes Gaming","Memoria RAM":"Arbeitsspeicher","Multifunción":"Multifunktion","Periféricos":"Peripherie","Privacidad":"Privatsphäre","Red Corporativa":"Firmennetzwerk","Red":"Netzwerk","Refrigeración":"Kühlung","Seguridad Física":"Physische Sicherheit","Seguridad":"Sicherheit","Ultrabook / Estudiantes":"Ultrabook / Schüler","Vídeo / Datos":"Video / Daten"},"r":[["Número (\\d+)","Nummer $1"],["¡Felicidades (.*?) ?!","Glückwunsch, $1!"],["(.+) — Haz clic sobre su ubicación exacta en el esquema\\.","$1 — Klicke auf die genaue Stelle im Schema."],["Pista técnica: (.+)","Technischer Hinweis: {1}"],["¡Correcto! \\+(\\d+) pts","Richtig! +$1 Pkt."],["Incorrecto · Era: (.+)","Falsch · Richtig war: {1}"]]},
    el: {"t":{"Tiempo por etiqueta:":"Χρόνος ανά ετικέτα:","Tiempo por elemento:":"Χρόνος ανά στοιχείο:","Tiempo por componente:":"Χρόνος ανά εξάρτημα:","Tiempo:":"Χρόνος:","Sin tiempo":"Χωρίς όριο","⏱ Sin tiempo":"⏱ Χωρίς όριο","⏱ ¡Tiempo agotado!":"⏱ Ο χρόνος τελείωσε!","▶ Cómo se juega":"▶ Πώς παίζεται","Tiempo restante para colocar la siguiente etiqueta":"Χρόνος που απομένει για την επόμενη ετικέτα","Tiempo restante para localizar el elemento":"Χρόνος που απομένει για να βρεις το στοιχείο","Tiempo restante para localizar el componente":"Χρόνος που απομένει για να βρεις το εξάρτημα","Nivel de tiempo":"Επίπεδο χρόνου","Vídeo: cómo se juega":"Βίντεο: πώς παίζεται","Cerrar":"Κλείσιμο","Pantalla completa":"Πλήρης οθόνη","Siguiente":"Επόμενο","Reiniciar":"Από την αρχή","Participante":"Συμμετέχων","Participante:":"Συμμετέχων:","Cargando por Favor Espere...":"Φόρτωση, περιμένετε...","Sitio Web diseñado por Henry Gutierrez":"Ιστότοπος σχεδιασμένος από τον Henry Gutierrez","Explorador de Portátiles 2026 - Edición PcComponentes":"Εξερευνητής φορητών 2026 - Έκδοση PcComponentes","Explorador de Portátiles 2026":"Εξερευνητής φορητών 2026","Top Valorados PcComponentes · Entrenador de Conectores y Arquitectura":"Με την καλύτερη βαθμολογία στο PcComponentes · Εκπαιδευτής υποδοχών και αρχιτεκτονικής","Equipo:":"Φορητός:","Modo Estudio":"Λειτουργία μελέτης","Modo Desafío":"Λειτουργία πρόκλησης","Desafío Mixto":"Μικτή πρόκληση","Lateral Izquierdo":"Αριστερή πλευρά","Lateral Derecho / Trasero":"Δεξιά πλευρά / πίσω","Interior (Placa / Chasis)":"Εσωτερικό (πλακέτα / πλαίσιο)","Puntos:":"Πόντοι:","Racha:":"Σερί:","Vidas:":"Ζωές:","LOCALIZA EL ELEMENTO:":"ΒΡΕΣ ΤΟ ΣΤΟΙΧΕΙΟ:","FICHA DE INSPECCIÓN":"ΚΑΡΤΑ ΕΠΙΘΕΩΡΗΣΗΣ","Selecciona un conector o componente":"Επίλεξε υποδοχή ή εξάρτημα","Haz clic en cualquier punto numerado del esquema o en la lista inferior para inspeccionar su estándar y función técnica.":"Κάνε κλικ σε ένα αριθμημένο σημείο του σχεδίου ή στη λίστα παρακάτω για να δεις το πρότυπο και την τεχνική λειτουργία.","Elementos en esta vista (":"Στοιχεία σε αυτή την όψη (","RESULTADO DE CERTIFICACIÓN":"ΑΠΟΤΕΛΕΣΜΑ ΠΙΣΤΟΠΟΙΗΣΗΣ","Técnico Hardware Junior":"Βοηθός τεχνικός hardware","Aciertos:":"Σωστά:","Fallos:":"Λάθη:","Precisión:":"Ακρίβεια:","Repetir Evaluación":"Επανάληψη αξιολόγησης","Activar/Desactivar sonido":"Ήχος on/off","¿Cómo se denomina el elemento resaltado en naranja?":"Πώς λέγεται το στοιχείο που φωτίζεται με πορτοκαλί;","Aprendiz de Taller":"Μαθητευόμενος εργαστηρίου","Repasa las vistas laterales e internas en Modo Estudio para memorizar cada interfaz.":"Επανάλαβε τις πλαϊνές και εσωτερικές όψεις στη λειτουργία μελέτης για να θυμάσαι κάθε διεπαφή.","Ingeniero Certificado PcComponentes 2026":"Πιστοποιημένος μηχανικός PcComponentes 2026","Dominio sobresaliente de conectividad externa, estándares de transferencia y arquitectura interna.":"Άριστη γνώση της εξωτερικής συνδεσιμότητας, των προτύπων μεταφοράς και της εσωτερικής αρχιτεκτονικής.","Técnico Especialista en Portátiles":"Τεχνικός ειδικός σε φορητά","Buen conocimiento general de I/O y componentes internos, con margen para perfeccionar detalles.":"Καλή γενική γνώση Ε/Ε και εσωτερικών εξαρτημάτων, με περιθώριο βελτίωσης στις λεπτομέρειες.","Categoría":"Κατηγορία","Estándar / Especificación":"Πρότυπο / προδιαγραφή","Función Técnica":"Τεχνική λειτουργία","💡 Consejo Técnico:":"💡 Τεχνική συμβουλή:","ARQUITECTURA INTERNA · TAPA INFERIOR RETIRADA":"ΕΣΩΤΕΡΙΚΗ ΑΡΧΙΤΕΚΤΟΝΙΚΗ · ΧΩΡΙΣ ΚΑΤΩ ΚΑΛΥΜΜΑ","VISTA TÉCNICA: LEFT · ESCALA 1:1":"ΤΕΧΝΙΚΗ ΟΨΗ: ΑΡΙΣΤΕΡΑ · ΚΛΙΜΑΚΑ 1:1","VISTA TÉCNICA: RIGHT · ESCALA 1:1":"ΤΕΧΝΙΚΗ ΟΨΗ: ΔΕΞΙΑ · ΚΛΙΜΑΚΑ 1:1","Almacenamiento":"Αποθήκευση","Audio":"Ήχος","Carga / Datos":"Φόρτιση / δεδομένα","Conectividad Trasera":"Πίσω συνδεσιμότητα","Conectividad":"Συνδεσιμότητα","Datos / Vídeo":"Δεδομένα / βίντεο","Datos":"Δεδομένα","Docking":"Σύνδεση σταθμού","Empresa / Oficina":"Επιχείρηση / γραφείο","Energía":"Τροφοδοσία","Gaming / Creadores":"Gaming / δημιουργοί","Gaming Extremo":"Ακραίο gaming","Gaming Ligero":"Ελαφρύ gaming","Memoria RAM":"Μνήμη RAM","Multifunción":"Πολυλειτουργικό","Multimedia":"Πολυμέσα","Periféricos":"Περιφερειακά","Privacidad":"Ιδιωτικότητα","Red Corporativa":"Εταιρικό δίκτυο","Red":"Δίκτυο","Refrigeración":"Ψύξη","Seguridad Física":"Φυσική ασφάλεια","Seguridad":"Ασφάλεια","Ultrabook / Estudiantes":"Ultrabook / φοιτητές","Vídeo / Datos":"Βίντεο / δεδομένα","Vídeo":"Βίντεο"},"r":[["Número (\\d+)","Αριθμός $1"],["¡Felicidades (.*?) ?!","Συγχαρητήρια, $1!"],["(.+) — Haz clic sobre su ubicación exacta en el esquema\\.","$1 — Κάνε κλικ στην ακριβή θέση του στο σχέδιο."],["Pista técnica: (.+)","Τεχνική υπόδειξη: {1}"],["¡Correcto! \\+(\\d+) pts","Σωστά! +$1 πόντοι"],["Incorrecto · Era: (.+)","Λάθος · Ήταν: {1}"]]},
    et: {"t":{"Tiempo por etiqueta:":"Aeg sildi kohta:","Tiempo por elemento:":"Aeg elemendi kohta:","Tiempo por componente:":"Aeg komponendi kohta:","Tiempo:":"Aeg:","Sin tiempo":"Piiranguta","⏱ Sin tiempo":"⏱ Piiranguta","⏱ ¡Tiempo agotado!":"⏱ Aeg sai otsa!","▶ Cómo se juega":"▶ Kuidas mängida","Tiempo restante para colocar la siguiente etiqueta":"Järgmise sildi paigutamiseks jäänud aeg","Tiempo restante para localizar el elemento":"Elemendi leidmiseks jäänud aeg","Tiempo restante para localizar el componente":"Komponendi leidmiseks jäänud aeg","Nivel de tiempo":"Ajatase","Vídeo: cómo se juega":"Video: kuidas mängida","Cerrar":"Sulge","Pantalla completa":"Täisekraan","Siguiente":"Edasi","Reiniciar":"Alusta uuesti","Participante":"Osaleja","Participante:":"Osaleja:","Cargando por Favor Espere...":"Laadimine, palun oota...","Sitio Web diseñado por Henry Gutierrez":"Veebisaidi kujundas Henry Gutierrez","Explorador de Portátiles 2026 - Edición PcComponentes":"Sülearvutite avastaja 2026 - PcComponentesi väljaanne","Explorador de Portátiles 2026":"Sülearvutite avastaja 2026","Top Valorados PcComponentes · Entrenador de Conectores y Arquitectura":"PcComponentesi parima hinnanguga · Pistikute ja arhitektuuri treener","Equipo:":"Sülearvuti:","Modo Estudio":"Õpirežiim","Modo Desafío":"Väljakutserežiim","Desafío Mixto":"Segaväljakutse","Lateral Izquierdo":"Vasak külg","Lateral Derecho / Trasero":"Parem külg / tagakülg","Interior (Placa / Chasis)":"Sisemus (plaat / korpus)","Puntos:":"Punktid:","Racha:":"Seeria:","Vidas:":"Elud:","LOCALIZA EL ELEMENTO:":"LEIA ELEMENT:","FICHA DE INSPECCIÓN":"KONTROLLKAART","Selecciona un conector o componente":"Vali pistik või komponent","Haz clic en cualquier punto numerado del esquema o en la lista inferior para inspeccionar su estándar y función técnica.":"Klõpsa skeemil või allolevas loendis nummerdatud punktil, et näha standardit ja tehnilist funktsiooni.","Elementos en esta vista (":"Elemendid selles vaates (","RESULTADO DE CERTIFICACIÓN":"SERTIFITSEERIMISE TULEMUS","Técnico Hardware Junior":"Noorem riistvaratehnik","Aciertos:":"Õiged:","Fallos:":"Vead:","Precisión:":"Täpsus:","Repetir Evaluación":"Korda hindamist","Activar/Desactivar sonido":"Heli sees/väljas","¿Cómo se denomina el elemento resaltado en naranja?":"Mis on oranžiga esile tõstetud elemendi nimi?","Aprendiz de Taller":"Töökoja õpipoiss","Repasa las vistas laterales e internas en Modo Estudio para memorizar cada interfaz.":"Vaata õpirežiimis üle külg- ja sisevaated, et iga liides meelde jätta.","Ingeniero Certificado PcComponentes 2026":"PcComponentes 2026 sertifitseeritud insener","Dominio sobresaliente de conectividad externa, estándares de transferencia y arquitectura interna.":"Suurepärane välise ühenduvuse, edastusstandardite ja sisearhitektuuri valdamine.","Técnico Especialista en Portátiles":"Sülearvutitele spetsialiseerunud tehnik","Buen conocimiento general de I/O y componentes internos, con margen para perfeccionar detalles.":"Head üldteadmised S/V-st ja sisekomponentidest, detailides on veel arenguruumi.","Categoría":"Kategooria","Estándar / Especificación":"Standard / spetsifikatsioon","Función Técnica":"Tehniline funktsioon","💡 Consejo Técnico:":"💡 Tehniline nõuanne:","ARQUITECTURA INTERNA · TAPA INFERIOR RETIRADA":"SISEARHITEKTUUR · ALUMINE KAAS EEMALDATUD","VISTA TÉCNICA: LEFT · ESCALA 1:1":"TEHNILINE VAADE: VASAK · MÕÕTKAVA 1:1","VISTA TÉCNICA: RIGHT · ESCALA 1:1":"TEHNILINE VAADE: PAREM · MÕÕTKAVA 1:1","Almacenamiento":"Salvestus","Audio":"Heli","Carga / Datos":"Laadimine / andmed","Conectividad Trasera":"Tagumine ühenduvus","Conectividad":"Ühenduvus","Datos / Vídeo":"Andmed / video","Datos":"Andmed","Docking":"Dokkimine","Empresa / Oficina":"Ettevõte / kontor","Energía":"Toide","Gaming / Creadores":"Mängimine / loojad","Gaming Extremo":"Ekstreemne mängimine","Gaming Ligero":"Kerge mängimine","Memoria RAM":"RAM-mälu","Multifunción":"Mitmeotstarbeline","Multimedia":"Multimeedia","Periféricos":"Välisseadmed","Privacidad":"Privaatsus","Red Corporativa":"Ettevõtte võrk","Red":"Võrk","Refrigeración":"Jahutus","Seguridad Física":"Füüsiline turvalisus","Seguridad":"Turvalisus","Ultrabook / Estudiantes":"Ultrabook / õpilased","Vídeo / Datos":"Video / andmed"},"r":[["Número (\\d+)","Number $1"],["¡Felicidades (.*?) ?!","Palju õnne, $1!"],["(.+) — Haz clic sobre su ubicación exacta en el esquema\\.","$1 — Klõpsa selle täpsel asukohal skeemil."],["Pista técnica: (.+)","Tehniline vihje: {1}"],["¡Correcto! \\+(\\d+) pts","Õige! +$1 p"],["Incorrecto · Era: (.+)","Vale · Õige oli: {1}"]]},
    fi: {"t":{"Tiempo por etiqueta:":"Aika per tarra:","Tiempo por elemento:":"Aika per kohde:","Tiempo por componente:":"Aika per komponentti:","Tiempo:":"Aika:","Sin tiempo":"Ei rajaa","⏱ Sin tiempo":"⏱ Ei rajaa","⏱ ¡Tiempo agotado!":"⏱ Aika loppui!","▶ Cómo se juega":"▶ Näin pelaat","Tiempo restante para colocar la siguiente etiqueta":"Aikaa jäljellä seuraavan tarran sijoittamiseen","Tiempo restante para localizar el elemento":"Aikaa jäljellä kohteen löytämiseen","Tiempo restante para localizar el componente":"Aikaa jäljellä komponentin löytämiseen","Nivel de tiempo":"Aikataso","Vídeo: cómo se juega":"Video: näin pelaat","Cerrar":"Sulje","Pantalla completa":"Koko näyttö","Siguiente":"Seuraava","Reiniciar":"Aloita alusta","Participante":"Osallistuja","Participante:":"Osallistuja:","Cargando por Favor Espere...":"Ladataan, odota...","Sitio Web diseñado por Henry Gutierrez":"Verkkosivun suunnittelija Henry Gutierrez","Explorador de Portátiles 2026 - Edición PcComponentes":"Kannettavien tutkija 2026 - PcComponentes-versio","Explorador de Portátiles 2026":"Kannettavien tutkija 2026","Top Valorados PcComponentes · Entrenador de Conectores y Arquitectura":"PcComponentesin parhaiten arvioidut · Liitäntöjen ja arkkitehtuurin harjoittelu","Equipo:":"Kannettava:","Modo Estudio":"Opiskelutila","Modo Desafío":"Haastetila","Desafío Mixto":"Sekahaaste","Lateral Izquierdo":"Vasen kylki","Lateral Derecho / Trasero":"Oikea kylki / takaosa","Interior (Placa / Chasis)":"Sisäosa (levy / runko)","Puntos:":"Pisteet:","Racha:":"Putki:","Vidas:":"Elämät:","LOCALIZA EL ELEMENTO:":"ETSI KOHDE:","FICHA DE INSPECCIÓN":"TARKASTUSKORTTI","Selecciona un conector o componente":"Valitse liitin tai komponentti","Haz clic en cualquier punto numerado del esquema o en la lista inferior para inspeccionar su estándar y función técnica.":"Napsauta numeroitua pistettä kaaviossa tai alla olevassa luettelossa nähdäksesi standardin ja teknisen tehtävän.","Elementos en esta vista (":"Kohteet tässä näkymässä (","RESULTADO DE CERTIFICACIÓN":"SERTIFIOINNIN TULOS","Técnico Hardware Junior":"Nuorempi laitteistoteknikko","Aciertos:":"Oikein:","Fallos:":"Väärin:","Precisión:":"Tarkkuus:","Repetir Evaluación":"Tee arvio uudelleen","Activar/Desactivar sonido":"Ääni päälle/pois","¿Cómo se denomina el elemento resaltado en naranja?":"Mikä on oranssilla korostetun kohteen nimi?","Aprendiz de Taller":"Korjaamon oppipoika","Repasa las vistas laterales e internas en Modo Estudio para memorizar cada interfaz.":"Kertaa sivu- ja sisänäkymät opiskelutilassa muistaaksesi jokaisen liitännän.","Ingeniero Certificado PcComponentes 2026":"PcComponentes 2026 -sertifioitu insinööri","Dominio sobresaliente de conectividad externa, estándares de transferencia y arquitectura interna.":"Erinomainen ulkoisten liitäntöjen, siirtostandardien ja sisäisen arkkitehtuurin hallinta.","Técnico Especialista en Portátiles":"Kannettaviin erikoistunut teknikko","Buen conocimiento general de I/O y componentes internos, con margen para perfeccionar detalles.":"Hyvä yleistuntemus I/O:sta ja sisäisistä komponenteista, yksityiskohdissa parantamisen varaa.","Categoría":"Luokka","Estándar / Especificación":"Standardi / määrittely","Función Técnica":"Tekninen tehtävä","💡 Consejo Técnico:":"💡 Tekninen vinkki:","ARQUITECTURA INTERNA · TAPA INFERIOR RETIRADA":"SISÄINEN ARKKITEHTUURI · POHJAKANSI IRROTETTU","VISTA TÉCNICA: LEFT · ESCALA 1:1":"TEKNINEN NÄKYMÄ: VASEN · MITTAKAAVA 1:1","VISTA TÉCNICA: RIGHT · ESCALA 1:1":"TEKNINEN NÄKYMÄ: OIKEA · MITTAKAAVA 1:1","Almacenamiento":"Tallennus","Audio":"Ääni","Carga / Datos":"Lataus / data","Conectividad Trasera":"Takaliitännät","Conectividad":"Liitettävyys","Docking":"Telakointi","Empresa / Oficina":"Yritys / toimisto","Energía":"Virta","Gaming / Creadores":"Pelaaminen / sisällöntuottajat","Gaming Extremo":"Äärimmäinen pelaaminen","Gaming Ligero":"Kevyt pelaaminen","Memoria RAM":"RAM-muisti","Multifunción":"Monitoimi","Periféricos":"Oheislaitteet","Privacidad":"Yksityisyys","Red Corporativa":"Yritysverkko","Red":"Verkko","Refrigeración":"Jäähdytys","Seguridad Física":"Fyysinen turvallisuus","Seguridad":"Turvallisuus","Ultrabook / Estudiantes":"Ultrabook / opiskelijat"},"r":[["Número (\\d+)","Numero $1"],["¡Felicidades (.*?) ?!","Onnittelut, $1!"],["(.+) — Haz clic sobre su ubicación exacta en el esquema\\.","$1 — Napsauta tarkkaa kohtaa kaaviossa."],["Pista técnica: (.+)","Tekninen vihje: {1}"],["¡Correcto! \\+(\\d+) pts","Oikein! +$1 p"],["Incorrecto · Era: (.+)","Väärin · Oikea oli: {1}"]]},
    fr: {"t":{"Tiempo por etiqueta:":"Temps par étiquette :","Tiempo por elemento:":"Temps par élément :","Tiempo por componente:":"Temps par composant :","Tiempo:":"Temps :","Sin tiempo":"Sans limite","⏱ Sin tiempo":"⏱ Sans limite","⏱ ¡Tiempo agotado!":"⏱ Temps écoulé !","▶ Cómo se juega":"▶ Comment jouer","Tiempo restante para colocar la siguiente etiqueta":"Temps restant pour placer l'étiquette suivante","Tiempo restante para localizar el elemento":"Temps restant pour trouver l'élément","Tiempo restante para localizar el componente":"Temps restant pour trouver le composant","Nivel de tiempo":"Niveau de temps","Vídeo: cómo se juega":"Vidéo : comment jouer","Cerrar":"Fermer","Pantalla completa":"Plein écran","Siguiente":"Suivant","Reiniciar":"Recommencer","Participante:":"Participant :","Cargando por Favor Espere...":"Chargement, veuillez patienter...","Sitio Web diseñado por Henry Gutierrez":"Site web conçu par Henry Gutierrez","Explorador de Portátiles 2026 - Edición PcComponentes":"Explorateur de portables 2026 - Édition PcComponentes","Explorador de Portátiles 2026":"Explorateur de portables 2026","Top Valorados PcComponentes · Entrenador de Conectores y Arquitectura":"Les mieux notés chez PcComponentes · Entraîneur de connecteurs et d'architecture","Equipo:":"Portable :","Modo Estudio":"Mode étude","Modo Desafío":"Mode défi","Desafío Mixto":"Défi mixte","Lateral Izquierdo":"Côté gauche","Lateral Derecho / Trasero":"Côté droit / arrière","Interior (Placa / Chasis)":"Intérieur (carte / châssis)","Puntos:":"Points :","Racha:":"Série :","Vidas:":"Vies :","LOCALIZA EL ELEMENTO:":"TROUVE L'ÉLÉMENT :","FICHA DE INSPECCIÓN":"FICHE D'INSPECTION","Selecciona un conector o componente":"Sélectionne un connecteur ou un composant","Haz clic en cualquier punto numerado del esquema o en la lista inferior para inspeccionar su estándar y función técnica.":"Clique sur un point numéroté du schéma ou dans la liste ci-dessous pour voir sa norme et sa fonction technique.","Elementos en esta vista (":"Éléments dans cette vue (","RESULTADO DE CERTIFICACIÓN":"RÉSULTAT DE LA CERTIFICATION","Técnico Hardware Junior":"Technicien matériel junior","Aciertos:":"Réussites :","Fallos:":"Erreurs :","Precisión:":"Précision :","Repetir Evaluación":"Refaire l'évaluation","Activar/Desactivar sonido":"Son activé/désactivé","¿Cómo se denomina el elemento resaltado en naranja?":"Comment s'appelle l'élément surligné en orange ?","Aprendiz de Taller":"Apprenti d'atelier","Repasa las vistas laterales e internas en Modo Estudio para memorizar cada interfaz.":"Révise les vues latérales et internes en mode étude pour mémoriser chaque interface.","Ingeniero Certificado PcComponentes 2026":"Ingénieur certifié PcComponentes 2026","Dominio sobresaliente de conectividad externa, estándares de transferencia y arquitectura interna.":"Excellente maîtrise de la connectique externe, des normes de transfert et de l'architecture interne.","Técnico Especialista en Portátiles":"Technicien spécialiste en portables","Buen conocimiento general de I/O y componentes internos, con margen para perfeccionar detalles.":"Bonne connaissance générale des E/S et des composants internes, avec une marge pour peaufiner les détails.","Categoría":"Catégorie","Estándar / Especificación":"Norme / spécification","Función Técnica":"Fonction technique","💡 Consejo Técnico:":"💡 Conseil technique :","ARQUITECTURA INTERNA · TAPA INFERIOR RETIRADA":"ARCHITECTURE INTERNE · CAPOT INFÉRIEUR RETIRÉ","VISTA TÉCNICA: LEFT · ESCALA 1:1":"VUE TECHNIQUE : GAUCHE · ÉCHELLE 1:1","VISTA TÉCNICA: RIGHT · ESCALA 1:1":"VUE TECHNIQUE : DROITE · ÉCHELLE 1:1","Almacenamiento":"Stockage","Carga / Datos":"Charge / données","Conectividad Trasera":"Connectique arrière","Conectividad":"Connectique","Datos / Vídeo":"Données / vidéo","Datos":"Données","Docking":"Station d'accueil","Empresa / Oficina":"Entreprise / bureau","Energía":"Alimentation","Gaming / Creadores":"Gaming / créateurs","Gaming Extremo":"Gaming extrême","Gaming Ligero":"Gaming léger","Memoria RAM":"Mémoire RAM","Multifunción":"Multifonction","Multimedia":"Multimédia","Periféricos":"Périphériques","Privacidad":"Confidentialité","Red Corporativa":"Réseau d'entreprise","Red":"Réseau","Refrigeración":"Refroidissement","Seguridad Física":"Sécurité physique","Seguridad":"Sécurité","Ultrabook / Estudiantes":"Ultrabook / étudiants","Vídeo / Datos":"Vidéo / données","Vídeo":"Vidéo"},"r":[["Número (\\d+)","Numéro $1"],["¡Felicidades (.*?) ?!","Félicitations, $1 !"],["(.+) — Haz clic sobre su ubicación exacta en el esquema\\.","$1 — Clique sur son emplacement exact sur le schéma."],["Pista técnica: (.+)","Indice technique : {1}"],["¡Correcto! \\+(\\d+) pts","Correct ! +$1 pts"],["Incorrecto · Era: (.+)","Incorrect · C'était : {1}"]]},
    ga: {"t":{"Tiempo por etiqueta:":"Am in aghaidh an lipéid:","Tiempo por elemento:":"Am in aghaidh na míre:","Tiempo por componente:":"Am in aghaidh na comhpháirte:","Tiempo:":"Am:","Sin tiempo":"Gan teorainn","⏱ Sin tiempo":"⏱ Gan teorainn","⏱ ¡Tiempo agotado!":"⏱ Tá an t-am istigh!","▶ Cómo se juega":"▶ Conas imirt","Tiempo restante para colocar la siguiente etiqueta":"An t-am atá fágtha chun an chéad lipéad eile a chur","Tiempo restante para localizar el elemento":"An t-am atá fágtha chun an mhír a aimsiú","Tiempo restante para localizar el componente":"An t-am atá fágtha chun an chomhpháirt a aimsiú","Nivel de tiempo":"Leibhéal ama","Vídeo: cómo se juega":"Físeán: conas imirt","Cerrar":"Dún","Pantalla completa":"Lánscáileán","Siguiente":"Ar aghaidh","Reiniciar":"Tosaigh arís","Participante":"Rannpháirtí","Participante:":"Rannpháirtí:","Cargando por Favor Espere...":"Á lódáil, fan go fóill...","Sitio Web diseñado por Henry Gutierrez":"Suíomh gréasáin deartha ag Henry Gutierrez","Explorador de Portátiles 2026 - Edición PcComponentes":"Taiscéalaí ríomhairí glúine 2026 - Eagrán PcComponentes","Explorador de Portátiles 2026":"Taiscéalaí ríomhairí glúine 2026","Top Valorados PcComponentes · Entrenador de Conectores y Arquitectura":"Na cinn is airde rátáil ag PcComponentes · Traenálaí nascóirí agus ailtireachta","Equipo:":"Ríomhaire glúine:","Modo Estudio":"Mód staidéir","Modo Desafío":"Mód dúshláin","Desafío Mixto":"Dúshlán measctha","Lateral Izquierdo":"Taobh clé","Lateral Derecho / Trasero":"Taobh deas / cúl","Interior (Placa / Chasis)":"Taobh istigh (clár / fonnadh)","Puntos:":"Pointí:","Racha:":"Sraith:","Vidas:":"Beatha:","LOCALIZA EL ELEMENTO:":"AIMSIGH AN MHÍR:","FICHA DE INSPECCIÓN":"CÁRTA IGNIÚCHÁIN","Selecciona un conector o componente":"Roghnaigh nascóir nó comhpháirt","Haz clic en cualquier punto numerado del esquema o en la lista inferior para inspeccionar su estándar y función técnica.":"Cliceáil ar phointe uimhrithe sa léaráid nó sa liosta thíos chun an caighdeán agus an fheidhm theicniúil a fheiceáil.","Elementos en esta vista (":"Míreanna san amharc seo (","RESULTADO DE CERTIFICACIÓN":"TORADH AN DEIMHNITHE","Técnico Hardware Junior":"Teicneoir crua-earraí sóisearach","Aciertos:":"Ceart:","Fallos:":"Earráidí:","Precisión:":"Cruinneas:","Repetir Evaluación":"Déan an measúnú arís","Activar/Desactivar sonido":"Fuaim ar siúl/as","¿Cómo se denomina el elemento resaltado en naranja?":"Cad is ainm don mhír atá aibhsithe i bhflannbhuí?","Aprendiz de Taller":"Printíseach ceardlainne","Repasa las vistas laterales e internas en Modo Estudio para memorizar cada interfaz.":"Athbhreithnigh na hamhairc thaobhacha agus inmheánacha sa mhód staidéir chun gach comhéadan a chur de ghlanmheabhair.","Ingeniero Certificado PcComponentes 2026":"Innealtóir deimhnithe PcComponentes 2026","Dominio sobresaliente de conectividad externa, estándares de transferencia y arquitectura interna.":"Máistreacht den scoth ar nascacht sheachtrach, ar chaighdeáin aistrithe agus ar ailtireacht inmheánach.","Técnico Especialista en Portátiles":"Teicneoir speisialaithe i ríomhairí glúine","Buen conocimiento general de I/O y componentes internos, con margen para perfeccionar detalles.":"Eolas ginearálta maith ar I/A agus ar chomhpháirteanna inmheánacha, le spás chun na mionsonraí a fheabhsú.","Categoría":"Catagóir","Estándar / Especificación":"Caighdeán / sonraíocht","Función Técnica":"Feidhm theicniúil","💡 Consejo Técnico:":"💡 Leid theicniúil:","ARQUITECTURA INTERNA · TAPA INFERIOR RETIRADA":"AILTIREACHT INMHEÁNACH · CLÚDACH ÍOCHTAIR BAINTE","VISTA TÉCNICA: LEFT · ESCALA 1:1":"AMHARC TEICNIÚIL: CLÉ · SCÁLA 1:1","VISTA TÉCNICA: RIGHT · ESCALA 1:1":"AMHARC TEICNIÚIL: DEAS · SCÁLA 1:1","Almacenamiento":"Stóráil","Audio":"Fuaim","Carga / Datos":"Luchtú / sonraí","Conectividad Trasera":"Nascacht chúil","Conectividad":"Nascacht","Datos / Vídeo":"Sonraí / físeán","Datos":"Sonraí","Docking":"Duganú","Empresa / Oficina":"Gnó / oifig","Energía":"Cumhacht","Gaming / Creadores":"Cearrbhachas / cruthaitheoirí","Gaming Extremo":"Cearrbhachas foircneach","Gaming Ligero":"Cearrbhachas éadrom","Memoria RAM":"Cuimhne RAM","Multifunción":"Ilfheidhmeach","Multimedia":"Ilmheáin","Periféricos":"Forimeallaigh","Privacidad":"Príobháideachas","Red Corporativa":"Líonra corparáideach","Red":"Líonra","Refrigeración":"Fuarú","Seguridad Física":"Slándáil fhisiciúil","Seguridad":"Slándáil","Ultrabook / Estudiantes":"Ultrabook / mic léinn","Vídeo / Datos":"Físeán / sonraí","Vídeo":"Físeán"},"r":[["Número (\\d+)","Uimhir $1"],["¡Felicidades (.*?) ?!","Comhghairdeas, $1!"],["(.+) — Haz clic sobre su ubicación exacta en el esquema\\.","$1 — Cliceáil ar a láthair chruinn sa léaráid."],["Pista técnica: (.+)","Leid theicniúil: {1}"],["¡Correcto! \\+(\\d+) pts","Ceart! +$1 pointe"],["Incorrecto · Era: (.+)","Mícheart · Ba é: {1}"]]},
    hr: {"t":{"Tiempo por etiqueta:":"Vrijeme po oznaci:","Tiempo por elemento:":"Vrijeme po elementu:","Tiempo por componente:":"Vrijeme po komponenti:","Tiempo:":"Vrijeme:","Sin tiempo":"Bez ograničenja","⏱ Sin tiempo":"⏱ Bez ograničenja","⏱ ¡Tiempo agotado!":"⏱ Vrijeme je isteklo!","▶ Cómo se juega":"▶ Kako se igra","Tiempo restante para colocar la siguiente etiqueta":"Preostalo vrijeme za postavljanje sljedeće oznake","Tiempo restante para localizar el elemento":"Preostalo vrijeme za pronalazak elementa","Tiempo restante para localizar el componente":"Preostalo vrijeme za pronalazak komponente","Nivel de tiempo":"Razina vremena","Vídeo: cómo se juega":"Video: kako se igra","Cerrar":"Zatvori","Pantalla completa":"Cijeli zaslon","Siguiente":"Dalje","Reiniciar":"Počni ispočetka","Participante":"Sudionik","Participante:":"Sudionik:","Cargando por Favor Espere...":"Učitavanje, pričekajte...","Sitio Web diseñado por Henry Gutierrez":"Web-stranicu dizajnirao Henry Gutierrez","Explorador de Portátiles 2026 - Edición PcComponentes":"Istraživač prijenosnika 2026 - Izdanje PcComponentes","Explorador de Portátiles 2026":"Istraživač prijenosnika 2026","Top Valorados PcComponentes · Entrenador de Conectores y Arquitectura":"Najbolje ocijenjeni u PcComponentesu · Trener priključaka i arhitekture","Equipo:":"Prijenosnik:","Modo Estudio":"Način učenja","Modo Desafío":"Način izazova","Desafío Mixto":"Mješoviti izazov","Lateral Izquierdo":"Lijeva strana","Lateral Derecho / Trasero":"Desna strana / straga","Interior (Placa / Chasis)":"Unutrašnjost (ploča / kućište)","Puntos:":"Bodovi:","Racha:":"Niz:","Vidas:":"Životi:","LOCALIZA EL ELEMENTO:":"PRONAĐI ELEMENT:","FICHA DE INSPECCIÓN":"KARTICA PREGLEDA","Selecciona un conector o componente":"Odaberi priključak ili komponentu","Haz clic en cualquier punto numerado del esquema o en la lista inferior para inspeccionar su estándar y función técnica.":"Klikni numeriranu točku u shemi ili na popisu ispod da vidiš standard i tehničku funkciju.","Elementos en esta vista (":"Elementi u ovom prikazu (","RESULTADO DE CERTIFICACIÓN":"REZULTAT CERTIFIKACIJE","Técnico Hardware Junior":"Mlađi tehničar za hardver","Aciertos:":"Točno:","Fallos:":"Pogreške:","Precisión:":"Preciznost:","Repetir Evaluación":"Ponovi ocjenjivanje","Activar/Desactivar sonido":"Zvuk uklj./isklj.","¿Cómo se denomina el elemento resaltado en naranja?":"Kako se zove element označen narančastom bojom?","Aprendiz de Taller":"Šegrt u radionici","Repasa las vistas laterales e internas en Modo Estudio para memorizar cada interfaz.":"Pregledaj bočne i unutarnje prikaze u načinu učenja kako bi zapamtio svako sučelje.","Ingeniero Certificado PcComponentes 2026":"Certificirani inženjer PcComponentes 2026","Dominio sobresaliente de conectividad externa, estándares de transferencia y arquitectura interna.":"Izvrsno vladanje vanjskom povezivošću, standardima prijenosa i unutarnjom arhitekturom.","Técnico Especialista en Portátiles":"Tehničar specijalist za prijenosnike","Buen conocimiento general de I/O y componentes internos, con margen para perfeccionar detalles.":"Dobro opće znanje o U/I i unutarnjim komponentama, uz prostor za usavršavanje detalja.","Categoría":"Kategorija","Estándar / Especificación":"Standard / specifikacija","Función Técnica":"Tehnička funkcija","💡 Consejo Técnico:":"💡 Tehnički savjet:","ARQUITECTURA INTERNA · TAPA INFERIOR RETIRADA":"UNUTARNJA ARHITEKTURA · DONJI POKLOPAC SKINUT","VISTA TÉCNICA: LEFT · ESCALA 1:1":"TEHNIČKI PRIKAZ: LIJEVO · MJERILO 1:1","VISTA TÉCNICA: RIGHT · ESCALA 1:1":"TEHNIČKI PRIKAZ: DESNO · MJERILO 1:1","Almacenamiento":"Pohrana","Audio":"Zvuk","Carga / Datos":"Punjenje / podaci","Conectividad Trasera":"Stražnja povezivost","Conectividad":"Povezivost","Datos / Vídeo":"Podaci / video","Datos":"Podaci","Docking":"Priključna stanica","Empresa / Oficina":"Tvrtka / ured","Energía":"Napajanje","Gaming / Creadores":"Gaming / kreatori","Gaming Extremo":"Ekstremni gaming","Gaming Ligero":"Lagani gaming","Memoria RAM":"RAM memorija","Multifunción":"Višenamjensko","Multimedia":"Multimedija","Periféricos":"Periferija","Privacidad":"Privatnost","Red Corporativa":"Poslovna mreža","Red":"Mreža","Refrigeración":"Hlađenje","Seguridad Física":"Fizička sigurnost","Seguridad":"Sigurnost","Ultrabook / Estudiantes":"Ultrabook / studenti","Vídeo / Datos":"Video / podaci"},"r":[["Número (\\d+)","Broj $1"],["¡Felicidades (.*?) ?!","Čestitamo, $1!"],["(.+) — Haz clic sobre su ubicación exacta en el esquema\\.","$1 — Klikni točno mjesto u shemi."],["Pista técnica: (.+)","Tehnički trag: {1}"],["¡Correcto! \\+(\\d+) pts","Točno! +$1 bod."],["Incorrecto · Era: (.+)","Pogrešno · Bilo je: {1}"]]},
    hu: {"t":{"Tiempo por etiqueta:":"Idő címkénként:","Tiempo por elemento:":"Idő elemenként:","Tiempo por componente:":"Idő alkatrészenként:","Tiempo:":"Idő:","Sin tiempo":"Nincs korlát","⏱ Sin tiempo":"⏱ Nincs korlát","⏱ ¡Tiempo agotado!":"⏱ Lejárt az idő!","▶ Cómo se juega":"▶ Így kell játszani","Tiempo restante para colocar la siguiente etiqueta":"Hátralévő idő a következő címke elhelyezésére","Tiempo restante para localizar el elemento":"Hátralévő idő az elem megtalálására","Tiempo restante para localizar el componente":"Hátralévő idő az alkatrész megtalálására","Nivel de tiempo":"Időszint","Vídeo: cómo se juega":"Videó: így kell játszani","Cerrar":"Bezárás","Pantalla completa":"Teljes képernyő","Siguiente":"Tovább","Reiniciar":"Újrakezdés","Participante":"Résztvevő","Participante:":"Résztvevő:","Cargando por Favor Espere...":"Betöltés, kérlek várj...","Sitio Web diseñado por Henry Gutierrez":"A weboldalt Henry Gutierrez tervezte","Explorador de Portátiles 2026 - Edición PcComponentes":"Laptopfelfedező 2026 - PcComponentes kiadás","Explorador de Portátiles 2026":"Laptopfelfedező 2026","Top Valorados PcComponentes · Entrenador de Conectores y Arquitectura":"A PcComponentes legjobbra értékeltjei · Csatlakozó- és architektúra-gyakorló","Modo Estudio":"Tanulás mód","Modo Desafío":"Kihívás mód","Desafío Mixto":"Vegyes kihívás","Lateral Izquierdo":"Bal oldal","Lateral Derecho / Trasero":"Jobb oldal / hátoldal","Interior (Placa / Chasis)":"Belső (lap / ház)","Puntos:":"Pont:","Racha:":"Sorozat:","Vidas:":"Életek:","LOCALIZA EL ELEMENTO:":"KERESD AZ ELEMET:","FICHA DE INSPECCIÓN":"VIZSGÁLATI LAP","Selecciona un conector o componente":"Válassz csatlakozót vagy alkatrészt","Haz clic en cualquier punto numerado del esquema o en la lista inferior para inspeccionar su estándar y función técnica.":"Kattints egy számozott pontra az ábrán vagy a lenti listában a szabvány és a műszaki funkció megtekintéséhez.","Elementos en esta vista (":"Elemek ebben a nézetben (","RESULTADO DE CERTIFICACIÓN":"TANÚSÍTÁS EREDMÉNYE","Técnico Hardware Junior":"Kezdő hardvertechnikus","Aciertos:":"Találat:","Fallos:":"Hiba:","Precisión:":"Pontosság:","Repetir Evaluación":"Értékelés ismétlése","Activar/Desactivar sonido":"Hang be/ki","¿Cómo se denomina el elemento resaltado en naranja?":"Mi a neve a narancssárgával kiemelt elemnek?","Aprendiz de Taller":"Műhelytanonc","Repasa las vistas laterales e internas en Modo Estudio para memorizar cada interfaz.":"Nézd át tanulás módban az oldal- és belső nézeteket, hogy minden csatlakozót megjegyezz.","Ingeniero Certificado PcComponentes 2026":"PcComponentes 2026 minősített mérnök","Dominio sobresaliente de conectividad externa, estándares de transferencia y arquitectura interna.":"A külső csatlakozás, az átviteli szabványok és a belső architektúra kiváló ismerete.","Técnico Especialista en Portátiles":"Laptopokra szakosodott technikus","Buen conocimiento general de I/O y componentes internos, con margen para perfeccionar detalles.":"Jó általános tudás az I/O-ról és a belső alkatrészekről, a részletekben van még mit csiszolni.","Categoría":"Kategória","Estándar / Especificación":"Szabvány / specifikáció","Función Técnica":"Műszaki funkció","💡 Consejo Técnico:":"💡 Műszaki tipp:","ARQUITECTURA INTERNA · TAPA INFERIOR RETIRADA":"BELSŐ ARCHITEKTÚRA · ALSÓ FEDÉL LEVÉVE","VISTA TÉCNICA: LEFT · ESCALA 1:1":"MŰSZAKI NÉZET: BAL · 1:1 MÉRETARÁNY","VISTA TÉCNICA: RIGHT · ESCALA 1:1":"MŰSZAKI NÉZET: JOBB · 1:1 MÉRETARÁNY","Almacenamiento":"Tárolás","Audio":"Hang","Carga / Datos":"Töltés / adat","Conectividad Trasera":"Hátsó csatlakozás","Conectividad":"Csatlakozás","Datos / Vídeo":"Adat / videó","Datos":"Adat","Docking":"Dokkolás","Empresa / Oficina":"Vállalat / iroda","Energía":"Tápellátás","Gaming / Creadores":"Játék / alkotók","Gaming Extremo":"Extrém játék","Gaming Ligero":"Könnyű játék","Memoria RAM":"RAM-memória","Multifunción":"Többfunkciós","Multimedia":"Multimédia","Periféricos":"Perifériák","Privacidad":"Adatvédelem","Red Corporativa":"Vállalati hálózat","Red":"Hálózat","Refrigeración":"Hűtés","Seguridad Física":"Fizikai biztonság","Seguridad":"Biztonság","Ultrabook / Estudiantes":"Ultrabook / diákok","Vídeo / Datos":"Videó / adat","Vídeo":"Videó"},"r":[["Número (\\d+)","$1. szám"],["¡Felicidades (.*?) ?!","Gratulálunk, $1!"],["(.+) — Haz clic sobre su ubicación exacta en el esquema\\.","$1 — Kattints a pontos helyére az ábrán."],["Pista técnica: (.+)","Műszaki tipp: {1}"],["¡Correcto! \\+(\\d+) pts","Helyes! +$1 pont"],["Incorrecto · Era: (.+)","Hiba · Ez volt: {1}"]]},
    it: {"t":{"Tiempo por etiqueta:":"Tempo per etichetta:","Tiempo por elemento:":"Tempo per elemento:","Tiempo por componente:":"Tempo per componente:","Tiempo:":"Tempo:","Sin tiempo":"Senza limite","⏱ Sin tiempo":"⏱ Senza limite","⏱ ¡Tiempo agotado!":"⏱ Tempo scaduto!","▶ Cómo se juega":"▶ Come si gioca","Tiempo restante para colocar la siguiente etiqueta":"Tempo rimasto per collocare la prossima etichetta","Tiempo restante para localizar el elemento":"Tempo rimasto per trovare l'elemento","Tiempo restante para localizar el componente":"Tempo rimasto per trovare il componente","Nivel de tiempo":"Livello di tempo","Vídeo: cómo se juega":"Video: come si gioca","Cerrar":"Chiudi","Pantalla completa":"Schermo intero","Siguiente":"Avanti","Reiniciar":"Ricomincia","Participante":"Partecipante","Participante:":"Partecipante:","Cargando por Favor Espere...":"Caricamento, attendere...","Sitio Web diseñado por Henry Gutierrez":"Sito web progettato da Henry Gutierrez","Explorador de Portátiles 2026 - Edición PcComponentes":"Esploratore di portatili 2026 - Edizione PcComponentes","Explorador de Portátiles 2026":"Esploratore di portatili 2026","Top Valorados PcComponentes · Entrenador de Conectores y Arquitectura":"I più votati su PcComponentes · Allenatore di connettori e architettura","Equipo:":"Portatile:","Modo Estudio":"Modalità studio","Modo Desafío":"Modalità sfida","Desafío Mixto":"Sfida mista","Lateral Izquierdo":"Lato sinistro","Lateral Derecho / Trasero":"Lato destro / retro","Interior (Placa / Chasis)":"Interno (scheda / telaio)","Puntos:":"Punti:","Racha:":"Serie:","Vidas:":"Vite:","LOCALIZA EL ELEMENTO:":"TROVA L'ELEMENTO:","FICHA DE INSPECCIÓN":"SCHEDA DI ISPEZIONE","Selecciona un conector o componente":"Seleziona un connettore o un componente","Haz clic en cualquier punto numerado del esquema o en la lista inferior para inspeccionar su estándar y función técnica.":"Clicca su un punto numerato dello schema o nell'elenco sotto per vedere standard e funzione tecnica.","Elementos en esta vista (":"Elementi in questa vista (","RESULTADO DE CERTIFICACIÓN":"RISULTATO DELLA CERTIFICAZIONE","Técnico Hardware Junior":"Tecnico hardware junior","Aciertos:":"Risposte giuste:","Fallos:":"Errori:","Precisión:":"Precisione:","Repetir Evaluación":"Ripeti la valutazione","Activar/Desactivar sonido":"Audio on/off","¿Cómo se denomina el elemento resaltado en naranja?":"Come si chiama l'elemento evidenziato in arancione?","Aprendiz de Taller":"Apprendista d'officina","Repasa las vistas laterales e internas en Modo Estudio para memorizar cada interfaz.":"Ripassa le viste laterali e interne in modalità studio per memorizzare ogni interfaccia.","Ingeniero Certificado PcComponentes 2026":"Ingegnere certificato PcComponentes 2026","Dominio sobresaliente de conectividad externa, estándares de transferencia y arquitectura interna.":"Ottima padronanza della connettività esterna, degli standard di trasferimento e dell'architettura interna.","Técnico Especialista en Portátiles":"Tecnico specialista in portatili","Buen conocimiento general de I/O y componentes internos, con margen para perfeccionar detalles.":"Buona conoscenza generale di I/O e componenti interni, con margine per perfezionare i dettagli.","Categoría":"Categoria","Estándar / Especificación":"Standard / specifica","Función Técnica":"Funzione tecnica","💡 Consejo Técnico:":"💡 Consiglio tecnico:","ARQUITECTURA INTERNA · TAPA INFERIOR RETIRADA":"ARCHITETTURA INTERNA · COPERCHIO INFERIORE RIMOSSO","VISTA TÉCNICA: LEFT · ESCALA 1:1":"VISTA TECNICA: SINISTRA · SCALA 1:1","VISTA TÉCNICA: RIGHT · ESCALA 1:1":"VISTA TECNICA: DESTRA · SCALA 1:1","Almacenamiento":"Archiviazione","Carga / Datos":"Ricarica / dati","Conectividad Trasera":"Connettività posteriore","Conectividad":"Connettività","Datos / Vídeo":"Dati / video","Datos":"Dati","Empresa / Oficina":"Aziende / ufficio","Energía":"Alimentazione","Gaming / Creadores":"Gaming / creativi","Gaming Extremo":"Gaming estremo","Gaming Ligero":"Gaming leggero","Memoria RAM":"Memoria RAM","Multifunción":"Multifunzione","Periféricos":"Periferiche","Red Corporativa":"Rete aziendale","Red":"Rete","Refrigeración":"Raffreddamento","Seguridad Física":"Sicurezza fisica","Seguridad":"Sicurezza","Ultrabook / Estudiantes":"Ultrabook / studenti","Vídeo / Datos":"Video / dati"},"r":[["Número (\\d+)","Numero $1"],["¡Felicidades (.*?) ?!","Complimenti, $1!"],["(.+) — Haz clic sobre su ubicación exacta en el esquema\\.","$1 — Clicca sulla sua posizione esatta nello schema."],["Pista técnica: (.+)","Suggerimento tecnico: {1}"],["¡Correcto! \\+(\\d+) pts","Corretto! +$1 pt"],["Incorrecto · Era: (.+)","Sbagliato · Era: {1}"]]},
    lt: {"t":{"Tiempo por etiqueta:":"Laikas vienai etiketei:","Tiempo por elemento:":"Laikas vienam elementui:","Tiempo por componente:":"Laikas vienam komponentui:","Tiempo:":"Laikas:","Sin tiempo":"Be apribojimo","⏱ Sin tiempo":"⏱ Be apribojimo","⏱ ¡Tiempo agotado!":"⏱ Laikas baigėsi!","▶ Cómo se juega":"▶ Kaip žaisti","Tiempo restante para colocar la siguiente etiqueta":"Likęs laikas kitai etiketei padėti","Tiempo restante para localizar el elemento":"Likęs laikas elementui rasti","Tiempo restante para localizar el componente":"Likęs laikas komponentui rasti","Nivel de tiempo":"Laiko lygis","Vídeo: cómo se juega":"Vaizdo įrašas: kaip žaisti","Cerrar":"Uždaryti","Pantalla completa":"Visas ekranas","Siguiente":"Toliau","Reiniciar":"Pradėti iš naujo","Participante":"Dalyvis","Participante:":"Dalyvis:","Cargando por Favor Espere...":"Įkeliama, palaukite...","Sitio Web diseñado por Henry Gutierrez":"Svetainę sukūrė Henry Gutierrez","Explorador de Portátiles 2026 - Edición PcComponentes":"Nešiojamųjų tyrinėtojas 2026 - PcComponentes leidimas","Explorador de Portátiles 2026":"Nešiojamųjų tyrinėtojas 2026","Top Valorados PcComponentes · Entrenador de Conectores y Arquitectura":"Geriausiai įvertinti PcComponentes · Jungčių ir architektūros treniruoklis","Equipo:":"Nešiojamasis:","Modo Estudio":"Mokymosi režimas","Modo Desafío":"Iššūkio režimas","Desafío Mixto":"Mišrus iššūkis","Lateral Izquierdo":"Kairė pusė","Lateral Derecho / Trasero":"Dešinė pusė / galas","Interior (Placa / Chasis)":"Vidus (plokštė / korpusas)","Puntos:":"Taškai:","Racha:":"Serija:","Vidas:":"Gyvybės:","LOCALIZA EL ELEMENTO:":"RASK ELEMENTĄ:","FICHA DE INSPECCIÓN":"PATIKROS KORTELĖ","Selecciona un conector o componente":"Pasirink jungtį arba komponentą","Haz clic en cualquier punto numerado del esquema o en la lista inferior para inspeccionar su estándar y función técnica.":"Spustelėk sunumeruotą tašką schemoje arba žemiau esančiame sąraše, kad pamatytum standartą ir techninę funkciją.","Elementos en esta vista (":"Elementai šiame vaizde (","RESULTADO DE CERTIFICACIÓN":"SERTIFIKAVIMO REZULTATAS","Técnico Hardware Junior":"Jaunesnysis aparatinės įrangos technikas","Aciertos:":"Teisingai:","Fallos:":"Klaidos:","Precisión:":"Tikslumas:","Repetir Evaluación":"Kartoti vertinimą","Activar/Desactivar sonido":"Garsas įj./išj.","¿Cómo se denomina el elemento resaltado en naranja?":"Kaip vadinasi oranžine spalva paryškintas elementas?","Aprendiz de Taller":"Dirbtuvių mokinys","Repasa las vistas laterales e internas en Modo Estudio para memorizar cada interfaz.":"Peržiūrėk šoninius ir vidinius vaizdus mokymosi režimu, kad įsimintum kiekvieną sąsają.","Ingeniero Certificado PcComponentes 2026":"PcComponentes 2026 sertifikuotas inžinierius","Dominio sobresaliente de conectividad externa, estándares de transferencia y arquitectura interna.":"Puikiai išmanai išorinį ryšį, perdavimo standartus ir vidinę architektūrą.","Técnico Especialista en Portátiles":"Nešiojamųjų kompiuterių specialistas","Buen conocimiento general de I/O y componentes internos, con margen para perfeccionar detalles.":"Geros bendrosios žinios apie I/O ir vidinius komponentus, detales dar galima tobulinti.","Categoría":"Kategorija","Estándar / Especificación":"Standartas / specifikacija","Función Técnica":"Techninė funkcija","💡 Consejo Técnico:":"💡 Techninis patarimas:","ARQUITECTURA INTERNA · TAPA INFERIOR RETIRADA":"VIDINĖ ARCHITEKTŪRA · APATINIS DANGTIS NUIMTAS","VISTA TÉCNICA: LEFT · ESCALA 1:1":"TECHNINIS VAIZDAS: KAIRĖ · MASTELIS 1:1","VISTA TÉCNICA: RIGHT · ESCALA 1:1":"TECHNINIS VAIZDAS: DEŠINĖ · MASTELIS 1:1","Almacenamiento":"Saugykla","Audio":"Garsas","Carga / Datos":"Įkrovimas / duomenys","Conectividad Trasera":"Galinis ryšys","Conectividad":"Ryšys","Datos / Vídeo":"Duomenys / vaizdas","Datos":"Duomenys","Docking":"Prijungimo stotelė","Empresa / Oficina":"Įmonė / biuras","Energía":"Maitinimas","Gaming / Creadores":"Žaidimai / kūrėjai","Gaming Extremo":"Ekstremalūs žaidimai","Gaming Ligero":"Lengvi žaidimai","Memoria RAM":"RAM atmintis","Multifunción":"Daugiafunkcis","Multimedia":"Multimedija","Periféricos":"Periferija","Privacidad":"Privatumas","Red Corporativa":"Įmonės tinklas","Red":"Tinklas","Refrigeración":"Aušinimas","Seguridad Física":"Fizinė sauga","Seguridad":"Sauga","Ultrabook / Estudiantes":"Ultrabook / studentai","Vídeo / Datos":"Vaizdas / duomenys","Vídeo":"Vaizdas"},"r":[["Número (\\d+)","Numeris $1"],["¡Felicidades (.*?) ?!","Sveikiname, $1!"],["(.+) — Haz clic sobre su ubicación exacta en el esquema\\.","$1 — Spustelėk tikslią jo vietą schemoje."],["Pista técnica: (.+)","Techninė užuomina: {1}"],["¡Correcto! \\+(\\d+) pts","Teisingai! +$1 tšk."],["Incorrecto · Era: (.+)","Klaida · Buvo: {1}"]]},
    lv: {"t":{"Tiempo por etiqueta:":"Laiks uz etiķeti:","Tiempo por elemento:":"Laiks uz elementu:","Tiempo por componente:":"Laiks uz komponentu:","Tiempo:":"Laiks:","Sin tiempo":"Bez ierobežojuma","⏱ Sin tiempo":"⏱ Bez ierobežojuma","⏱ ¡Tiempo agotado!":"⏱ Laiks beidzies!","▶ Cómo se juega":"▶ Kā spēlēt","Tiempo restante para colocar la siguiente etiqueta":"Atlikušais laiks nākamās etiķetes novietošanai","Tiempo restante para localizar el elemento":"Atlikušais laiks elementa atrašanai","Tiempo restante para localizar el componente":"Atlikušais laiks komponenta atrašanai","Nivel de tiempo":"Laika līmenis","Vídeo: cómo se juega":"Video: kā spēlēt","Cerrar":"Aizvērt","Pantalla completa":"Pilnekrāns","Siguiente":"Tālāk","Reiniciar":"Sākt no jauna","Participante":"Dalībnieks","Participante:":"Dalībnieks:","Cargando por Favor Espere...":"Ielādē, lūdzu, uzgaidiet...","Sitio Web diseñado por Henry Gutierrez":"Vietni izstrādāja Henry Gutierrez","Explorador de Portátiles 2026 - Edición PcComponentes":"Klēpjdatoru pētnieks 2026 - PcComponentes izdevums","Explorador de Portátiles 2026":"Klēpjdatoru pētnieks 2026","Top Valorados PcComponentes · Entrenador de Conectores y Arquitectura":"PcComponentes augstāk novērtētie · Savienotāju un arhitektūras treneris","Equipo:":"Klēpjdators:","Modo Estudio":"Mācību režīms","Modo Desafío":"Izaicinājuma režīms","Desafío Mixto":"Jaukts izaicinājums","Lateral Izquierdo":"Kreisā puse","Lateral Derecho / Trasero":"Labā puse / aizmugure","Interior (Placa / Chasis)":"Iekšpuse (plate / korpuss)","Puntos:":"Punkti:","Racha:":"Sērija:","Vidas:":"Dzīvības:","LOCALIZA EL ELEMENTO:":"ATRODI ELEMENTU:","FICHA DE INSPECCIÓN":"PĀRBAUDES KARTE","Selecciona un conector o componente":"Izvēlies savienotāju vai komponentu","Haz clic en cualquier punto numerado del esquema o en la lista inferior para inspeccionar su estándar y función técnica.":"Noklikšķini uz numurēta punkta shēmā vai sarakstā zemāk, lai redzētu standartu un tehnisko funkciju.","Elementos en esta vista (":"Elementi šajā skatā (","RESULTADO DE CERTIFICACIÓN":"SERTIFIKĀCIJAS REZULTĀTS","Técnico Hardware Junior":"Jaunākais aparatūras tehniķis","Aciertos:":"Pareizi:","Fallos:":"Kļūdas:","Precisión:":"Precizitāte:","Repetir Evaluación":"Atkārtot vērtēšanu","Activar/Desactivar sonido":"Skaņa iesl./izsl.","¿Cómo se denomina el elemento resaltado en naranja?":"Kā sauc oranžā krāsā izcelto elementu?","Aprendiz de Taller":"Darbnīcas māceklis","Repasa las vistas laterales e internas en Modo Estudio para memorizar cada interfaz.":"Pārskati sānu un iekšējos skatus mācību režīmā, lai iegaumētu katru saskarni.","Ingeniero Certificado PcComponentes 2026":"PcComponentes 2026 sertificēts inženieris","Dominio sobresaliente de conectividad externa, estándares de transferencia y arquitectura interna.":"Izcila ārējās savienojamības, pārraides standartu un iekšējās arhitektūras pārzināšana.","Técnico Especialista en Portátiles":"Klēpjdatoru speciālists tehniķis","Buen conocimiento general de I/O y componentes internos, con margen para perfeccionar detalles.":"Labas vispārējās zināšanas par I/O un iekšējiem komponentiem, detaļās vēl var pilnveidoties.","Categoría":"Kategorija","Estándar / Especificación":"Standarts / specifikācija","Función Técnica":"Tehniskā funkcija","💡 Consejo Técnico:":"💡 Tehnisks padoms:","ARQUITECTURA INTERNA · TAPA INFERIOR RETIRADA":"IEKŠĒJĀ ARHITEKTŪRA · APAKŠĒJAIS VĀKS NOŅEMTS","VISTA TÉCNICA: LEFT · ESCALA 1:1":"TEHNISKAIS SKATS: KREISĀ · MĒROGS 1:1","VISTA TÉCNICA: RIGHT · ESCALA 1:1":"TEHNISKAIS SKATS: LABĀ · MĒROGS 1:1","Almacenamiento":"Krātuve","Carga / Datos":"Uzlāde / dati","Conectividad Trasera":"Aizmugurējā savienojamība","Conectividad":"Savienojamība","Datos / Vídeo":"Dati / video","Datos":"Dati","Docking":"Dokstacija","Empresa / Oficina":"Uzņēmums / birojs","Energía":"Barošana","Gaming / Creadores":"Spēles / satura veidotāji","Gaming Extremo":"Ekstrēmas spēles","Gaming Ligero":"Vieglas spēles","Memoria RAM":"RAM atmiņa","Multifunción":"Daudzfunkcionāls","Multimedia":"Multivide","Periféricos":"Perifērija","Privacidad":"Privātums","Red Corporativa":"Uzņēmuma tīkls","Red":"Tīkls","Refrigeración":"Dzesēšana","Seguridad Física":"Fiziskā drošība","Seguridad":"Drošība","Ultrabook / Estudiantes":"Ultrabuks / studenti"},"r":[["Número (\\d+)","Numurs $1"],["¡Felicidades (.*?) ?!","Apsveicam, $1!"],["(.+) — Haz clic sobre su ubicación exacta en el esquema\\.","$1 — Noklikšķini uz precīzās vietas shēmā."],["Pista técnica: (.+)","Tehnisks mājiens: {1}"],["¡Correcto! \\+(\\d+) pts","Pareizi! +$1 p."],["Incorrecto · Era: (.+)","Nepareizi · Bija: {1}"]]},
    mt: {"t":{"Tiempo por etiqueta:":"Ħin għal kull tikketta:","Tiempo por elemento:":"Ħin għal kull element:","Tiempo por componente:":"Ħin għal kull komponent:","Tiempo:":"Ħin:","Sin tiempo":"Bla limitu","⏱ Sin tiempo":"⏱ Bla limitu","⏱ ¡Tiempo agotado!":"⏱ Il-ħin spiċċa!","▶ Cómo se juega":"▶ Kif tilgħab","Tiempo restante para colocar la siguiente etiqueta":"Ħin li fadal biex tpoġġi t-tikketta li jmiss","Tiempo restante para localizar el elemento":"Ħin li fadal biex issib l-element","Tiempo restante para localizar el componente":"Ħin li fadal biex issib il-komponent","Nivel de tiempo":"Livell tal-ħin","Vídeo: cómo se juega":"Vidjo: kif tilgħab","Cerrar":"Agħlaq","Pantalla completa":"Skrin sħiħ","Siguiente":"Li jmiss","Reiniciar":"Erġa' ibda","Participante":"Parteċipant","Participante:":"Parteċipant:","Cargando por Favor Espere...":"Qed jillowdja, stenna...","Sitio Web diseñado por Henry Gutierrez":"Sit web iddisinjat minn Henry Gutierrez","Explorador de Portátiles 2026 - Edición PcComponentes":"Esploratur tal-laptops 2026 - Edizzjoni PcComponentes","Explorador de Portátiles 2026":"Esploratur tal-laptops 2026","Top Valorados PcComponentes · Entrenador de Conectores y Arquitectura":"L-aħjar ivvalutati f'PcComponentes · Trejner tal-konnetturi u l-arkitettura","Modo Estudio":"Modalità ta' studju","Modo Desafío":"Modalità ta' sfida","Desafío Mixto":"Sfida mħallta","Lateral Izquierdo":"Naħa tax-xellug","Lateral Derecho / Trasero":"Naħa tal-lemin / wara","Interior (Placa / Chasis)":"Ġewwa (bord / kaxxa)","Puntos:":"Punti:","Racha:":"Sensiela:","Vidas:":"Ħajjiet:","LOCALIZA EL ELEMENTO:":"SIB L-ELEMENT:","FICHA DE INSPECCIÓN":"SKEDA TA' SPEZZJONI","Selecciona un conector o componente":"Agħżel konnettur jew komponent","Haz clic en cualquier punto numerado del esquema o en la lista inferior para inspeccionar su estándar y función técnica.":"Ikklikkja fuq punt innumerat fl-iskema jew fil-lista t'hawn taħt biex tara l-istandard u l-funzjoni teknika.","Elementos en esta vista (":"Elementi f'din il-veduta (","RESULTADO DE CERTIFICACIÓN":"RIŻULTAT TAĊ-ĊERTIFIKAZZJONI","Técnico Hardware Junior":"Tekniku tal-hardware junior","Aciertos:":"Tajbin:","Fallos:":"Żbalji:","Precisión:":"Preċiżjoni:","Repetir Evaluación":"Erġa' agħmel il-valutazzjoni","Activar/Desactivar sonido":"Ħoss mixgħul/mitfi","¿Cómo se denomina el elemento resaltado en naranja?":"X'jismu l-element enfasizzat bl-oranġjo?","Aprendiz de Taller":"Apprendist tal-workshop","Repasa las vistas laterales e internas en Modo Estudio para memorizar cada interfaz.":"Irrevedi l-vedute tal-ġenb u ta' ġewwa fil-modalità ta' studju biex tiftakar kull interfaċċja.","Ingeniero Certificado PcComponentes 2026":"Inġinier iċċertifikat PcComponentes 2026","Dominio sobresaliente de conectividad externa, estándares de transferencia y arquitectura interna.":"Ħakma eċċellenti tal-konnettività esterna, l-istandards tat-trasferiment u l-arkitettura interna.","Técnico Especialista en Portátiles":"Tekniku speċjalista fil-laptops","Buen conocimiento general de I/O y componentes internos, con margen para perfeccionar detalles.":"Għarfien ġenerali tajjeb tal-I/O u l-komponenti interni, b'lok għal titjib fid-dettalji.","Categoría":"Kategorija","Estándar / Especificación":"Standard / speċifikazzjoni","Función Técnica":"Funzjoni teknika","💡 Consejo Técnico:":"💡 Parir tekniku:","ARQUITECTURA INTERNA · TAPA INFERIOR RETIRADA":"ARKITETTURA INTERNA · GĦATU T'ISFEL MNEĦĦI","VISTA TÉCNICA: LEFT · ESCALA 1:1":"VEDUTA TEKNIKA: XELLUG · SKALA 1:1","VISTA TÉCNICA: RIGHT · ESCALA 1:1":"VEDUTA TEKNIKA: LEMIN · SKALA 1:1","Almacenamiento":"Ħżin","Audio":"Awdjo","Carga / Datos":"Iċċarġjar / data","Conectividad Trasera":"Konnettività ta' wara","Conectividad":"Konnettività","Datos / Vídeo":"Data / vidjo","Docking":"Dokkjar","Empresa / Oficina":"Negozju / uffiċċju","Energía":"Enerġija","Gaming / Creadores":"Gaming / kreaturi","Gaming Extremo":"Gaming estrem","Gaming Ligero":"Gaming ħafif","Memoria RAM":"Memorja RAM","Multifunción":"Multifunzjonali","Multimedia":"Multimedja","Periféricos":"Periferali","Privacidad":"Privatezza","Red Corporativa":"Netwerk korporattiv","Red":"Netwerk","Refrigeración":"Tkessiħ","Seguridad Física":"Sigurtà fiżika","Seguridad":"Sigurtà","Ultrabook / Estudiantes":"Ultrabook / studenti","Vídeo / Datos":"Vidjo / data","Vídeo":"Vidjo"},"r":[["Número (\\d+)","Numru $1"],["¡Felicidades (.*?) ?!","Prosit, $1!"],["(.+) — Haz clic sobre su ubicación exacta en el esquema\\.","$1 — Ikklikkja fuq il-post eżatt tiegħu fl-iskema."],["Pista técnica: (.+)","Ħjiel tekniku: {1}"],["¡Correcto! \\+(\\d+) pts","Tajjeb! +$1 pt"],["Incorrecto · Era: (.+)","Ħażin · Kien: {1}"]]},
    nl: {"t":{"Tiempo por etiqueta:":"Tijd per label:","Tiempo por elemento:":"Tijd per element:","Tiempo por componente:":"Tijd per component:","Tiempo:":"Tijd:","Sin tiempo":"Geen limiet","⏱ Sin tiempo":"⏱ Geen limiet","⏱ ¡Tiempo agotado!":"⏱ De tijd is om!","▶ Cómo se juega":"▶ Zo speel je","Tiempo restante para colocar la siguiente etiqueta":"Resterende tijd om het volgende label te plaatsen","Tiempo restante para localizar el elemento":"Resterende tijd om het element te vinden","Tiempo restante para localizar el componente":"Resterende tijd om het component te vinden","Nivel de tiempo":"Tijdsniveau","Vídeo: cómo se juega":"Video: zo speel je","Cerrar":"Sluiten","Pantalla completa":"Volledig scherm","Siguiente":"Volgende","Reiniciar":"Opnieuw beginnen","Participante":"Deelnemer","Participante:":"Deelnemer:","Cargando por Favor Espere...":"Laden, even geduld...","Sitio Web diseñado por Henry Gutierrez":"Website ontworpen door Henry Gutierrez","Explorador de Portátiles 2026 - Edición PcComponentes":"Laptopverkenner 2026 - PcComponentes-editie","Explorador de Portátiles 2026":"Laptopverkenner 2026","Top Valorados PcComponentes · Entrenador de Conectores y Arquitectura":"Best beoordeeld bij PcComponentes · Trainer voor aansluitingen en architectuur","Modo Estudio":"Studiemodus","Modo Desafío":"Uitdagingsmodus","Desafío Mixto":"Gemengde uitdaging","Lateral Izquierdo":"Linkerzijde","Lateral Derecho / Trasero":"Rechterzijde / achterkant","Interior (Placa / Chasis)":"Binnenkant (bord / behuizing)","Puntos:":"Punten:","Racha:":"Reeks:","Vidas:":"Levens:","LOCALIZA EL ELEMENTO:":"ZOEK HET ELEMENT:","FICHA DE INSPECCIÓN":"INSPECTIEKAART","Selecciona un conector o componente":"Kies een aansluiting of component","Haz clic en cualquier punto numerado del esquema o en la lista inferior para inspeccionar su estándar y función técnica.":"Klik op een genummerd punt in het schema of in de lijst hieronder om de standaard en technische functie te zien.","Elementos en esta vista (":"Elementen in deze weergave (","RESULTADO DE CERTIFICACIÓN":"CERTIFICERINGSRESULTAAT","Técnico Hardware Junior":"Junior hardwaretechnicus","Aciertos:":"Goed:","Fallos:":"Fout:","Precisión:":"Nauwkeurigheid:","Repetir Evaluación":"Beoordeling herhalen","Activar/Desactivar sonido":"Geluid aan/uit","¿Cómo se denomina el elemento resaltado en naranja?":"Hoe heet het oranje gemarkeerde element?","Aprendiz de Taller":"Werkplaatsleerling","Repasa las vistas laterales e internas en Modo Estudio para memorizar cada interfaz.":"Bekijk de zij- en binnenaanzichten in de studiemodus om elke interface te onthouden.","Ingeniero Certificado PcComponentes 2026":"Gecertificeerd ingenieur PcComponentes 2026","Dominio sobresaliente de conectividad externa, estándares de transferencia y arquitectura interna.":"Uitstekende beheersing van externe connectiviteit, overdrachtsstandaarden en interne architectuur.","Técnico Especialista en Portátiles":"Laptoptechnicus specialist","Buen conocimiento general de I/O y componentes internos, con margen para perfeccionar detalles.":"Goede algemene kennis van I/O en interne componenten, met ruimte om details te verfijnen.","Categoría":"Categorie","Estándar / Especificación":"Standaard / specificatie","Función Técnica":"Technische functie","💡 Consejo Técnico:":"💡 Technische tip:","ARQUITECTURA INTERNA · TAPA INFERIOR RETIRADA":"INTERNE ARCHITECTUUR · ONDERKLEP VERWIJDERD","VISTA TÉCNICA: LEFT · ESCALA 1:1":"TECHNISCH AANZICHT: LINKS · SCHAAL 1:1","VISTA TÉCNICA: RIGHT · ESCALA 1:1":"TECHNISCH AANZICHT: RECHTS · SCHAAL 1:1","Almacenamiento":"Opslag","Carga / Datos":"Opladen / data","Conectividad Trasera":"Connectiviteit achter","Conectividad":"Connectiviteit","Empresa / Oficina":"Zakelijk / kantoor","Energía":"Voeding","Gaming Ligero":"Lichte gaming","Memoria RAM":"RAM-geheugen","Multifunción":"Multifunctioneel","Periféricos":"Randapparatuur","Red Corporativa":"Bedrijfsnetwerk","Red":"Netwerk","Refrigeración":"Koeling","Seguridad Física":"Fysieke beveiliging","Seguridad":"Beveiliging","Ultrabook / Estudiantes":"Ultrabook / studenten"},"r":[["Número (\\d+)","Nummer $1"],["¡Felicidades (.*?) ?!","Gefeliciteerd, $1!"],["(.+) — Haz clic sobre su ubicación exacta en el esquema\\.","$1 — Klik op de exacte plek in het schema."],["Pista técnica: (.+)","Technische hint: {1}"],["¡Correcto! \\+(\\d+) pts","Goed! +$1 pnt"],["Incorrecto · Era: (.+)","Fout · Het was: {1}"]]},
    pl: {"t":{"Tiempo por etiqueta:":"Czas na etykietę:","Tiempo por elemento:":"Czas na element:","Tiempo por componente:":"Czas na podzespół:","Tiempo:":"Czas:","Sin tiempo":"Bez limitu","⏱ Sin tiempo":"⏱ Bez limitu","⏱ ¡Tiempo agotado!":"⏱ Koniec czasu!","▶ Cómo se juega":"▶ Jak grać","Tiempo restante para colocar la siguiente etiqueta":"Czas pozostały na umieszczenie następnej etykiety","Tiempo restante para localizar el elemento":"Czas pozostały na znalezienie elementu","Tiempo restante para localizar el componente":"Czas pozostały na znalezienie podzespołu","Nivel de tiempo":"Poziom czasu","Vídeo: cómo se juega":"Wideo: jak grać","Cerrar":"Zamknij","Pantalla completa":"Pełny ekran","Siguiente":"Dalej","Reiniciar":"Zacznij od nowa","Participante":"Uczestnik","Participante:":"Uczestnik:","Cargando por Favor Espere...":"Ładowanie, proszę czekać...","Sitio Web diseñado por Henry Gutierrez":"Strona zaprojektowana przez Henry'ego Gutierreza","Explorador de Portátiles 2026 - Edición PcComponentes":"Eksplorator laptopów 2026 - Edycja PcComponentes","Explorador de Portátiles 2026":"Eksplorator laptopów 2026","Top Valorados PcComponentes · Entrenador de Conectores y Arquitectura":"Najwyżej oceniane w PcComponentes · Trener złączy i architektury","Modo Estudio":"Tryb nauki","Modo Desafío":"Tryb wyzwania","Desafío Mixto":"Wyzwanie mieszane","Lateral Izquierdo":"Lewy bok","Lateral Derecho / Trasero":"Prawy bok / tył","Interior (Placa / Chasis)":"Wnętrze (płyta / obudowa)","Puntos:":"Punkty:","Racha:":"Seria:","Vidas:":"Życia:","LOCALIZA EL ELEMENTO:":"ZNAJDŹ ELEMENT:","FICHA DE INSPECCIÓN":"KARTA INSPEKCJI","Selecciona un conector o componente":"Wybierz złącze lub podzespół","Haz clic en cualquier punto numerado del esquema o en la lista inferior para inspeccionar su estándar y función técnica.":"Kliknij numerowany punkt na schemacie lub na liście poniżej, aby zobaczyć standard i funkcję techniczną.","Elementos en esta vista (":"Elementy w tym widoku (","RESULTADO DE CERTIFICACIÓN":"WYNIK CERTYFIKACJI","Técnico Hardware Junior":"Młodszy technik sprzętu","Aciertos:":"Trafienia:","Fallos:":"Błędy:","Precisión:":"Dokładność:","Repetir Evaluación":"Powtórz ocenę","Activar/Desactivar sonido":"Dźwięk wł./wył.","¿Cómo se denomina el elemento resaltado en naranja?":"Jak nazywa się element podświetlony na pomarańczowo?","Aprendiz de Taller":"Praktykant warsztatu","Repasa las vistas laterales e internas en Modo Estudio para memorizar cada interfaz.":"Przejrzyj widoki boczne i wewnętrzne w trybie nauki, aby zapamiętać każdy interfejs.","Ingeniero Certificado PcComponentes 2026":"Certyfikowany inżynier PcComponentes 2026","Dominio sobresaliente de conectividad externa, estándares de transferencia y arquitectura interna.":"Doskonałe opanowanie łączności zewnętrznej, standardów transmisji i architektury wewnętrznej.","Técnico Especialista en Portátiles":"Technik specjalista od laptopów","Buen conocimiento general de I/O y componentes internos, con margen para perfeccionar detalles.":"Dobra ogólna wiedza o we/wy i podzespołach wewnętrznych, z miejscem na dopracowanie szczegółów.","Categoría":"Kategoria","Estándar / Especificación":"Standard / specyfikacja","Función Técnica":"Funkcja techniczna","💡 Consejo Técnico:":"💡 Wskazówka techniczna:","ARQUITECTURA INTERNA · TAPA INFERIOR RETIRADA":"ARCHITEKTURA WEWNĘTRZNA · DOLNA POKRYWA ZDJĘTA","VISTA TÉCNICA: LEFT · ESCALA 1:1":"WIDOK TECHNICZNY: LEWY · SKALA 1:1","VISTA TÉCNICA: RIGHT · ESCALA 1:1":"WIDOK TECHNICZNY: PRAWY · SKALA 1:1","Almacenamiento":"Pamięć masowa","Carga / Datos":"Ładowanie / dane","Conectividad Trasera":"Łączność z tyłu","Conectividad":"Łączność","Datos / Vídeo":"Dane / wideo","Datos":"Dane","Docking":"Stacja dokująca","Empresa / Oficina":"Firma / biuro","Energía":"Zasilanie","Gaming / Creadores":"Gaming / twórcy","Gaming Extremo":"Gaming ekstremalny","Gaming Ligero":"Lekki gaming","Memoria RAM":"Pamięć RAM","Multifunción":"Wielofunkcyjne","Periféricos":"Urządzenia peryferyjne","Privacidad":"Prywatność","Red Corporativa":"Sieć firmowa","Red":"Sieć","Refrigeración":"Chłodzenie","Seguridad Física":"Zabezpieczenie fizyczne","Seguridad":"Bezpieczeństwo","Ultrabook / Estudiantes":"Ultrabook / studenci","Vídeo / Datos":"Wideo / dane","Vídeo":"Wideo"},"r":[["Número (\\d+)","Numer $1"],["¡Felicidades (.*?) ?!","Gratulacje, $1!"],["(.+) — Haz clic sobre su ubicación exacta en el esquema\\.","$1 — Kliknij dokładne miejsce na schemacie."],["Pista técnica: (.+)","Podpowiedź techniczna: {1}"],["¡Correcto! \\+(\\d+) pts","Dobrze! +$1 pkt"],["Incorrecto · Era: (.+)","Błąd · To było: {1}"]]},
    pt: {"t":{"Tiempo por etiqueta:":"Tempo por etiqueta:","Tiempo por elemento:":"Tempo por elemento:","Tiempo por componente:":"Tempo por componente:","Tiempo:":"Tempo:","Sin tiempo":"Sem limite","⏱ Sin tiempo":"⏱ Sem limite","⏱ ¡Tiempo agotado!":"⏱ O tempo acabou!","▶ Cómo se juega":"▶ Como se joga","Tiempo restante para colocar la siguiente etiqueta":"Tempo restante para colocar a etiqueta seguinte","Tiempo restante para localizar el elemento":"Tempo restante para encontrar o elemento","Tiempo restante para localizar el componente":"Tempo restante para encontrar o componente","Nivel de tiempo":"Nível de tempo","Vídeo: cómo se juega":"Vídeo: como se joga","Cerrar":"Fechar","Pantalla completa":"Ecrã inteiro","Siguiente":"Seguinte","Reiniciar":"Recomeçar","Participante":"Participante","Participante:":"Participante:","Cargando por Favor Espere...":"A carregar, aguarde...","Sitio Web diseñado por Henry Gutierrez":"Sítio web criado por Henry Gutierrez","Explorador de Portátiles 2026 - Edición PcComponentes":"Explorador de portáteis 2026 - Edição PcComponentes","Explorador de Portátiles 2026":"Explorador de portáteis 2026","Top Valorados PcComponentes · Entrenador de Conectores y Arquitectura":"Mais bem avaliados na PcComponentes · Treinador de conectores e arquitetura","Equipo:":"Portátil:","Modo Estudio":"Modo estudo","Modo Desafío":"Modo desafio","Desafío Mixto":"Desafio misto","Lateral Izquierdo":"Lado esquerdo","Lateral Derecho / Trasero":"Lado direito / traseira","Interior (Placa / Chasis)":"Interior (placa / chassis)","Puntos:":"Pontos:","Racha:":"Sequência:","Vidas:":"Vidas:","LOCALIZA EL ELEMENTO:":"ENCONTRA O ELEMENTO:","FICHA DE INSPECCIÓN":"FICHA DE INSPEÇÃO","Selecciona un conector o componente":"Seleciona um conector ou componente","Haz clic en cualquier punto numerado del esquema o en la lista inferior para inspeccionar su estándar y función técnica.":"Clica num ponto numerado do esquema ou na lista abaixo para ver a norma e a função técnica.","Elementos en esta vista (":"Elementos nesta vista (","RESULTADO DE CERTIFICACIÓN":"RESULTADO DA CERTIFICAÇÃO","Técnico Hardware Junior":"Técnico de hardware júnior","Aciertos:":"Acertos:","Fallos:":"Erros:","Precisión:":"Precisão:","Repetir Evaluación":"Repetir avaliação","Activar/Desactivar sonido":"Ligar/desligar som","¿Cómo se denomina el elemento resaltado en naranja?":"Como se chama o elemento destacado a laranja?","Aprendiz de Taller":"Aprendiz de oficina","Repasa las vistas laterales e internas en Modo Estudio para memorizar cada interfaz.":"Revê as vistas laterais e internas no modo estudo para memorizar cada interface.","Ingeniero Certificado PcComponentes 2026":"Engenheiro certificado PcComponentes 2026","Dominio sobresaliente de conectividad externa, estándares de transferencia y arquitectura interna.":"Domínio excelente da conectividade externa, das normas de transferência e da arquitetura interna.","Técnico Especialista en Portátiles":"Técnico especialista em portáteis","Buen conocimiento general de I/O y componentes internos, con margen para perfeccionar detalles.":"Bom conhecimento geral de E/S e componentes internos, com margem para aperfeiçoar os detalhes.","Categoría":"Categoria","Estándar / Especificación":"Norma / especificação","Función Técnica":"Função técnica","💡 Consejo Técnico:":"💡 Dica técnica:","ARQUITECTURA INTERNA · TAPA INFERIOR RETIRADA":"ARQUITETURA INTERNA · TAMPA INFERIOR REMOVIDA","VISTA TÉCNICA: LEFT · ESCALA 1:1":"VISTA TÉCNICA: ESQUERDA · ESCALA 1:1","VISTA TÉCNICA: RIGHT · ESCALA 1:1":"VISTA TÉCNICA: DIREITA · ESCALA 1:1","Almacenamiento":"Armazenamento","Audio":"Áudio","Carga / Datos":"Carregamento / dados","Conectividad Trasera":"Conectividade traseira","Conectividad":"Conectividade","Datos / Vídeo":"Dados / vídeo","Datos":"Dados","Docking":"Ancoragem","Empresa / Oficina":"Empresa / escritório","Energía":"Energia","Gaming / Creadores":"Gaming / criadores","Gaming Extremo":"Gaming extremo","Gaming Ligero":"Gaming ligeiro","Memoria RAM":"Memória RAM","Multifunción":"Multifunção","Multimedia":"Multimédia","Periféricos":"Periféricos","Privacidad":"Privacidade","Red Corporativa":"Rede empresarial","Red":"Rede","Refrigeración":"Refrigeração","Seguridad Física":"Segurança física","Seguridad":"Segurança","Ultrabook / Estudiantes":"Ultrabook / estudantes","Vídeo / Datos":"Vídeo / dados","Vídeo":"Vídeo"},"r":[["Número (\\d+)","Número $1"],["¡Felicidades (.*?) ?!","Parabéns, $1!"],["(.+) — Haz clic sobre su ubicación exacta en el esquema\\.","$1 — Clica na sua localização exata no esquema."],["Pista técnica: (.+)","Pista técnica: {1}"],["¡Correcto! \\+(\\d+) pts","Correto! +$1 pts"],["Incorrecto · Era: (.+)","Errado · Era: {1}"]]},
    ro: {"t":{"Tiempo por etiqueta:":"Timp per etichetă:","Tiempo por elemento:":"Timp per element:","Tiempo por componente:":"Timp per componentă:","Tiempo:":"Timp:","Sin tiempo":"Fără limită","⏱ Sin tiempo":"⏱ Fără limită","⏱ ¡Tiempo agotado!":"⏱ Timpul a expirat!","▶ Cómo se juega":"▶ Cum se joacă","Tiempo restante para colocar la siguiente etiqueta":"Timp rămas pentru a plasa următoarea etichetă","Tiempo restante para localizar el elemento":"Timp rămas pentru a găsi elementul","Tiempo restante para localizar el componente":"Timp rămas pentru a găsi componenta","Nivel de tiempo":"Nivel de timp","Vídeo: cómo se juega":"Video: cum se joacă","Cerrar":"Închide","Pantalla completa":"Ecran complet","Siguiente":"Înainte","Reiniciar":"Începe din nou","Cargando por Favor Espere...":"Se încarcă, așteptați...","Sitio Web diseñado por Henry Gutierrez":"Site web realizat de Henry Gutierrez","Explorador de Portátiles 2026 - Edición PcComponentes":"Explorator de laptopuri 2026 - Ediția PcComponentes","Explorador de Portátiles 2026":"Explorator de laptopuri 2026","Top Valorados PcComponentes · Entrenador de Conectores y Arquitectura":"Cele mai bine cotate la PcComponentes · Antrenor de conectori și arhitectură","Modo Estudio":"Mod studiu","Modo Desafío":"Mod provocare","Desafío Mixto":"Provocare mixtă","Lateral Izquierdo":"Partea stângă","Lateral Derecho / Trasero":"Partea dreaptă / spate","Interior (Placa / Chasis)":"Interior (placă / carcasă)","Puntos:":"Puncte:","Racha:":"Serie:","Vidas:":"Vieți:","LOCALIZA EL ELEMENTO:":"GĂSEȘTE ELEMENTUL:","FICHA DE INSPECCIÓN":"FIȘĂ DE INSPECȚIE","Selecciona un conector o componente":"Selectează un conector sau o componentă","Haz clic en cualquier punto numerado del esquema o en la lista inferior para inspeccionar su estándar y función técnica.":"Fă clic pe un punct numerotat din schemă sau din lista de mai jos pentru a vedea standardul și funcția tehnică.","Elementos en esta vista (":"Elemente în această vedere (","RESULTADO DE CERTIFICACIÓN":"REZULTATUL CERTIFICĂRII","Técnico Hardware Junior":"Tehnician hardware junior","Aciertos:":"Corecte:","Fallos:":"Greșeli:","Precisión:":"Precizie:","Repetir Evaluación":"Repetă evaluarea","Activar/Desactivar sonido":"Sunet pornit/oprit","¿Cómo se denomina el elemento resaltado en naranja?":"Cum se numește elementul evidențiat cu portocaliu?","Aprendiz de Taller":"Ucenic de atelier","Repasa las vistas laterales e internas en Modo Estudio para memorizar cada interfaz.":"Revezi vederile laterale și interne în modul studiu pentru a memora fiecare interfață.","Ingeniero Certificado PcComponentes 2026":"Inginer certificat PcComponentes 2026","Dominio sobresaliente de conectividad externa, estándares de transferencia y arquitectura interna.":"Stăpânire excelentă a conectivității externe, a standardelor de transfer și a arhitecturii interne.","Técnico Especialista en Portátiles":"Tehnician specialist în laptopuri","Buen conocimiento general de I/O y componentes internos, con margen para perfeccionar detalles.":"Cunoștințe generale bune despre I/O și componente interne, cu loc de perfecționare a detaliilor.","Categoría":"Categorie","Estándar / Especificación":"Standard / specificație","Función Técnica":"Funcție tehnică","💡 Consejo Técnico:":"💡 Sfat tehnic:","ARQUITECTURA INTERNA · TAPA INFERIOR RETIRADA":"ARHITECTURĂ INTERNĂ · CAPAC INFERIOR SCOS","VISTA TÉCNICA: LEFT · ESCALA 1:1":"VEDERE TEHNICĂ: STÂNGA · SCARA 1:1","VISTA TÉCNICA: RIGHT · ESCALA 1:1":"VEDERE TEHNICĂ: DREAPTA · SCARA 1:1","Almacenamiento":"Stocare","Carga / Datos":"Încărcare / date","Conectividad Trasera":"Conectivitate spate","Conectividad":"Conectivitate","Datos / Vídeo":"Date / video","Datos":"Date","Docking":"Andocare","Empresa / Oficina":"Companie / birou","Energía":"Alimentare","Gaming / Creadores":"Gaming / creatori","Gaming Extremo":"Gaming extrem","Gaming Ligero":"Gaming ușor","Memoria RAM":"Memorie RAM","Multifunción":"Multifuncțional","Periféricos":"Periferice","Privacidad":"Confidențialitate","Red Corporativa":"Rețea de companie","Red":"Rețea","Refrigeración":"Răcire","Seguridad Física":"Securitate fizică","Seguridad":"Securitate","Ultrabook / Estudiantes":"Ultrabook / studenți","Vídeo / Datos":"Video / date"},"r":[["Número (\\d+)","Numărul $1"],["¡Felicidades (.*?) ?!","Felicitări, $1!"],["(.+) — Haz clic sobre su ubicación exacta en el esquema\\.","$1 — Fă clic pe locul exact din schemă."],["Pista técnica: (.+)","Indiciu tehnic: {1}"],["¡Correcto! \\+(\\d+) pts","Corect! +$1 pct"],["Incorrecto · Era: (.+)","Greșit · Era: {1}"]]},
    sk: {"t":{"Tiempo por etiqueta:":"Čas na štítok:","Tiempo por elemento:":"Čas na prvok:","Tiempo por componente:":"Čas na súčiastku:","Tiempo:":"Čas:","Sin tiempo":"Bez limitu","⏱ Sin tiempo":"⏱ Bez limitu","⏱ ¡Tiempo agotado!":"⏱ Čas vypršal!","▶ Cómo se juega":"▶ Ako hrať","Tiempo restante para colocar la siguiente etiqueta":"Zostávajúci čas na umiestnenie ďalšieho štítka","Tiempo restante para localizar el elemento":"Zostávajúci čas na nájdenie prvku","Tiempo restante para localizar el componente":"Zostávajúci čas na nájdenie súčiastky","Nivel de tiempo":"Úroveň času","Vídeo: cómo se juega":"Video: ako hrať","Cerrar":"Zavrieť","Pantalla completa":"Celá obrazovka","Siguiente":"Ďalej","Reiniciar":"Začať znova","Participante":"Účastník","Participante:":"Účastník:","Cargando por Favor Espere...":"Načítava sa, čakajte...","Sitio Web diseñado por Henry Gutierrez":"Web navrhol Henry Gutierrez","Explorador de Portátiles 2026 - Edición PcComponentes":"Prieskumník notebookov 2026 - Edícia PcComponentes","Explorador de Portátiles 2026":"Prieskumník notebookov 2026","Top Valorados PcComponentes · Entrenador de Conectores y Arquitectura":"Najlepšie hodnotené v PcComponentes · Trenažér konektorov a architektúry","Equipo:":"Notebook:","Modo Estudio":"Režim štúdia","Modo Desafío":"Režim výzvy","Desafío Mixto":"Zmiešaná výzva","Lateral Izquierdo":"Ľavý bok","Lateral Derecho / Trasero":"Pravý bok / zadná strana","Interior (Placa / Chasis)":"Vnútro (doska / šasi)","Puntos:":"Body:","Racha:":"Séria:","Vidas:":"Životy:","LOCALIZA EL ELEMENTO:":"NÁJDI PRVOK:","FICHA DE INSPECCIÓN":"INŠPEKČNÁ KARTA","Selecciona un conector o componente":"Vyber konektor alebo súčiastku","Haz clic en cualquier punto numerado del esquema o en la lista inferior para inspeccionar su estándar y función técnica.":"Klikni na očíslovaný bod v schéme alebo v zozname nižšie a uvidíš normu a technickú funkciu.","Elementos en esta vista (":"Prvky v tomto pohľade (","RESULTADO DE CERTIFICACIÓN":"VÝSLEDOK CERTIFIKÁCIE","Técnico Hardware Junior":"Junior technik hardvéru","Aciertos:":"Správne:","Fallos:":"Chyby:","Precisión:":"Presnosť:","Repetir Evaluación":"Zopakovať hodnotenie","Activar/Desactivar sonido":"Zvuk zap./vyp.","¿Cómo se denomina el elemento resaltado en naranja?":"Ako sa volá prvok zvýraznený oranžovou?","Aprendiz de Taller":"Učeň dielne","Repasa las vistas laterales e internas en Modo Estudio para memorizar cada interfaz.":"Prejdi bočné a vnútorné pohľady v režime štúdia a zapamätaj si každé rozhranie.","Ingeniero Certificado PcComponentes 2026":"Certifikovaný inžinier PcComponentes 2026","Dominio sobresaliente de conectividad externa, estándares de transferencia y arquitectura interna.":"Výborné zvládnutie vonkajšej konektivity, prenosových noriem a vnútornej architektúry.","Técnico Especialista en Portátiles":"Technik špecialista na notebooky","Buen conocimiento general de I/O y componentes internos, con margen para perfeccionar detalles.":"Dobré celkové znalosti V/V a vnútorných súčiastok, s priestorom na doladenie detailov.","Categoría":"Kategória","Estándar / Especificación":"Norma / špecifikácia","Función Técnica":"Technická funkcia","💡 Consejo Técnico:":"💡 Technický tip:","ARQUITECTURA INTERNA · TAPA INFERIOR RETIRADA":"VNÚTORNÁ ARCHITEKTÚRA · SPODNÝ KRYT ODSTRÁNENÝ","VISTA TÉCNICA: LEFT · ESCALA 1:1":"TECHNICKÝ POHĽAD: ĽAVÝ · MIERKA 1:1","VISTA TÉCNICA: RIGHT · ESCALA 1:1":"TECHNICKÝ POHĽAD: PRAVÝ · MIERKA 1:1","Almacenamiento":"Úložisko","Audio":"Zvuk","Carga / Datos":"Nabíjanie / dáta","Conectividad Trasera":"Zadná konektivita","Conectividad":"Konektivita","Datos / Vídeo":"Dáta / video","Datos":"Dáta","Docking":"Dokovanie","Empresa / Oficina":"Firma / kancelária","Energía":"Napájanie","Gaming / Creadores":"Hranie / tvorcovia","Gaming Extremo":"Extrémne hranie","Gaming Ligero":"Ľahké hranie","Memoria RAM":"Pamäť RAM","Multifunción":"Multifunkčné","Multimedia":"Multimédiá","Periféricos":"Periférie","Privacidad":"Súkromie","Red Corporativa":"Firemná sieť","Red":"Sieť","Refrigeración":"Chladenie","Seguridad Física":"Fyzické zabezpečenie","Seguridad":"Zabezpečenie","Ultrabook / Estudiantes":"Ultrabook / študenti","Vídeo / Datos":"Video / dáta"},"r":[["Número (\\d+)","Číslo $1"],["¡Felicidades (.*?) ?!","Gratulujeme, $1!"],["(.+) — Haz clic sobre su ubicación exacta en el esquema\\.","$1 — Klikni na presné miesto v schéme."],["Pista técnica: (.+)","Technická nápoveda: {1}"],["¡Correcto! \\+(\\d+) pts","Správne! +$1 b"],["Incorrecto · Era: (.+)","Chyba · Bolo to: {1}"]]},
    sl: {"t":{"Tiempo por etiqueta:":"Čas na oznako:","Tiempo por elemento:":"Čas na element:","Tiempo por componente:":"Čas na komponento:","Tiempo:":"Čas:","Sin tiempo":"Brez omejitve","⏱ Sin tiempo":"⏱ Brez omejitve","⏱ ¡Tiempo agotado!":"⏱ Čas je potekel!","▶ Cómo se juega":"▶ Kako igrati","Tiempo restante para colocar la siguiente etiqueta":"Preostali čas za postavitev naslednje oznake","Tiempo restante para localizar el elemento":"Preostali čas za iskanje elementa","Tiempo restante para localizar el componente":"Preostali čas za iskanje komponente","Nivel de tiempo":"Raven časa","Vídeo: cómo se juega":"Video: kako igrati","Cerrar":"Zapri","Pantalla completa":"Celozaslonski način","Siguiente":"Naprej","Reiniciar":"Začni znova","Participante":"Udeleženec","Participante:":"Udeleženec:","Cargando por Favor Espere...":"Nalaganje, počakajte...","Sitio Web diseñado por Henry Gutierrez":"Spletno stran je oblikoval Henry Gutierrez","Explorador de Portátiles 2026 - Edición PcComponentes":"Raziskovalec prenosnikov 2026 - Izdaja PcComponentes","Explorador de Portátiles 2026":"Raziskovalec prenosnikov 2026","Top Valorados PcComponentes · Entrenador de Conectores y Arquitectura":"Najbolje ocenjeni pri PcComponentes · Trener priključkov in arhitekture","Equipo:":"Prenosnik:","Modo Estudio":"Način učenja","Modo Desafío":"Način izziva","Desafío Mixto":"Mešani izziv","Lateral Izquierdo":"Leva stran","Lateral Derecho / Trasero":"Desna stran / zadaj","Interior (Placa / Chasis)":"Notranjost (plošča / ohišje)","Puntos:":"Točke:","Racha:":"Niz:","Vidas:":"Življenja:","LOCALIZA EL ELEMENTO:":"POIŠČI ELEMENT:","FICHA DE INSPECCIÓN":"KARTICA PREGLEDA","Selecciona un conector o componente":"Izberi priključek ali komponento","Haz clic en cualquier punto numerado del esquema o en la lista inferior para inspeccionar su estándar y función técnica.":"Klikni oštevilčeno točko v shemi ali na seznamu spodaj, da vidiš standard in tehnično funkcijo.","Elementos en esta vista (":"Elementi v tem pogledu (","RESULTADO DE CERTIFICACIÓN":"REZULTAT CERTIFICIRANJA","Técnico Hardware Junior":"Mlajši tehnik za strojno opremo","Aciertos:":"Pravilno:","Fallos:":"Napake:","Precisión:":"Natančnost:","Repetir Evaluación":"Ponovi oceno","Activar/Desactivar sonido":"Zvok vklop/izklop","¿Cómo se denomina el elemento resaltado en naranja?":"Kako se imenuje element, označen z oranžno?","Aprendiz de Taller":"Vajenec v delavnici","Repasa las vistas laterales e internas en Modo Estudio para memorizar cada interfaz.":"Preglej stranske in notranje poglede v načinu učenja, da si zapomniš vsak vmesnik.","Ingeniero Certificado PcComponentes 2026":"Certificirani inženir PcComponentes 2026","Dominio sobresaliente de conectividad externa, estándares de transferencia y arquitectura interna.":"Odlično obvladovanje zunanje povezljivosti, standardov prenosa in notranje arhitekture.","Técnico Especialista en Portátiles":"Tehnik, specialist za prenosnike","Buen conocimiento general de I/O y componentes internos, con margen para perfeccionar detalles.":"Dobro splošno znanje o V/I in notranjih komponentah, s prostorom za izpopolnitev podrobnosti.","Categoría":"Kategorija","Estándar / Especificación":"Standard / specifikacija","Función Técnica":"Tehnična funkcija","💡 Consejo Técnico:":"💡 Tehnični nasvet:","ARQUITECTURA INTERNA · TAPA INFERIOR RETIRADA":"NOTRANJA ARHITEKTURA · SPODNJI POKROV ODSTRANJEN","VISTA TÉCNICA: LEFT · ESCALA 1:1":"TEHNIČNI POGLED: LEVO · MERILO 1:1","VISTA TÉCNICA: RIGHT · ESCALA 1:1":"TEHNIČNI POGLED: DESNO · MERILO 1:1","Almacenamiento":"Shranjevanje","Audio":"Zvok","Carga / Datos":"Polnjenje / podatki","Conectividad Trasera":"Povezljivost zadaj","Conectividad":"Povezljivost","Datos / Vídeo":"Podatki / video","Datos":"Podatki","Docking":"Priklopna postaja","Empresa / Oficina":"Podjetje / pisarna","Energía":"Napajanje","Gaming / Creadores":"Igre / ustvarjalci","Gaming Extremo":"Ekstremno igranje","Gaming Ligero":"Lahko igranje","Memoria RAM":"Pomnilnik RAM","Multifunción":"Večnamensko","Multimedia":"Večpredstavnost","Periféricos":"Zunanje naprave","Privacidad":"Zasebnost","Red Corporativa":"Poslovno omrežje","Red":"Omrežje","Refrigeración":"Hlajenje","Seguridad Física":"Fizična varnost","Seguridad":"Varnost","Ultrabook / Estudiantes":"Ultrabook / študenti","Vídeo / Datos":"Video / podatki"},"r":[["Número (\\d+)","Številka $1"],["¡Felicidades (.*?) ?!","Čestitke, $1!"],["(.+) — Haz clic sobre su ubicación exacta en el esquema\\.","$1 — Klikni točno mesto v shemi."],["Pista técnica: (.+)","Tehnični namig: {1}"],["¡Correcto! \\+(\\d+) pts","Pravilno! +$1 t"],["Incorrecto · Era: (.+)","Napaka · Bilo je: {1}"]]},
    sv: {"t":{"Tiempo por etiqueta:":"Tid per etikett:","Tiempo por elemento:":"Tid per element:","Tiempo por componente:":"Tid per komponent:","Tiempo:":"Tid:","Sin tiempo":"Ingen gräns","⏱ Sin tiempo":"⏱ Ingen gräns","⏱ ¡Tiempo agotado!":"⏱ Tiden är ute!","▶ Cómo se juega":"▶ Så spelar du","Tiempo restante para colocar la siguiente etiqueta":"Tid kvar att placera nästa etikett","Tiempo restante para localizar el elemento":"Tid kvar att hitta elementet","Tiempo restante para localizar el componente":"Tid kvar att hitta komponenten","Nivel de tiempo":"Tidsnivå","Vídeo: cómo se juega":"Video: så spelar du","Cerrar":"Stäng","Pantalla completa":"Helskärm","Siguiente":"Nästa","Reiniciar":"Börja om","Participante":"Deltagare","Participante:":"Deltagare:","Cargando por Favor Espere...":"Laddar, vänta...","Sitio Web diseñado por Henry Gutierrez":"Webbplats skapad av Henry Gutierrez","Explorador de Portátiles 2026 - Edición PcComponentes":"Utforskare för bärbara datorer 2026 - PcComponentes-utgåva","Explorador de Portátiles 2026":"Utforskare för bärbara datorer 2026","Top Valorados PcComponentes · Entrenador de Conectores y Arquitectura":"Bäst betygsatta hos PcComponentes · Tränare för kontakter och arkitektur","Equipo:":"Bärbar dator:","Modo Estudio":"Studieläge","Modo Desafío":"Utmaningsläge","Desafío Mixto":"Blandad utmaning","Lateral Izquierdo":"Vänster sida","Lateral Derecho / Trasero":"Höger sida / baksida","Interior (Placa / Chasis)":"Insida (kort / chassi)","Puntos:":"Poäng:","Racha:":"Svit:","Vidas:":"Liv:","LOCALIZA EL ELEMENTO:":"HITTA ELEMENTET:","FICHA DE INSPECCIÓN":"INSPEKTIONSKORT","Selecciona un conector o componente":"Välj en kontakt eller komponent","Haz clic en cualquier punto numerado del esquema o en la lista inferior para inspeccionar su estándar y función técnica.":"Klicka på en numrerad punkt i schemat eller i listan nedan för att se standard och teknisk funktion.","Elementos en esta vista (":"Element i denna vy (","RESULTADO DE CERTIFICACIÓN":"CERTIFIERINGSRESULTAT","Técnico Hardware Junior":"Junior hårdvarutekniker","Aciertos:":"Rätt:","Fallos:":"Fel:","Precisión:":"Precision:","Repetir Evaluación":"Gör om bedömningen","Activar/Desactivar sonido":"Ljud på/av","¿Cómo se denomina el elemento resaltado en naranja?":"Vad heter elementet markerat i orange?","Aprendiz de Taller":"Verkstadslärling","Repasa las vistas laterales e internas en Modo Estudio para memorizar cada interfaz.":"Gå igenom sido- och innervyerna i studieläget för att memorera varje gränssnitt.","Ingeniero Certificado PcComponentes 2026":"Certifierad ingenjör PcComponentes 2026","Dominio sobresaliente de conectividad externa, estándares de transferencia y arquitectura interna.":"Utmärkt behärskning av extern anslutning, överföringsstandarder och intern arkitektur.","Técnico Especialista en Portátiles":"Tekniker specialiserad på bärbara datorer","Buen conocimiento general de I/O y componentes internos, con margen para perfeccionar detalles.":"God allmän kunskap om I/O och interna komponenter, med utrymme att förfina detaljerna.","Categoría":"Kategori","Estándar / Especificación":"Standard / specifikation","Función Técnica":"Teknisk funktion","💡 Consejo Técnico:":"💡 Tekniskt tips:","ARQUITECTURA INTERNA · TAPA INFERIOR RETIRADA":"INTERN ARKITEKTUR · UNDRE LOCK BORTTAGET","VISTA TÉCNICA: LEFT · ESCALA 1:1":"TEKNISK VY: VÄNSTER · SKALA 1:1","VISTA TÉCNICA: RIGHT · ESCALA 1:1":"TEKNISK VY: HÖGER · SKALA 1:1","Almacenamiento":"Lagring","Audio":"Ljud","Carga / Datos":"Laddning / data","Conectividad Trasera":"Anslutning bak","Conectividad":"Anslutning","Docking":"Dockning","Empresa / Oficina":"Företag / kontor","Energía":"Ström","Gaming / Creadores":"Gaming / kreatörer","Gaming Extremo":"Extrem gaming","Gaming Ligero":"Lätt gaming","Memoria RAM":"RAM-minne","Multifunción":"Multifunktion","Periféricos":"Kringutrustning","Privacidad":"Integritet","Red Corporativa":"Företagsnätverk","Red":"Nätverk","Refrigeración":"Kylning","Seguridad Física":"Fysisk säkerhet","Seguridad":"Säkerhet","Ultrabook / Estudiantes":"Ultrabook / studenter"},"r":[["Número (\\d+)","Nummer $1"],["¡Felicidades (.*?) ?!","Grattis, $1!"],["(.+) — Haz clic sobre su ubicación exacta en el esquema\\.","$1 — Klicka på exakt plats i schemat."],["Pista técnica: (.+)","Tekniskt tips: {1}"],["¡Correcto! \\+(\\d+) pts","Rätt! +$1 p"],["Incorrecto · Era: (.+)","Fel · Det var: {1}"]]}
  };
  const PAT = {};
  for (const l in DIC) PAT[l] = (DIC[l].r || []).map(([p, s]) => [new RegExp('^' + p + '$'), s]);
  const norm = s => s.replace(/ /g, ' ').replace(/\s+/g, ' ').trim();
  function trad(s, l = lang) {
    if (l === 'es' || s == null) return s;
    const k = norm(s);
    if (!k) return s;
    let v = DIC[l].t[k];
    if (v == null) {
      for (const [re, tpl] of PAT[l]) {
        const m = k.match(re);
        if (m) { v = tpl.replace(/\{(\d)\}/g, (_, i) => trad(m[i], l)).replace(/\$(\d)/g, (_, i) => m[i]); break; }
      }
    }
    if (v == null) return (l === 'en' || l === 'va') ? s : trad(s, 'en');
    const pre = s.match(/^\s*/)[0], post = s.match(/\s*$/)[0];
    if (/ /.test(s.trim())) v = v.replace(/ /g, ' ');
    return pre + v + post;
  }
  const ATTRS = ['title', 'aria-label', 'placeholder', 'alt'];
  const SALTA = /^(SCRIPT|STYLE|TEXTAREA|INPUT|SELECT)$/;
  function texto(n) {
    if (n.__tr !== n.data) n.__es = n.data;          // texto nuevo puesto por el juego (en español)
    const t = trad(n.__es);
    n.__tr = t;
    if (n.data !== t) n.data = t;
  }
  function attrs(e) {
    const o = e.__esA || (e.__esA = {}), d = e.__trA || (e.__trA = {});
    for (const a of ATTRS) {
      const v = e.getAttribute(a);
      if (v == null) continue;
      if (d[a] !== v) o[a] = v;
      const t = trad(o[a]);
      d[a] = t;
      if (v !== t) e.setAttribute(a, t);
    }
  }
  function recorre(n) {
    if (!n) return;
    if (n.nodeType === 3) { if (!(n.parentNode && SALTA.test(n.parentNode.nodeName)) && !(n.parentNode && n.parentNode.closest && n.parentNode.closest('[data-no-trad]'))) texto(n); return; }
    if (n.nodeType !== 1 || n.hasAttribute('data-no-trad')) return;
    attrs(n);
    if (SALTA.test(n.nodeName)) return;
    for (const c of n.childNodes) recorre(c);
  }
  let tituloEs = document.title;
  const obs = new MutationObserver(ms => {
      pideAjuste();
    for (const m of ms) {
      if (m.type === 'childList') m.addedNodes.forEach(recorre);
      else if (m.type === 'characterData') recorre(m.target);
      else if (m.type === 'attributes') { if (!(m.target.closest && m.target.closest('[data-no-trad]'))) attrs(m.target); }
    }
  });
  function aplicar() {
    document.documentElement.lang = lang === 'va' ? 'ca-ES-valencia' : lang;
    document.title = trad(tituloEs);
    recorre(document.body);
    pideAjuste();
    document.querySelectorAll('.lang-switch select').forEach(x => { x.value = lang; });
  }
  const avisos = [];
  function cambiar(l) {
    if (l === lang) return;
    lang = l;
    try { localStorage.setItem(KEY, l); } catch (e) { /* nada */ }
    aplicar();
    avisos.forEach(f => f(l));
  }
  function selector(clase) {
    const box = document.createElement('label');
    box.className = 'lang-switch' + (clase ? ' ' + clase : '');
    box.setAttribute('data-no-trad', '');
    box.title = 'Idioma / Language';
    const s = document.createElement('select');
    s.setAttribute('aria-label', 'Idioma / Language');
    s.innerHTML = LISTA.map(([c, k, n]) => `<option value="${c}"${c === lang ? ' selected' : ''}>${k} · ${n}</option>`).join('');
    s.addEventListener('change', () => cambiar(s.value));
    box.append(s);
    return box;
  }
  // textos largos (alemán, finés, griego…): se reduce la letra de las etiquetas que no caben
  let fitPend = false;
  function ajusta() {
    fitPend = false;
    document.querySelectorAll('.label').forEach(e => {
      const t = e.querySelector('b') || e;
      t.style.fontSize = '';
      if (lang === 'es') return;
      let f = parseFloat(getComputedStyle(t).fontSize), n = 0;
      const sobra = () => t === e ? e.scrollWidth > e.clientWidth + 1 : t.scrollHeight > Math.min(e.clientHeight, (parseFloat(getComputedStyle(t).lineHeight) || 99) * 1.5);
      while (sobra() && f > 7 && n++ < 10) { f -= 0.5; t.style.fontSize = f + 'px'; }
    });
  }
  const pideAjuste = () => { if (!fitPend) { fitPend = true; requestAnimationFrame(ajusta); } };
  function iniciar() {
    aplicar();
    obs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  if (document.body) iniciar(); else document.addEventListener('DOMContentLoaded', iniciar);
  return { trad, selector, cambiar, alCambiar: f => avisos.push(f), get lang() { return lang; } };
})();

// Aplica a LAPTOPS_DB los textos del idioma elegido (guarda una copia del español)
function idiomaDatos(l) {
  for (const lap of LAPTOPS_DB) {
    if (!lap.__es) lap.__es = { category: lap.category, specsTag: lap.specsTag };
    const e = l !== "es" && LAPTOPS_I18N.equipos[l][lap.id];
    lap.category = e ? e[0] : lap.__es.category;
    lap.specsTag = e && e[1] ? e[1] : lap.__es.specsTag;
    for (const v of Object.values(lap.views)) for (const it of v.items) {
      if (!it.__es) it.__es = { name: it.name, protocol: it.protocol, description: it.description, tip: it.tip };
      const t = l !== "es" && LAPTOPS_I18N[l][it.id];
      it.name = t ? t[0] : it.__es.name;
      it.protocol = t && t[1] ? t[1] : it.__es.protocol;
      it.description = t ? t[2] : it.__es.description;
      it.tip = t ? t[3] : it.__es.tip;
    }
  }
}
idiomaDatos(IDIOMA.lang);
IDIOMA.alCambiar(l => {
  idiomaDatos(l);
  const sel = el.laptopSelect && el.laptopSelect.value;
  if (typeof init === "function" && el.laptopSelect) {
    // reconstruye selector de equipos, ficha y esquema en el idioma nuevo
    [...el.laptopSelect.options].forEach((o, i) => { o.textContent = `${LAPTOPS_DB[i].name} (${LAPTOPS_DB[i].rating})`; });
    if (sel) el.laptopSelect.value = sel;
    const item = state.selectedPartId && LAPTOPS_DB[state.laptopIndex].views[state.view].items.find(i => i.id === state.selectedPartId);
    if (item && state.mode === "study") selectPartInStudy(item); else renderAll();
    if (state.quiz && state.quiz.active && state.quiz.currentTarget) {
      el.targetName.textContent = state.quiz.questionType === "reverse" ? el.targetName.textContent : state.quiz.currentTarget.name;
    }
  }
});

// Estado global de la aplicación
const state = {
  laptopIndex: 0,
  view: "left",
  mode: "study", // "study" | "quiz" | "mixed"
  selectedPartId: null,
  soundEnabled: true,
  quiz: {
    active: false,
    score: 0,
    combo: 1,
    lives: 3,
    timer: 25,
    timerId: null,
    queue: [],
    currentTarget: null,
    questionType: "locate", // "locate" | "reverse"
    hits: 0,
    misses: 0
  }
};

// Referencias DOM
const el = {
  laptopSelect: document.getElementById("laptopSelect"),
  laptopTitle: document.getElementById("laptopTitle"),
  laptopTags: document.getElementById("laptopTags"),
  viewTabs: document.querySelectorAll(".view-tab"),
  svg: document.getElementById("laptopSvg"),
  partsList: document.getElementById("partsList"),
  partsCount: document.getElementById("partsCount"),
  partTitle: document.getElementById("partTitle"),
  partBody: document.getElementById("partBody"),
  btnStudy: document.getElementById("btnStudy"),
  btnQuiz: document.getElementById("btnQuiz"),
  btnMixed: document.getElementById("btnMixed"),
  btnSound: document.getElementById("btnSound"),
  quizBanner: document.getElementById("quizBanner"),
  scoreVal: document.getElementById("scoreVal"),
  comboVal: document.getElementById("comboVal"),
  livesVal: document.getElementById("livesVal"),
  timerVal: document.getElementById("timerVal"),
  targetName: document.getElementById("targetName"),
  targetHint: document.getElementById("targetHint"),
  feedbackToast: document.getElementById("feedbackToast"),
  reverseOptions: document.getElementById("reverseOptions"),
  studyInspector: document.getElementById("studyInspector"),
  examSummary: document.getElementById("examSummary"),
  rankTitle: document.getElementById("rankTitle"),
  finalScoreDisplay: document.getElementById("finalScoreDisplay"),
  rankDesc: document.getElementById("rankDesc"),
  accCount: document.getElementById("accCount"),
  errCount: document.getElementById("errCount"),
  accRate: document.getElementById("accRate"),
  btnRestartQuiz: document.getElementById("btnRestartQuiz")
};

// Sintetizador Web Audio API (sin archivos MP3 externos)
function playTone(type) {
  if (!state.soundEnabled) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === "select") {
      osc.frequency.setValueAtTime(520, ctx.currentTime);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      osc.start();
      osc.stop(ctx.currentTime + 0.06);
    } else if (type === "correct") {
      osc.frequency.setValueAtTime(587.33, ctx.currentTime);
      osc.frequency.setValueAtTime(880, ctx.currentTime + 0.09);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      osc.start();
      osc.stop(ctx.currentTime + 0.22);
    } else if (type === "wrong") {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(180, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(110, ctx.currentTime + 0.25);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      osc.start();
      osc.stop(ctx.currentTime + 0.26);
    }
  } catch (e) {}
}

// Inicialización
function init() {
  LAPTOPS_DB.forEach((lap, idx) => {
    const opt = document.createElement("option");
    opt.value = idx;
    opt.textContent = `${lap.name} (${lap.rating})`;
    el.laptopSelect.appendChild(opt);
  });

  el.laptopSelect.addEventListener("change", (e) => {
    state.laptopIndex = Number(e.target.value);
    state.selectedPartId = null;
    if (state.mode !== "study") startQuiz(state.mode);
    else renderAll();
  });

  el.viewTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      if (state.mode !== "study") return;
      state.view = tab.dataset.view;
      state.selectedPartId = null;
      renderAll();
    });
  });

  el.btnStudy.addEventListener("click", () => switchMode("study"));
  el.btnQuiz.addEventListener("click", () => switchMode("quiz"));
  el.btnMixed.addEventListener("click", () => switchMode("mixed"));
  el.btnRestartQuiz.addEventListener("click", () => startQuiz(state.mode));

  el.btnSound.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    el.btnSound.textContent = state.soundEnabled ? "🔊" : "🔇";
  });

  // (4)(5) selector de nivel de tiempo y vídeo «Cómo se juega» en la barra de controles
  const extra = document.createElement("div");
  extra.className = "tl-bar";
  extra.append(TIEMPO.selector(), botonVideo(), IDIOMA.selector());
  document.querySelector(".controls-bar").append(extra);

  renderAll();
}

function switchMode(newMode) {
  state.mode = newMode;
  el.btnStudy.classList.toggle("active", newMode === "study");
  el.btnQuiz.classList.toggle("active", newMode === "quiz");
  el.btnMixed.classList.toggle("active", newMode === "mixed");

  if (newMode === "study") {
    clearInterval(state.quiz.timerId);
    state.quiz.active = false;
    el.quizBanner.classList.add("hidden");
    el.reverseOptions.classList.add("hidden");
    el.examSummary.classList.add("hidden");
    el.studyInspector.classList.remove("hidden");
    renderAll();
  } else {
    startQuiz(newMode);
  }
}

// Renderizado Principal
function renderAll() {
  const laptop = LAPTOPS_DB[state.laptopIndex];
  el.laptopTitle.textContent = laptop.name;
  el.laptopTags.innerHTML = `
    <span class="tag rating">${laptop.rating}</span>
    <span class="tag">${laptop.category}</span>
    <span class="tag">${laptop.specsTag}</span>
  `;

  el.viewTabs.forEach((t) => {
    t.classList.toggle("active", t.dataset.view === state.view);
  });

  renderChassisSVG(laptop, state.view);
  renderPartsSidebar(laptop, state.view);
}

// Dibuja el chasis vectorial SVG y los conectores interactivos
function renderChassisSVG(laptop, viewKey) {
  const viewData = laptop.views[viewKey];
  const accent = laptop.accentColor;
  let baseGraphics = "";

  if (viewKey === "left" || viewKey === "right") {
    baseGraphics = `
      <defs>
        <linearGradient id="metalGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2c374b"/>
          <stop offset="50%" stop-color="#1e2636"/>
          <stop offset="100%" stop-color="#111722"/>
        </linearGradient>
      </defs>
      <!-- Guía de plano CAD -->
      <line x1="60" y1="265" x2="840" y2="265" stroke="#263248" stroke-width="2" stroke-dasharray="6 6"/>
      <text x="70" y="55" fill="#64748b" font-size="13" font-family="monospace">VISTA TÉCNICA: ${viewKey.toUpperCase()} · ESCALA 1:1</text>

      <!-- Pantalla ligeramente abierta -->
      <polygon points="120,185 780,185 765,172 135,172" fill="#334155" stroke="#475569" stroke-width="1.5"/>
      <line x1="135" y1="176" x2="765" y2="176" stroke="${accent}" stroke-width="2" opacity="0.8"/>

      <!-- Cuerpo Base del Portátil -->
      <path d="M 105,190 L 795,190 L 775,254 Q 765,262 745,262 L 155,262 Q 135,262 125,254 Z"
            fill="url(#metalGrad)" stroke="#475569" stroke-width="2"/>

      <!-- Patas de goma -->
      <rect x="175" y="262" width="55" height="5" rx="2" fill="#090d14"/>
      <rect x="670" y="262" width="55" height="5" rx="2" fill="#090d14"/>
    `;
  } else {
    baseGraphics = `
      <text x="70" y="42" fill="#64748b" font-size="13" font-family="monospace">ARQUITECTURA INTERNA · TAPA INFERIOR RETIRADA</text>
      <!-- Chasis exterior -->
      <rect x="110" y="55" width="680" height="335" rx="18" fill="#182131" stroke="#475569" stroke-width="2.5"/>
      <!-- PCB Placa Base -->
      <rect x="130" y="70" width="640" height="215" rx="8" fill="#0f2922" stroke="#1e4d3f" stroke-width="1.5"/>
      <!-- Ventiladores decorativos -->
      <circle cx="245" cy="118" r="36" fill="#0b111a" stroke="#334155" stroke-width="2"/>
      <circle cx="245" cy="118" r="14" fill="#1e293b"/>
      <circle cx="655" cy="118" r="36" fill="#0b111a" stroke="#334155" stroke-width="2"/>
      <circle cx="655" cy="118" r="14" fill="#1e293b"/>
      <!-- Altavoces inferiores -->
      <rect x="135" y="300" width="60" height="65" rx="8" fill="#0f172a" stroke="#334155"/>
      <rect x="705" y="300" width="60" height="65" rx="8" fill="#0f172a" stroke="#334155"/>
    `;
  }

  let hotspotsMarkup = "";
  viewData.items.forEach((item, index) => {
    const isSelected = state.selectedPartId === item.id;
    const isTargetHighlight =
      state.mode !== "study" &&
      state.quiz.questionType === "reverse" &&
      state.quiz.currentTarget &&
      state.quiz.currentTarget.id === item.id;

    const ringClass = isSelected || isTargetHighlight ? "hotspot-group selected" : "hotspot-group";

    hotspotsMarkup += `
      <g class="${ringClass}" data-id="${item.id}">
        <rect x="${item.x}" y="${item.y}" width="${item.w}" height="${item.h}" rx="4"
              fill="#090d14" stroke="#94a3b8" stroke-width="1.5"/>
        <rect class="hotspot-ring" x="${item.x - 5}" y="${item.y - 5}"
              width="${item.w + 10}" height="${item.h + 10}" rx="6"/>
        ${
          state.mode === "study"
            ? `<circle cx="${item.x + item.w / 2}" cy="${item.y - 16}" r="10" fill="${accent}"/>
               <text x="${item.x + item.w / 2}" y="${item.y - 12}" text-anchor="middle"
                     fill="#fff" font-size="11" font-weight="bold">${index + 1}</text>`
            : ""
        }
      </g>
    `;
  });

  el.svg.innerHTML = baseGraphics + hotspotsMarkup;

  el.svg.querySelectorAll(".hotspot-group").forEach((group) => {
    group.addEventListener("click", () => {
      const clickedId = group.dataset.id;
      handlePartInteraction(clickedId);
    });
  });
}

function renderPartsSidebar(laptop, viewKey) {
  const items = laptop.views[viewKey].items;
  el.partsCount.textContent = items.length;
  el.partsList.innerHTML = "";

  items.forEach((item, idx) => {
    const li = document.createElement("li");
    if (state.selectedPartId === item.id) li.classList.add("active");
    li.innerHTML = `
      <span><strong>${idx + 1}.</strong> ${item.name}</span>
      <span class="cat-badge">${item.category}</span>
    `;
    li.addEventListener("click", () => {
      if (state.mode === "study") {
        selectPartInStudy(item);
      }
    });
    el.partsList.appendChild(li);
  });

  if (!state.selectedPartId) {
    el.partTitle.textContent = "Selecciona un conector o componente";
    el.partBody.innerHTML = `<p class="placeholder-text">Haz clic en cualquier punto numerado del esquema o en la lista inferior para inspeccionar su estándar y función técnica.</p>`;
  }
}

function selectPartInStudy(item) {
  state.selectedPartId = item.id;
  playTone("select");
  el.partTitle.textContent = item.name;
  el.partBody.innerHTML = `
    <div class="spec-row">
      <span class="spec-label">Categoría</span>
      <strong>${item.category}</strong>
    </div>
    <div class="spec-row">
      <span class="spec-label">Estándar / Especificación</span>
      <code>${item.protocol}</code>
    </div>
    <div class="spec-row">
      <span class="spec-label">Función Técnica</span>
      <p>${item.description}</p>
    </div>
    <div class="tip-box">
      <strong>💡 Consejo Técnico:</strong> ${item.tip}
    </div>
  `;
  renderAll();
}

function handlePartInteraction(partId) {
  const laptop = LAPTOPS_DB[state.laptopIndex];
  const currentItems = laptop.views[state.view].items;
  const item = currentItems.find((i) => i.id === partId);
  if (!item) return;

  if (state.mode === "study") {
    selectPartInStudy(item);
  } else if (state.quiz.active && state.quiz.questionType === "locate") {
    evaluateQuizAnswer(partId === state.quiz.currentTarget.id);
  }
}

function startQuiz(modeType) {
  const laptop = LAPTOPS_DB[state.laptopIndex];
  const allParts = [];

  ["left", "right", "internal"].forEach((vKey) => {
    laptop.views[vKey].items.forEach((item) => {
      allParts.push({ ...item, viewKey: vKey });
    });
  });

  const shuffled = allParts.sort(() => Math.random() - 0.5);

  state.quiz = {
    active: true,
    score: 0,
    combo: 1,
    lives: 3,
    timer: TIEMPO.nivel,
    timerId: null,
    queue: shuffled,
    currentTarget: null,
    questionType: "locate",
    hits: 0,
    misses: 0
  };

  el.quizBanner.classList.remove("hidden");
  el.examSummary.classList.add("hidden");
  el.studyInspector.classList.remove("hidden");
  updateQuizHUD();
  nextQuestion(modeType);
}

function nextQuestion(modeType) {
  clearInterval(state.quiz.timerId);

  if (state.quiz.lives <= 0 || state.quiz.queue.length === 0) {
    finishQuiz();
    return;
  }

  const nextItem = state.quiz.queue.shift();
  state.quiz.currentTarget = nextItem;
  state.view = nextItem.viewKey;
  state.selectedPartId = null;

  if (modeType === "mixed" && Math.random() > 0.5) {
    state.quiz.questionType = "reverse";
  } else {
    state.quiz.questionType = "locate";
  }

  renderAll();

  if (state.quiz.questionType === "locate") {
    el.reverseOptions.classList.add("hidden");
    el.targetName.textContent = nextItem.name;
    el.targetHint.textContent = `${nextItem.protocol} — Haz clic sobre su ubicación exacta en el esquema.`;
  } else {
    el.targetName.textContent = "¿Cómo se denomina el elemento resaltado en naranja?";
    el.targetHint.textContent = `Pista técnica: ${nextItem.description}`;
    renderReverseOptions(nextItem);
  }

  // (4) nivel de tiempo elegido: 20 s, 1 min o sin tiempo por elemento
  state.quiz.timer = TIEMPO.nivel;
  updateQuizHUD();
  if (!TIEMPO.nivel) return;
  state.quiz.timerId = setInterval(() => {
    if (document.querySelector('.tl-modal')) return;   // pausa mientras se ve el vídeo
    state.quiz.timer--;
    updateQuizHUD();
    if (state.quiz.timer <= 0) {
      evaluateQuizAnswer(false);
    }
  }, 1000);
}

function renderReverseOptions(correctItem) {
  const laptop = LAPTOPS_DB[state.laptopIndex];
  const pool = [];
  ["left", "right", "internal"].forEach((v) => {
    laptop.views[v].items.forEach((i) => {
      if (i.id !== correctItem.id) pool.push(i.name);
    });
  });

  const distractors = pool.sort(() => Math.random() - 0.5).slice(0, 3);
  const options = [correctItem.name, ...distractors].sort(() => Math.random() - 0.5);

  el.reverseOptions.innerHTML = "";
  el.reverseOptions.classList.remove("hidden");

  options.forEach((optText) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = optText;
    btn.addEventListener("click", () => {
      evaluateQuizAnswer(optText === correctItem.name);
    });
    el.reverseOptions.appendChild(btn);
  });
}

function evaluateQuizAnswer(isCorrect) {
  clearInterval(state.quiz.timerId);

  if (isCorrect) {
    playTone("correct");
    const points = 100 * state.quiz.combo + state.quiz.timer * 4;
    state.quiz.score += points;
    state.quiz.combo++;
    state.quiz.hits++;
    showToast(`¡Correcto! +${points} pts`, "ok");
  } else {
    playTone("wrong");
    state.quiz.lives--;
    state.quiz.combo = 1;
    state.quiz.misses++;
    showToast(`Incorrecto · Era: ${state.quiz.currentTarget.name}`, "err");
  }

  updateQuizHUD();
  setTimeout(() => {
    if (state.mode !== "study") nextQuestion(state.mode);
  }, 1100);
}

function updateQuizHUD() {
  el.scoreVal.textContent = state.quiz.score;
  el.comboVal.textContent = `x${state.quiz.combo}`;
  el.livesVal.textContent = "❤️".repeat(Math.max(0, state.quiz.lives)) || "💀";
  el.timerVal.textContent = TIEMPO.nivel || state.quiz.timer > 0 ? `${state.quiz.timer}s` : TXT.sin;
  el.timerVal.parentElement.classList.toggle('tl-low', !!TIEMPO.nivel && state.quiz.active && state.quiz.timer <= 5);
}

function showToast(msg, type) {
  el.feedbackToast.textContent = msg;
  el.feedbackToast.className = `feedback-toast ${type}`;
  setTimeout(() => {
    el.feedbackToast.classList.add("hidden");
  }, 1050);
}

function finishQuiz() {
  state.quiz.active = false;
  el.quizBanner.classList.add("hidden");
  el.reverseOptions.classList.add("hidden");
  el.studyInspector.classList.add("hidden");
  el.examSummary.classList.remove("hidden");

  const total = state.quiz.hits + state.quiz.misses;
  const rate = total > 0 ? Math.round((state.quiz.hits / total) * 100) : 0;

  let rank = "Aprendiz de Taller";
  let desc = "Repasa las vistas laterales e internas en Modo Estudio para memorizar cada interfaz.";
  if (rate >= 90) {
    rank = "Ingeniero Certificado PcComponentes 2026";
    desc = "Dominio sobresaliente de conectividad externa, estándares de transferencia y arquitectura interna.";
  } else if (rate >= 65) {
    rank = "Técnico Especialista en Portátiles";
    desc = "Buen conocimiento general de I/O y componentes internos, con margen para perfeccionar detalles.";
  }

  el.rankTitle.textContent = rank;
  el.finalScoreDisplay.textContent = `${state.quiz.score} pts`;
  el.rankDesc.textContent = desc;
  el.accCount.textContent = state.quiz.hits;
  el.errCount.textContent = state.quiz.misses;
  el.accRate.textContent = `${rate}%`;
}

// (3) Responsive: en pantallas estrechas se amplía la zona útil de las vistas laterales
const _renderChassisSVG = renderChassisSVG;
renderChassisSVG = function (laptop, viewKey) {
  _renderChassisSVG(laptop, viewKey);
  const estrecha = window.matchMedia("(max-width: 640px)").matches;
  el.svg.setAttribute("viewBox", estrecha && viewKey !== "internal" ? "90 140 720 140" : "0 0 900 440");
};
let _anchoPrevio = window.innerWidth;
window.addEventListener("resize", () => {
  if ((_anchoPrevio <= 640) !== (window.innerWidth <= 640)) renderAll();
  _anchoPrevio = window.innerWidth;
});

init();
