(() => {
  'use strict';

  /* ==================================================================
   * AÑADIDOS 2026 — seguridad, niveles de tiempo y vídeo «Cómo se juega»
   * ================================================================== */
  // (1) Seguridad: se bloquea el clic derecho (menú contextual) en toda la página.
  document.addEventListener('contextmenu', e => { e.preventDefault(); }, { capture: true });

  // (4) Niveles de tiempo por etiqueta: 20 s, 1 min o sin tiempo.
  //     La cuenta atrás se reinicia cada vez que se coloca una etiqueta nueva.
  const TXT = { titulo: 'Tiempo por etiqueta:', sin: 'Sin tiempo', agotado: '⏱ ¡Tiempo agotado!', video: '▶ Cómo se juega', hud: 'Tiempo restante para colocar la siguiente etiqueta' };
  const TIEMPO = (() => {
    const KEY = 'nivel-tiempo:' + location.pathname;
    const NIVELES = [{ s: 20, t: '20 s' }, { s: 60, t: '1 min' }, { s: 0, t: null }];
    let nivel = 0;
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
      va: {"t":{"Tiempo por etiqueta:":"Temps per etiqueta:","Tiempo por elemento:":"Temps per element:","Tiempo por componente:":"Temps per component:","Tiempo:":"Temps:","Sin tiempo":"Sense temps","⏱ Sin tiempo":"⏱ Sense temps","⏱ ¡Tiempo agotado!":"⏱ S'ha acabat el temps!","▶ Cómo se juega":"▶ Com es juga","Tiempo restante para colocar la siguiente etiqueta":"Temps restant per a col·locar la següent etiqueta","Tiempo restante para localizar el elemento":"Temps restant per a localitzar l'element","Tiempo restante para localizar el componente":"Temps restant per a localitzar el component","Nivel de tiempo":"Nivell de temps","Vídeo: cómo se juega":"Vídeo: com es juga","Cerrar":"Tanca","Pantalla completa":"Pantalla completa","Siguiente":"Següent","Reiniciar":"Reinicia","Participante":"Participant","Participante:":"Participant:","Cargando por Favor Espere...":"Carregant, espereu...","Sitio Web diseñado por Henry Gutierrez":"Lloc web dissenyat per Henry Gutierrez","Placas Base AM4 B550":"Plaques base AM4 B550","Test Interactivo":"Test interactiu","Identificación de Componentes de Placas Base":"Identificació de components de plaques base","Detalles visuales realistas basados en modelos reales de PcComponentes: esquemas detallados de socket AM4, VRM con disipadores de aluminio, ranuras PCIe blindadas con Steel Armor, ranuras M.2 NVMe con Shield Frozr/Armor, códecs de audio aislados y puertos reales.":"Detalls visuals realistes basats en models reals de PcComponentes: esquemes detallats del sòcol AM4, VRM amb dissipadors d'alumini, ranures PCIe blindades amb Steel Armor, ranures M.2 NVMe amb Shield Frozr/Armor, còdecs d'àudio aïllats i ports reals.","Nombre del participante":"Nom del participant","Escribe tu nombre...":"Escriu el teu nom...","Comenzar Test":"Comença el test","Ver resultados":"Mostra els resultats","Resultados Finales":"Resultats finals","Evaluación":"Avaluació","Excelente · Experto en Hardware":"Excel·lent · Expert en maquinari","Notable · Buen conocimiento":"Notable · Bon coneixement","Aprobado · Requiere práctica":"Aprovat · Cal practicar","Repaso recomendado":"Repàs recomanat","Resultados de la prueba":"Resultats de la prova","Promedio Global":"Mitjana global","Zócalo CPU AM4":"Sòcol de CPU AM4","Ranuras RAM DDR4":"Ranures RAM DDR4","Alimentación 24 pines":"Alimentació de 24 pins","Alimentación CPU 8 pines":"Alimentació CPU de 8 pins","Disipador VRM":"Dissipador VRM","Ranura PCIe x16":"Ranura PCIe x16","Ranura PCIe x1":"Ranura PCIe x1","Ranura M.2 NVMe":"Ranura M.2 NVMe","Puertos SATA":"Ports SATA","Panel trasero E/S":"Panell posterior d'E/S","Pila CMOS":"Pila CMOS","Cabezal USB 3.0":"Capçal USB 3.0","Conector panel frontal":"Connector del panell frontal","Módulo Wi-Fi":"Mòdul Wi-Fi","Ventilador CPU":"Ventilador de CPU","Códec de audio":"Còdec d'àudio","Chip BIOS":"Xip BIOS","Audio frontal":"Àudio frontal","· AM4 · B550 · ATX · DDR4 · Formato ATX completo con disipador VRM extendido, M.2 Shield Frozr y PCIe con Steel Armor.":"· AM4 · B550 · ATX · DDR4 · Format ATX complet amb dissipador VRM estés, M.2 Shield Frozr i PCIe amb Steel Armor.","· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Placa cuadrada Micro-ATX con diseño geométrico Cyber-Lines, Wi-Fi 6 integrado y ASUS SafeSlot Core.":"· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Placa quadrada Micro-ATX amb disseny geomètric Cyber-Lines, Wi-Fi 6 integrat i ASUS SafeSlot Core.","· AM4 · B550 · Micro-ATX · DDR4 · Estética Aorus Falcon con VRM angular, PCIe Ultra Durable Armor y botón Q-Flash Plus en placa.":"· AM4 · B550 · Micro-ATX · DDR4 · Estètica Aorus Falcon amb VRM angular, PCIe Ultra Durable Armor i botó Q-Flash Plus a la placa.","· AM4 · B550 · Micro-ATX · DDR4 · PCB Sapphire Black con franjas deportivas blancas, doble disipador XXL de aluminio y M.2 Armor.":"· AM4 · B550 · Micro-ATX · DDR4 · PCB Sapphire Black amb franges esportives blanques, doble dissipador XXL d'alumini i M.2 Armor."},"r":[["Número (\\d+)","Número $1"],["¡Felicidades (.*?) ?!","Enhorabona, $1!"],["Placa (\\d+) / (\\d+)","Placa $1 / $2"],["Resultados de (.+)","Resultats de $1"]]},
      en: {"t":{"Tiempo por etiqueta:":"Time per label:","Tiempo por elemento:":"Time per item:","Tiempo por componente:":"Time per component:","Tiempo:":"Time:","Sin tiempo":"No limit","⏱ Sin tiempo":"⏱ No limit","⏱ ¡Tiempo agotado!":"⏱ Time's up!","▶ Cómo se juega":"▶ How to play","Tiempo restante para colocar la siguiente etiqueta":"Time left to place the next label","Tiempo restante para localizar el elemento":"Time left to find the item","Tiempo restante para localizar el componente":"Time left to find the component","Nivel de tiempo":"Time level","Vídeo: cómo se juega":"Video: how to play","Cerrar":"Close","Pantalla completa":"Full screen","Siguiente":"Next","Reiniciar":"Restart","Participante":"Participant","Participante:":"Participant:","Cargando por Favor Espere...":"Loading, please wait...","Sitio Web diseñado por Henry Gutierrez":"Website designed by Henry Gutierrez","Placas Base AM4 B550":"AM4 B550 motherboards","Test Interactivo":"Interactive test","Identificación de Componentes de Placas Base":"Motherboard component identification","Detalles visuales realistas basados en modelos reales de PcComponentes: esquemas detallados de socket AM4, VRM con disipadores de aluminio, ranuras PCIe blindadas con Steel Armor, ranuras M.2 NVMe con Shield Frozr/Armor, códecs de audio aislados y puertos reales.":"Realistic visual details based on real PcComponentes models: detailed AM4 socket drawings, VRM with aluminium heatsinks, PCIe slots reinforced with Steel Armor, M.2 NVMe slots with Shield Frozr/Armor, isolated audio codecs and real ports.","Nombre del participante":"Participant name","Escribe tu nombre...":"Type your name...","Comenzar Test":"Start test","Ver resultados":"See results","Resultados Finales":"Final results","Evaluación":"Assessment","Excelente · Experto en Hardware":"Excellent · Hardware expert","Notable · Buen conocimiento":"Very good · Solid knowledge","Aprobado · Requiere práctica":"Pass · Needs practice","Repaso recomendado":"Review recommended","Resultados de la prueba":"Test results","Promedio Global":"Overall average","Zócalo CPU AM4":"AM4 CPU socket","Ranuras RAM DDR4":"DDR4 RAM slots","Alimentación 24 pines":"24-pin power","Alimentación CPU 8 pines":"8-pin CPU power","Disipador VRM":"VRM heatsink","Ranura PCIe x16":"PCIe x16 slot","Ranura PCIe x1":"PCIe x1 slot","Ranura M.2 NVMe":"M.2 NVMe slot","Puertos SATA":"SATA ports","Panel trasero E/S":"Rear I/O panel","Pila CMOS":"CMOS battery","Cabezal USB 3.0":"USB 3.0 header","Conector panel frontal":"Front panel connector","Módulo Wi-Fi":"Wi-Fi module","Ventilador CPU":"CPU fan","Códec de audio":"Audio codec","Chip BIOS":"BIOS chip","Audio frontal":"Front audio","· AM4 · B550 · ATX · DDR4 · Formato ATX completo con disipador VRM extendido, M.2 Shield Frozr y PCIe con Steel Armor.":"· AM4 · B550 · ATX · DDR4 · Full ATX format with extended VRM heatsink, M.2 Shield Frozr and PCIe with Steel Armor.","· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Placa cuadrada Micro-ATX con diseño geométrico Cyber-Lines, Wi-Fi 6 integrado y ASUS SafeSlot Core.":"· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Square Micro-ATX board with Cyber-Lines geometric design, built-in Wi-Fi 6 and ASUS SafeSlot Core.","· AM4 · B550 · Micro-ATX · DDR4 · Estética Aorus Falcon con VRM angular, PCIe Ultra Durable Armor y botón Q-Flash Plus en placa.":"· AM4 · B550 · Micro-ATX · DDR4 · Aorus Falcon look with angular VRM, PCIe Ultra Durable Armor and on-board Q-Flash Plus button.","· AM4 · B550 · Micro-ATX · DDR4 · PCB Sapphire Black con franjas deportivas blancas, doble disipador XXL de aluminio y M.2 Armor.":"· AM4 · B550 · Micro-ATX · DDR4 · Sapphire Black PCB with white sport stripes, twin XXL aluminium heatsinks and M.2 Armor."},"r":[["Número (\\d+)","Number $1"],["¡Felicidades (.*?) ?!","Congratulations, $1!"],["Placa (\\d+) / (\\d+)","Board $1 / $2"],["Resultados de (.+)","Results for $1"]]},
      bg: {"t":{"Tiempo por etiqueta:":"Време за етикет:","Tiempo por elemento:":"Време за елемент:","Tiempo por componente:":"Време за компонент:","Tiempo:":"Време:","Sin tiempo":"Без ограничение","⏱ Sin tiempo":"⏱ Без ограничение","⏱ ¡Tiempo agotado!":"⏱ Времето изтече!","▶ Cómo se juega":"▶ Как се играе","Tiempo restante para colocar la siguiente etiqueta":"Оставащо време за поставяне на следващия етикет","Tiempo restante para localizar el elemento":"Оставащо време за намиране на елемента","Tiempo restante para localizar el componente":"Оставащо време за намиране на компонента","Nivel de tiempo":"Ниво на времето","Vídeo: cómo se juega":"Видео: как се играе","Cerrar":"Затвори","Pantalla completa":"Цял екран","Siguiente":"Напред","Reiniciar":"Започни отначало","Participante":"Участник","Participante:":"Участник:","Cargando por Favor Espere...":"Зарежда се, моля изчакайте...","Sitio Web diseñado por Henry Gutierrez":"Уебсайт, създаден от Henry Gutierrez","Placas Base AM4 B550":"Дънни платки AM4 B550","Test Interactivo":"Интерактивен тест","Identificación de Componentes de Placas Base":"Разпознаване на компоненти на дънни платки","Detalles visuales realistas basados en modelos reales de PcComponentes: esquemas detallados de socket AM4, VRM con disipadores de aluminio, ranuras PCIe blindadas con Steel Armor, ranuras M.2 NVMe con Shield Frozr/Armor, códecs de audio aislados y puertos reales.":"Реалистични детайли по истински модели от PcComponentes: подробен цокъл AM4, VRM с алуминиеви радиатори, PCIe слотове, подсилени със Steel Armor, M.2 NVMe слотове с Shield Frozr/Armor, изолирани аудио кодеци и истински портове.","Nombre del participante":"Име на участника","Escribe tu nombre...":"Напиши името си...","Comenzar Test":"Започни теста","Ver resultados":"Виж резултатите","Resultados Finales":"Крайни резултати","Evaluación":"Оценка","Excelente · Experto en Hardware":"Отличен · Експерт по хардуер","Notable · Buen conocimiento":"Много добър · Добри знания","Aprobado · Requiere práctica":"Среден · Нужна е практика","Repaso recomendado":"Препоръчва се преговор","Resultados de la prueba":"Резултати от теста","Promedio Global":"Обща средна оценка","Zócalo CPU AM4":"Цокъл за CPU AM4","Ranuras RAM DDR4":"DDR4 RAM слотове","Alimentación 24 pines":"24-пиново захранване","Alimentación CPU 8 pines":"8-пиново захранване на CPU","Disipador VRM":"VRM радиатор","Ranura PCIe x16":"PCIe x16 слот","Ranura PCIe x1":"PCIe x1 слот","Ranura M.2 NVMe":"M.2 NVMe слот","Puertos SATA":"SATA портове","Panel trasero E/S":"Заден I/O панел","Pila CMOS":"CMOS батерия","Cabezal USB 3.0":"USB 3.0 конектор","Conector panel frontal":"Конектор на предния панел","Módulo Wi-Fi":"Wi-Fi модул","Ventilador CPU":"Вентилатор на CPU","Códec de audio":"Аудио кодек","Chip BIOS":"BIOS чип","Audio frontal":"Преден аудио панел","· AM4 · B550 · ATX · DDR4 · Formato ATX completo con disipador VRM extendido, M.2 Shield Frozr y PCIe con Steel Armor.":"· AM4 · B550 · ATX · DDR4 · Пълен ATX формат с удължен VRM радиатор, M.2 Shield Frozr и PCIe със Steel Armor.","· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Placa cuadrada Micro-ATX con diseño geométrico Cyber-Lines, Wi-Fi 6 integrado y ASUS SafeSlot Core.":"· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Квадратна Micro-ATX платка с геометричен дизайн Cyber-Lines, вграден Wi-Fi 6 и ASUS SafeSlot Core.","· AM4 · B550 · Micro-ATX · DDR4 · Estética Aorus Falcon con VRM angular, PCIe Ultra Durable Armor y botón Q-Flash Plus en placa.":"· AM4 · B550 · Micro-ATX · DDR4 · Стил Aorus Falcon с ъгловат VRM, PCIe Ultra Durable Armor и бутон Q-Flash Plus на платката.","· AM4 · B550 · Micro-ATX · DDR4 · PCB Sapphire Black con franjas deportivas blancas, doble disipador XXL de aluminio y M.2 Armor.":"· AM4 · B550 · Micro-ATX · DDR4 · Платка Sapphire Black с бели спортни ивици, двоен алуминиев радиатор XXL и M.2 Armor."},"r":[["Número (\\d+)","Номер $1"],["¡Felicidades (.*?) ?!","Поздравления, $1!"],["Placa (\\d+) / (\\d+)","Платка $1 / $2"],["Resultados de (.+)","Резултати на $1"]]},
      cs: {"t":{"Tiempo por etiqueta:":"Čas na štítek:","Tiempo por elemento:":"Čas na prvek:","Tiempo por componente:":"Čas na součástku:","Tiempo:":"Čas:","Sin tiempo":"Bez limitu","⏱ Sin tiempo":"⏱ Bez limitu","⏱ ¡Tiempo agotado!":"⏱ Čas vypršel!","▶ Cómo se juega":"▶ Jak hrát","Tiempo restante para colocar la siguiente etiqueta":"Zbývající čas na umístění dalšího štítku","Tiempo restante para localizar el elemento":"Zbývající čas na nalezení prvku","Tiempo restante para localizar el componente":"Zbývající čas na nalezení součástky","Nivel de tiempo":"Úroveň času","Vídeo: cómo se juega":"Video: jak hrát","Cerrar":"Zavřít","Pantalla completa":"Celá obrazovka","Siguiente":"Další","Reiniciar":"Začít znovu","Participante":"Účastník","Participante:":"Účastník:","Cargando por Favor Espere...":"Načítání, čekejte...","Sitio Web diseñado por Henry Gutierrez":"Web navrhl Henry Gutierrez","Placas Base AM4 B550":"Základní desky AM4 B550","Test Interactivo":"Interaktivní test","Identificación de Componentes de Placas Base":"Rozpoznávání součástek základních desek","Detalles visuales realistas basados en modelos reales de PcComponentes: esquemas detallados de socket AM4, VRM con disipadores de aluminio, ranuras PCIe blindadas con Steel Armor, ranuras M.2 NVMe con Shield Frozr/Armor, códecs de audio aislados y puertos reales.":"Realistické detaily podle skutečných modelů z PcComponentes: detailní patice AM4, VRM s hliníkovými chladiči, sloty PCIe zesílené Steel Armor, sloty M.2 NVMe se Shield Frozr/Armor, izolované zvukové kodeky a skutečné porty.","Nombre del participante":"Jméno účastníka","Escribe tu nombre...":"Napiš své jméno...","Comenzar Test":"Spustit test","Ver resultados":"Zobrazit výsledky","Resultados Finales":"Konečné výsledky","Evaluación":"Hodnocení","Excelente · Experto en Hardware":"Výborně · Expert na hardware","Notable · Buen conocimiento":"Velmi dobře · Dobré znalosti","Aprobado · Requiere práctica":"Dostatečně · Potřebuješ procvičit","Repaso recomendado":"Doporučeno zopakovat","Resultados de la prueba":"Výsledky testu","Promedio Global":"Celkový průměr","Zócalo CPU AM4":"Patice CPU AM4","Ranuras RAM DDR4":"Sloty RAM DDR4","Alimentación 24 pines":"24pinové napájení","Alimentación CPU 8 pines":"8pinové napájení CPU","Disipador VRM":"Chladič VRM","Ranura PCIe x16":"Slot PCIe x16","Ranura PCIe x1":"Slot PCIe x1","Ranura M.2 NVMe":"Slot M.2 NVMe","Puertos SATA":"Porty SATA","Panel trasero E/S":"Zadní panel V/V","Pila CMOS":"Baterie CMOS","Cabezal USB 3.0":"Konektor USB 3.0","Conector panel frontal":"Konektor předního panelu","Módulo Wi-Fi":"Modul Wi-Fi","Ventilador CPU":"Ventilátor CPU","Códec de audio":"Zvukový kodek","Chip BIOS":"Čip BIOS","Audio frontal":"Přední zvuk","· AM4 · B550 · ATX · DDR4 · Formato ATX completo con disipador VRM extendido, M.2 Shield Frozr y PCIe con Steel Armor.":"· AM4 · B550 · ATX · DDR4 · Plný formát ATX s prodlouženým chladičem VRM, M.2 Shield Frozr a PCIe se Steel Armor.","· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Placa cuadrada Micro-ATX con diseño geométrico Cyber-Lines, Wi-Fi 6 integrado y ASUS SafeSlot Core.":"· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Čtvercová deska Micro-ATX s geometrickým designem Cyber-Lines, integrovanou Wi-Fi 6 a ASUS SafeSlot Core.","· AM4 · B550 · Micro-ATX · DDR4 · Estética Aorus Falcon con VRM angular, PCIe Ultra Durable Armor y botón Q-Flash Plus en placa.":"· AM4 · B550 · Micro-ATX · DDR4 · Styl Aorus Falcon s hranatým VRM, PCIe Ultra Durable Armor a tlačítkem Q-Flash Plus na desce.","· AM4 · B550 · Micro-ATX · DDR4 · PCB Sapphire Black con franjas deportivas blancas, doble disipador XXL de aluminio y M.2 Armor.":"· AM4 · B550 · Micro-ATX · DDR4 · Deska Sapphire Black s bílými sportovními pruhy, dvojitým hliníkovým chladičem XXL a M.2 Armor."},"r":[["Número (\\d+)","Číslo $1"],["¡Felicidades (.*?) ?!","Gratulujeme, $1!"],["Placa (\\d+) / (\\d+)","Deska $1 / $2"],["Resultados de (.+)","Výsledky: $1"]]},
      da: {"t":{"Tiempo por etiqueta:":"Tid pr. etiket:","Tiempo por elemento:":"Tid pr. element:","Tiempo por componente:":"Tid pr. komponent:","Tiempo:":"Tid:","Sin tiempo":"Ingen grænse","⏱ Sin tiempo":"⏱ Ingen grænse","⏱ ¡Tiempo agotado!":"⏱ Tiden er gået!","▶ Cómo se juega":"▶ Sådan spiller du","Tiempo restante para colocar la siguiente etiqueta":"Tid tilbage til at placere næste etiket","Tiempo restante para localizar el elemento":"Tid tilbage til at finde elementet","Tiempo restante para localizar el componente":"Tid tilbage til at finde komponenten","Nivel de tiempo":"Tidsniveau","Vídeo: cómo se juega":"Video: sådan spiller du","Cerrar":"Luk","Pantalla completa":"Fuld skærm","Siguiente":"Næste","Reiniciar":"Start forfra","Participante":"Deltager","Participante:":"Deltager:","Cargando por Favor Espere...":"Indlæser, vent venligst...","Sitio Web diseñado por Henry Gutierrez":"Hjemmeside designet af Henry Gutierrez","Placas Base AM4 B550":"AM4 B550-bundkort","Test Interactivo":"Interaktiv test","Identificación de Componentes de Placas Base":"Identifikation af bundkortskomponenter","Detalles visuales realistas basados en modelos reales de PcComponentes: esquemas detallados de socket AM4, VRM con disipadores de aluminio, ranuras PCIe blindadas con Steel Armor, ranuras M.2 NVMe con Shield Frozr/Armor, códecs de audio aislados y puertos reales.":"Realistiske detaljer baseret på rigtige modeller fra PcComponentes: detaljeret AM4-sokkel, VRM med aluminiumskøleplader, PCIe-stik forstærket med Steel Armor, M.2 NVMe-stik med Shield Frozr/Armor, isolerede lydcodecs og rigtige porte.","Nombre del participante":"Deltagerens navn","Escribe tu nombre...":"Skriv dit navn...","Comenzar Test":"Start testen","Ver resultados":"Se resultater","Resultados Finales":"Endelige resultater","Evaluación":"Vurdering","Excelente · Experto en Hardware":"Fremragende · Hardwareekspert","Notable · Buen conocimiento":"Meget godt · Gode kundskaber","Aprobado · Requiere práctica":"Bestået · Mere øvelse nødvendig","Repaso recomendado":"Repetition anbefales","Resultados de la prueba":"Testresultater","Promedio Global":"Samlet gennemsnit","Zócalo CPU AM4":"AM4-CPU-sokkel","Ranuras RAM DDR4":"DDR4-RAM-stik","Alimentación 24 pines":"24-bens strøm","Alimentación CPU 8 pines":"8-bens CPU-strøm","Disipador VRM":"VRM-køleplade","Ranura PCIe x16":"PCIe x16-stik","Ranura PCIe x1":"PCIe x1-stik","Ranura M.2 NVMe":"M.2 NVMe-stik","Puertos SATA":"SATA-porte","Panel trasero E/S":"Bagerste I/O-panel","Pila CMOS":"CMOS-batteri","Cabezal USB 3.0":"USB 3.0-header","Conector panel frontal":"Frontpanelstik","Módulo Wi-Fi":"Wi-Fi-modul","Ventilador CPU":"CPU-blæser","Códec de audio":"Lydcodec","Chip BIOS":"BIOS-chip","Audio frontal":"Lyd foran","· AM4 · B550 · ATX · DDR4 · Formato ATX completo con disipador VRM extendido, M.2 Shield Frozr y PCIe con Steel Armor.":"· AM4 · B550 · ATX · DDR4 · Fuldt ATX-format med forlænget VRM-køleplade, M.2 Shield Frozr og PCIe med Steel Armor.","· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Placa cuadrada Micro-ATX con diseño geométrico Cyber-Lines, Wi-Fi 6 integrado y ASUS SafeSlot Core.":"· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Kvadratisk Micro-ATX-kort med geometrisk Cyber-Lines-design, indbygget Wi-Fi 6 og ASUS SafeSlot Core.","· AM4 · B550 · Micro-ATX · DDR4 · Estética Aorus Falcon con VRM angular, PCIe Ultra Durable Armor y botón Q-Flash Plus en placa.":"· AM4 · B550 · Micro-ATX · DDR4 · Aorus Falcon-stil med kantet VRM, PCIe Ultra Durable Armor og Q-Flash Plus-knap på kortet.","· AM4 · B550 · Micro-ATX · DDR4 · PCB Sapphire Black con franjas deportivas blancas, doble disipador XXL de aluminio y M.2 Armor.":"· AM4 · B550 · Micro-ATX · DDR4 · Sapphire Black-printkort med hvide sportsstriber, dobbelt XXL-køleplade i aluminium og M.2 Armor."},"r":[["Número (\\d+)","Nummer $1"],["¡Felicidades (.*?) ?!","Tillykke, $1!"],["Placa (\\d+) / (\\d+)","Kort $1 / $2"],["Resultados de (.+)","Resultater for $1"]]},
      de: {"t":{"Tiempo por etiqueta:":"Zeit pro Etikett:","Tiempo por elemento:":"Zeit pro Element:","Tiempo por componente:":"Zeit pro Bauteil:","Tiempo:":"Zeit:","Sin tiempo":"Ohne Zeitlimit","⏱ Sin tiempo":"⏱ Ohne Zeitlimit","⏱ ¡Tiempo agotado!":"⏱ Zeit abgelaufen!","▶ Cómo se juega":"▶ So wird gespielt","Tiempo restante para colocar la siguiente etiqueta":"Verbleibende Zeit für das nächste Etikett","Tiempo restante para localizar el elemento":"Verbleibende Zeit, um das Element zu finden","Tiempo restante para localizar el componente":"Verbleibende Zeit, um das Bauteil zu finden","Nivel de tiempo":"Zeitstufe","Vídeo: cómo se juega":"Video: So wird gespielt","Cerrar":"Schließen","Pantalla completa":"Vollbild","Siguiente":"Weiter","Reiniciar":"Neu starten","Participante":"Teilnehmer","Participante:":"Teilnehmer:","Cargando por Favor Espere...":"Wird geladen, bitte warten...","Sitio Web diseñado por Henry Gutierrez":"Website gestaltet von Henry Gutierrez","Placas Base AM4 B550":"AM4-B550-Mainboards","Test Interactivo":"Interaktiver Test","Identificación de Componentes de Placas Base":"Bauteile von Mainboards erkennen","Detalles visuales realistas basados en modelos reales de PcComponentes: esquemas detallados de socket AM4, VRM con disipadores de aluminio, ranuras PCIe blindadas con Steel Armor, ranuras M.2 NVMe con Shield Frozr/Armor, códecs de audio aislados y puertos reales.":"Realistische Details nach echten PcComponentes-Modellen: detaillierter AM4-Sockel, VRM mit Aluminiumkühlern, mit Steel Armor verstärkte PCIe-Slots, M.2-NVMe-Slots mit Shield Frozr/Armor, isolierte Audio-Codecs und echte Anschlüsse.","Nombre del participante":"Name des Teilnehmers","Escribe tu nombre...":"Gib deinen Namen ein...","Comenzar Test":"Test starten","Ver resultados":"Ergebnisse anzeigen","Resultados Finales":"Endergebnisse","Evaluación":"Bewertung","Excelente · Experto en Hardware":"Ausgezeichnet · Hardware-Experte","Notable · Buen conocimiento":"Sehr gut · Solides Wissen","Aprobado · Requiere práctica":"Bestanden · Mehr üben","Repaso recomendado":"Wiederholung empfohlen","Resultados de la prueba":"Testergebnisse","Promedio Global":"Gesamtdurchschnitt","Zócalo CPU AM4":"AM4-CPU-Sockel","Ranuras RAM DDR4":"DDR4-RAM-Steckplätze","Alimentación 24 pines":"24-Pin-Stromanschluss","Alimentación CPU 8 pines":"8-Pin-CPU-Strom","Disipador VRM":"VRM-Kühler","Ranura PCIe x16":"PCIe-x16-Slot","Ranura PCIe x1":"PCIe-x1-Slot","Ranura M.2 NVMe":"M.2-NVMe-Slot","Puertos SATA":"SATA-Anschlüsse","Panel trasero E/S":"Rückseitiges E/A-Panel","Pila CMOS":"CMOS-Batterie","Cabezal USB 3.0":"USB-3.0-Header","Conector panel frontal":"Frontpanel-Anschluss","Módulo Wi-Fi":"WLAN-Modul","Ventilador CPU":"CPU-Lüfter","Códec de audio":"Audio-Codec","Chip BIOS":"BIOS-Chip","Audio frontal":"Front-Audio","· AM4 · B550 · ATX · DDR4 · Formato ATX completo con disipador VRM extendido, M.2 Shield Frozr y PCIe con Steel Armor.":"· AM4 · B550 · ATX · DDR4 · Volles ATX-Format mit verlängertem VRM-Kühler, M.2 Shield Frozr und PCIe mit Steel Armor.","· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Placa cuadrada Micro-ATX con diseño geométrico Cyber-Lines, Wi-Fi 6 integrado y ASUS SafeSlot Core.":"· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Quadratisches Micro-ATX-Board im geometrischen Cyber-Lines-Design, mit integriertem Wi-Fi 6 und ASUS SafeSlot Core.","· AM4 · B550 · Micro-ATX · DDR4 · Estética Aorus Falcon con VRM angular, PCIe Ultra Durable Armor y botón Q-Flash Plus en placa.":"· AM4 · B550 · Micro-ATX · DDR4 · Aorus-Falcon-Optik mit kantigem VRM, PCIe Ultra Durable Armor und Q-Flash-Plus-Taste auf dem Board.","· AM4 · B550 · Micro-ATX · DDR4 · PCB Sapphire Black con franjas deportivas blancas, doble disipador XXL de aluminio y M.2 Armor.":"· AM4 · B550 · Micro-ATX · DDR4 · Sapphire-Black-Platine mit weißen Sportstreifen, doppeltem XXL-Aluminiumkühler und M.2 Armor."},"r":[["Número (\\d+)","Nummer $1"],["¡Felicidades (.*?) ?!","Glückwunsch, $1!"],["Placa (\\d+) / (\\d+)","Mainboard $1 / $2"],["Resultados de (.+)","Ergebnisse von $1"]]},
      el: {"t":{"Tiempo por etiqueta:":"Χρόνος ανά ετικέτα:","Tiempo por elemento:":"Χρόνος ανά στοιχείο:","Tiempo por componente:":"Χρόνος ανά εξάρτημα:","Tiempo:":"Χρόνος:","Sin tiempo":"Χωρίς όριο","⏱ Sin tiempo":"⏱ Χωρίς όριο","⏱ ¡Tiempo agotado!":"⏱ Ο χρόνος τελείωσε!","▶ Cómo se juega":"▶ Πώς παίζεται","Tiempo restante para colocar la siguiente etiqueta":"Χρόνος που απομένει για την επόμενη ετικέτα","Tiempo restante para localizar el elemento":"Χρόνος που απομένει για να βρεις το στοιχείο","Tiempo restante para localizar el componente":"Χρόνος που απομένει για να βρεις το εξάρτημα","Nivel de tiempo":"Επίπεδο χρόνου","Vídeo: cómo se juega":"Βίντεο: πώς παίζεται","Cerrar":"Κλείσιμο","Pantalla completa":"Πλήρης οθόνη","Siguiente":"Επόμενο","Reiniciar":"Από την αρχή","Participante":"Συμμετέχων","Participante:":"Συμμετέχων:","Cargando por Favor Espere...":"Φόρτωση, περιμένετε...","Sitio Web diseñado por Henry Gutierrez":"Ιστότοπος σχεδιασμένος από τον Henry Gutierrez","Placas Base AM4 B550":"Μητρικές AM4 B550","Test Interactivo":"Διαδραστικό τεστ","Identificación de Componentes de Placas Base":"Αναγνώριση εξαρτημάτων μητρικών","Detalles visuales realistas basados en modelos reales de PcComponentes: esquemas detallados de socket AM4, VRM con disipadores de aluminio, ranuras PCIe blindadas con Steel Armor, ranuras M.2 NVMe con Shield Frozr/Armor, códecs de audio aislados y puertos reales.":"Ρεαλιστικές λεπτομέρειες από πραγματικά μοντέλα του PcComponentes: λεπτομερής υποδοχή AM4, VRM με ψύκτρες αλουμινίου, υποδοχές PCIe ενισχυμένες με Steel Armor, υποδοχές M.2 NVMe με Shield Frozr/Armor, απομονωμένοι κωδικοποιητές ήχου και πραγματικές θύρες.","Nombre del participante":"Όνομα συμμετέχοντα","Escribe tu nombre...":"Γράψε το όνομά σου...","Comenzar Test":"Έναρξη τεστ","Ver resultados":"Δες τα αποτελέσματα","Resultados Finales":"Τελικά αποτελέσματα","Evaluación":"Αξιολόγηση","Excelente · Experto en Hardware":"Άριστα · Ειδικός hardware","Notable · Buen conocimiento":"Πολύ καλά · Καλές γνώσεις","Aprobado · Requiere práctica":"Επαρκώς · Χρειάζεται εξάσκηση","Repaso recomendado":"Συνιστάται επανάληψη","Resultados de la prueba":"Αποτελέσματα τεστ","Promedio Global":"Συνολικός μέσος όρος","Zócalo CPU AM4":"Υποδοχή CPU AM4","Ranuras RAM DDR4":"Υποδοχές RAM DDR4","Alimentación 24 pines":"Τροφοδοσία 24 ακίδων","Alimentación CPU 8 pines":"Τροφοδοσία CPU 8 ακίδων","Disipador VRM":"Ψύκτρα VRM","Ranura PCIe x16":"Υποδοχή PCIe x16","Ranura PCIe x1":"Υποδοχή PCIe x1","Ranura M.2 NVMe":"Υποδοχή M.2 NVMe","Puertos SATA":"Θύρες SATA","Panel trasero E/S":"Πίσω πάνελ Ε/Ε","Pila CMOS":"Μπαταρία CMOS","Cabezal USB 3.0":"Υποδοχή USB 3.0","Conector panel frontal":"Υποδοχή μπροστινού πάνελ","Módulo Wi-Fi":"Μονάδα Wi-Fi","Ventilador CPU":"Ανεμιστήρας CPU","Códec de audio":"Κωδικοποιητής ήχου","Chip BIOS":"Τσιπ BIOS","Audio frontal":"Μπροστινός ήχος","· AM4 · B550 · ATX · DDR4 · Formato ATX completo con disipador VRM extendido, M.2 Shield Frozr y PCIe con Steel Armor.":"· AM4 · B550 · ATX · DDR4 · Πλήρες ATX με εκτεταμένη ψύκτρα VRM, M.2 Shield Frozr και PCIe με Steel Armor.","· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Placa cuadrada Micro-ATX con diseño geométrico Cyber-Lines, Wi-Fi 6 integrado y ASUS SafeSlot Core.":"· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Τετράγωνη πλακέτα Micro-ATX με γεωμετρικό σχέδιο Cyber-Lines, ενσωματωμένο Wi-Fi 6 και ASUS SafeSlot Core.","· AM4 · B550 · Micro-ATX · DDR4 · Estética Aorus Falcon con VRM angular, PCIe Ultra Durable Armor y botón Q-Flash Plus en placa.":"· AM4 · B550 · Micro-ATX · DDR4 · Στυλ Aorus Falcon με γωνιώδες VRM, PCIe Ultra Durable Armor και κουμπί Q-Flash Plus στην πλακέτα.","· AM4 · B550 · Micro-ATX · DDR4 · PCB Sapphire Black con franjas deportivas blancas, doble disipador XXL de aluminio y M.2 Armor.":"· AM4 · B550 · Micro-ATX · DDR4 · Πλακέτα Sapphire Black με λευκές σπορ ρίγες, διπλή ψύκτρα XXL αλουμινίου και M.2 Armor."},"r":[["Número (\\d+)","Αριθμός $1"],["¡Felicidades (.*?) ?!","Συγχαρητήρια, $1!"],["Placa (\\d+) / (\\d+)","Πλακέτα $1 / $2"],["Resultados de (.+)","Αποτελέσματα του $1"]]},
      et: {"t":{"Tiempo por etiqueta:":"Aeg sildi kohta:","Tiempo por elemento:":"Aeg elemendi kohta:","Tiempo por componente:":"Aeg komponendi kohta:","Tiempo:":"Aeg:","Sin tiempo":"Piiranguta","⏱ Sin tiempo":"⏱ Piiranguta","⏱ ¡Tiempo agotado!":"⏱ Aeg sai otsa!","▶ Cómo se juega":"▶ Kuidas mängida","Tiempo restante para colocar la siguiente etiqueta":"Järgmise sildi paigutamiseks jäänud aeg","Tiempo restante para localizar el elemento":"Elemendi leidmiseks jäänud aeg","Tiempo restante para localizar el componente":"Komponendi leidmiseks jäänud aeg","Nivel de tiempo":"Ajatase","Vídeo: cómo se juega":"Video: kuidas mängida","Cerrar":"Sulge","Pantalla completa":"Täisekraan","Siguiente":"Edasi","Reiniciar":"Alusta uuesti","Participante":"Osaleja","Participante:":"Osaleja:","Cargando por Favor Espere...":"Laadimine, palun oota...","Sitio Web diseñado por Henry Gutierrez":"Veebisaidi kujundas Henry Gutierrez","Placas Base AM4 B550":"AM4 B550 emaplaadid","Test Interactivo":"Interaktiivne test","Identificación de Componentes de Placas Base":"Emaplaatide komponentide tuvastamine","Detalles visuales realistas basados en modelos reales de PcComponentes: esquemas detallados de socket AM4, VRM con disipadores de aluminio, ranuras PCIe blindadas con Steel Armor, ranuras M.2 NVMe con Shield Frozr/Armor, códecs de audio aislados y puertos reales.":"Realistlikud detailid PcComponentesi päris mudelite põhjal: üksikasjalik AM4-pesa, alumiiniumradiaatoritega VRM, Steel Armoriga tugevdatud PCIe-pesad, Shield Frozr/Armoriga M.2 NVMe-pesad, isoleeritud helikoodekid ja päris pordid.","Nombre del participante":"Osaleja nimi","Escribe tu nombre...":"Kirjuta oma nimi...","Comenzar Test":"Alusta testi","Ver resultados":"Vaata tulemusi","Resultados Finales":"Lõpptulemused","Evaluación":"Hinnang","Excelente · Experto en Hardware":"Suurepärane · Riistvaraekspert","Notable · Buen conocimiento":"Väga hea · Head teadmised","Aprobado · Requiere práctica":"Rahuldav · Vaja harjutada","Repaso recomendado":"Kordamine soovitatav","Resultados de la prueba":"Testi tulemused","Promedio Global":"Üldkeskmine","Zócalo CPU AM4":"AM4 protsessoripesa","Ranuras RAM DDR4":"DDR4 RAM-pesad","Alimentación 24 pines":"24-kontaktiline toide","Alimentación CPU 8 pines":"8-kontaktiline protsessori toide","Disipador VRM":"VRM-radiaator","Ranura PCIe x16":"PCIe x16 pesa","Ranura PCIe x1":"PCIe x1 pesa","Ranura M.2 NVMe":"M.2 NVMe pesa","Puertos SATA":"SATA-pordid","Panel trasero E/S":"Tagumine S/V-paneel","Pila CMOS":"CMOS-patarei","Cabezal USB 3.0":"USB 3.0 pistik","Conector panel frontal":"Esipaneeli pistik","Módulo Wi-Fi":"Wi-Fi moodul","Ventilador CPU":"Protsessori ventilaator","Códec de audio":"Helikoodek","Chip BIOS":"BIOS-i kiip","Audio frontal":"Eesmine heli","· AM4 · B550 · ATX · DDR4 · Formato ATX completo con disipador VRM extendido, M.2 Shield Frozr y PCIe con Steel Armor.":"· AM4 · B550 · ATX · DDR4 · Täismõõdus ATX pikendatud VRM-radiaatori, M.2 Shield Frozri ja Steel Armoriga PCIe-ga.","· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Placa cuadrada Micro-ATX con diseño geométrico Cyber-Lines, Wi-Fi 6 integrado y ASUS SafeSlot Core.":"· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Ruudukujuline Micro-ATX plaat geomeetrilise Cyber-Lines disaini, sisseehitatud Wi-Fi 6 ja ASUS SafeSlot Core'iga.","· AM4 · B550 · Micro-ATX · DDR4 · Estética Aorus Falcon con VRM angular, PCIe Ultra Durable Armor y botón Q-Flash Plus en placa.":"· AM4 · B550 · Micro-ATX · DDR4 · Aorus Falconi stiil nurgelise VRM-i, PCIe Ultra Durable Armori ja plaadil oleva Q-Flash Plus nupuga.","· AM4 · B550 · Micro-ATX · DDR4 · PCB Sapphire Black con franjas deportivas blancas, doble disipador XXL de aluminio y M.2 Armor.":"· AM4 · B550 · Micro-ATX · DDR4 · Sapphire Black trükkplaat valgete spordiribadega, kahekordne XXL alumiiniumradiaator ja M.2 Armor."},"r":[["Número (\\d+)","Number $1"],["¡Felicidades (.*?) ?!","Palju õnne, $1!"],["Placa (\\d+) / (\\d+)","Plaat $1 / $2"],["Resultados de (.+)","$1 tulemused"]]},
      fi: {"t":{"Tiempo por etiqueta:":"Aika per tarra:","Tiempo por elemento:":"Aika per kohde:","Tiempo por componente:":"Aika per komponentti:","Tiempo:":"Aika:","Sin tiempo":"Ei rajaa","⏱ Sin tiempo":"⏱ Ei rajaa","⏱ ¡Tiempo agotado!":"⏱ Aika loppui!","▶ Cómo se juega":"▶ Näin pelaat","Tiempo restante para colocar la siguiente etiqueta":"Aikaa jäljellä seuraavan tarran sijoittamiseen","Tiempo restante para localizar el elemento":"Aikaa jäljellä kohteen löytämiseen","Tiempo restante para localizar el componente":"Aikaa jäljellä komponentin löytämiseen","Nivel de tiempo":"Aikataso","Vídeo: cómo se juega":"Video: näin pelaat","Cerrar":"Sulje","Pantalla completa":"Koko näyttö","Siguiente":"Seuraava","Reiniciar":"Aloita alusta","Participante":"Osallistuja","Participante:":"Osallistuja:","Cargando por Favor Espere...":"Ladataan, odota...","Sitio Web diseñado por Henry Gutierrez":"Verkkosivun suunnittelija Henry Gutierrez","Placas Base AM4 B550":"AM4 B550 -emolevyt","Test Interactivo":"Interaktiivinen testi","Identificación de Componentes de Placas Base":"Emolevyjen komponenttien tunnistus","Detalles visuales realistas basados en modelos reales de PcComponentes: esquemas detallados de socket AM4, VRM con disipadores de aluminio, ranuras PCIe blindadas con Steel Armor, ranuras M.2 NVMe con Shield Frozr/Armor, códecs de audio aislados y puertos reales.":"Realistiset yksityiskohdat PcComponentesin oikeiden mallien pohjalta: tarkka AM4-kanta, VRM alumiinijäähdytteillä, Steel Armorilla vahvistetut PCIe-paikat, M.2 NVMe -paikat Shield Frozr/Armor-suojilla, eristetyt äänikoodekit ja oikeat portit.","Nombre del participante":"Osallistujan nimi","Escribe tu nombre...":"Kirjoita nimesi...","Comenzar Test":"Aloita testi","Ver resultados":"Näytä tulokset","Resultados Finales":"Lopputulokset","Evaluación":"Arvio","Excelente · Experto en Hardware":"Erinomainen · Laitteistoasiantuntija","Notable · Buen conocimiento":"Erittäin hyvä · Hyvät tiedot","Aprobado · Requiere práctica":"Hyväksytty · Tarvitsee harjoitusta","Repaso recomendado":"Kertausta suositellaan","Resultados de la prueba":"Testin tulokset","Promedio Global":"Kokonaiskeskiarvo","Zócalo CPU AM4":"AM4-suoritinkanta","Ranuras RAM DDR4":"DDR4-RAM-paikat","Alimentación 24 pines":"24-nastainen virta","Alimentación CPU 8 pines":"8-nastainen suorittimen virta","Disipador VRM":"VRM-jäähdytin","Ranura PCIe x16":"PCIe x16 -paikka","Ranura PCIe x1":"PCIe x1 -paikka","Ranura M.2 NVMe":"M.2 NVMe -paikka","Puertos SATA":"SATA-portit","Panel trasero E/S":"Takapaneelin I/O","Pila CMOS":"CMOS-paristo","Cabezal USB 3.0":"USB 3.0 -liitin","Conector panel frontal":"Etupaneelin liitin","Módulo Wi-Fi":"Wi-Fi-moduuli","Ventilador CPU":"Suorittimen tuuletin","Códec de audio":"Äänikoodekki","Chip BIOS":"BIOS-piiri","Audio frontal":"Etupaneelin ääni","· AM4 · B550 · ATX · DDR4 · Formato ATX completo con disipador VRM extendido, M.2 Shield Frozr y PCIe con Steel Armor.":"· AM4 · B550 · ATX · DDR4 · Täysikokoinen ATX, jatkettu VRM-jäähdytin, M.2 Shield Frozr ja Steel Armor -PCIe.","· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Placa cuadrada Micro-ATX con diseño geométrico Cyber-Lines, Wi-Fi 6 integrado y ASUS SafeSlot Core.":"· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Neliön muotoinen Micro-ATX-levy, geometrinen Cyber-Lines-muotoilu, sisäänrakennettu Wi-Fi 6 ja ASUS SafeSlot Core.","· AM4 · B550 · Micro-ATX · DDR4 · Estética Aorus Falcon con VRM angular, PCIe Ultra Durable Armor y botón Q-Flash Plus en placa.":"· AM4 · B550 · Micro-ATX · DDR4 · Aorus Falcon -tyyli, kulmikas VRM, PCIe Ultra Durable Armor ja Q-Flash Plus -painike levyllä.","· AM4 · B550 · Micro-ATX · DDR4 · PCB Sapphire Black con franjas deportivas blancas, doble disipador XXL de aluminio y M.2 Armor.":"· AM4 · B550 · Micro-ATX · DDR4 · Sapphire Black -piirilevy valkoisilla urheiluraidoilla, kaksois-XXL-alumiinijäähdytin ja M.2 Armor."},"r":[["Número (\\d+)","Numero $1"],["¡Felicidades (.*?) ?!","Onnittelut, $1!"],["Placa (\\d+) / (\\d+)","Levy $1 / $2"],["Resultados de (.+)","Tulokset: $1"]]},
      fr: {"t":{"Tiempo por etiqueta:":"Temps par étiquette :","Tiempo por elemento:":"Temps par élément :","Tiempo por componente:":"Temps par composant :","Tiempo:":"Temps :","Sin tiempo":"Sans limite","⏱ Sin tiempo":"⏱ Sans limite","⏱ ¡Tiempo agotado!":"⏱ Temps écoulé !","▶ Cómo se juega":"▶ Comment jouer","Tiempo restante para colocar la siguiente etiqueta":"Temps restant pour placer l'étiquette suivante","Tiempo restante para localizar el elemento":"Temps restant pour trouver l'élément","Tiempo restante para localizar el componente":"Temps restant pour trouver le composant","Nivel de tiempo":"Niveau de temps","Vídeo: cómo se juega":"Vidéo : comment jouer","Cerrar":"Fermer","Pantalla completa":"Plein écran","Siguiente":"Suivant","Reiniciar":"Recommencer","Participante:":"Participant :","Cargando por Favor Espere...":"Chargement, veuillez patienter...","Sitio Web diseñado por Henry Gutierrez":"Site web conçu par Henry Gutierrez","Placas Base AM4 B550":"Cartes mères AM4 B550","Test Interactivo":"Test interactif","Identificación de Componentes de Placas Base":"Identification des composants des cartes mères","Detalles visuales realistas basados en modelos reales de PcComponentes: esquemas detallados de socket AM4, VRM con disipadores de aluminio, ranuras PCIe blindadas con Steel Armor, ranuras M.2 NVMe con Shield Frozr/Armor, códecs de audio aislados y puertos reales.":"Détails visuels réalistes basés sur de vrais modèles de PcComponentes : socket AM4 détaillé, VRM avec dissipateurs en aluminium, slots PCIe renforcés Steel Armor, slots M.2 NVMe avec Shield Frozr/Armor, codecs audio isolés et vrais ports.","Nombre del participante":"Nom du participant","Escribe tu nombre...":"Écris ton nom...","Comenzar Test":"Commencer le test","Ver resultados":"Voir les résultats","Resultados Finales":"Résultats finaux","Evaluación":"Évaluation","Excelente · Experto en Hardware":"Excellent · Expert en matériel","Notable · Buen conocimiento":"Très bien · Bonnes connaissances","Aprobado · Requiere práctica":"Réussi · Doit s'entraîner","Repaso recomendado":"Révision recommandée","Resultados de la prueba":"Résultats du test","Promedio Global":"Moyenne générale","Zócalo CPU AM4":"Socket CPU AM4","Ranuras RAM DDR4":"Emplacements RAM DDR4","Alimentación 24 pines":"Alimentation 24 broches","Alimentación CPU 8 pines":"Alimentation CPU 8 broches","Disipador VRM":"Dissipateur VRM","Ranura PCIe x16":"Slot PCIe x16","Ranura PCIe x1":"Slot PCIe x1","Ranura M.2 NVMe":"Slot M.2 NVMe","Puertos SATA":"Ports SATA","Panel trasero E/S":"Panneau E/S arrière","Pila CMOS":"Pile CMOS","Cabezal USB 3.0":"Connecteur interne USB 3.0","Conector panel frontal":"Connecteur du panneau avant","Módulo Wi-Fi":"Module Wi-Fi","Ventilador CPU":"Ventilateur CPU","Códec de audio":"Codec audio","Chip BIOS":"Puce BIOS","Audio frontal":"Audio en façade","· AM4 · B550 · ATX · DDR4 · Formato ATX completo con disipador VRM extendido, M.2 Shield Frozr y PCIe con Steel Armor.":"· AM4 · B550 · ATX · DDR4 · Format ATX complet avec dissipateur VRM étendu, M.2 Shield Frozr et PCIe avec Steel Armor.","· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Placa cuadrada Micro-ATX con diseño geométrico Cyber-Lines, Wi-Fi 6 integrado y ASUS SafeSlot Core.":"· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Carte Micro-ATX carrée au design géométrique Cyber-Lines, Wi-Fi 6 intégré et ASUS SafeSlot Core.","· AM4 · B550 · Micro-ATX · DDR4 · Estética Aorus Falcon con VRM angular, PCIe Ultra Durable Armor y botón Q-Flash Plus en placa.":"· AM4 · B550 · Micro-ATX · DDR4 · Style Aorus Falcon avec VRM anguleux, PCIe Ultra Durable Armor et bouton Q-Flash Plus sur la carte.","· AM4 · B550 · Micro-ATX · DDR4 · PCB Sapphire Black con franjas deportivas blancas, doble disipador XXL de aluminio y M.2 Armor.":"· AM4 · B550 · Micro-ATX · DDR4 · PCB Sapphire Black à bandes sportives blanches, double dissipateur XXL en aluminium et M.2 Armor."},"r":[["Número (\\d+)","Numéro $1"],["¡Felicidades (.*?) ?!","Félicitations, $1 !"],["Placa (\\d+) / (\\d+)","Carte $1 / $2"],["Resultados de (.+)","Résultats de $1"]]},
      ga: {"t":{"Tiempo por etiqueta:":"Am in aghaidh an lipéid:","Tiempo por elemento:":"Am in aghaidh na míre:","Tiempo por componente:":"Am in aghaidh na comhpháirte:","Tiempo:":"Am:","Sin tiempo":"Gan teorainn","⏱ Sin tiempo":"⏱ Gan teorainn","⏱ ¡Tiempo agotado!":"⏱ Tá an t-am istigh!","▶ Cómo se juega":"▶ Conas imirt","Tiempo restante para colocar la siguiente etiqueta":"An t-am atá fágtha chun an chéad lipéad eile a chur","Tiempo restante para localizar el elemento":"An t-am atá fágtha chun an mhír a aimsiú","Tiempo restante para localizar el componente":"An t-am atá fágtha chun an chomhpháirt a aimsiú","Nivel de tiempo":"Leibhéal ama","Vídeo: cómo se juega":"Físeán: conas imirt","Cerrar":"Dún","Pantalla completa":"Lánscáileán","Siguiente":"Ar aghaidh","Reiniciar":"Tosaigh arís","Participante":"Rannpháirtí","Participante:":"Rannpháirtí:","Cargando por Favor Espere...":"Á lódáil, fan go fóill...","Sitio Web diseñado por Henry Gutierrez":"Suíomh gréasáin deartha ag Henry Gutierrez","Placas Base AM4 B550":"Máthairchláir AM4 B550","Test Interactivo":"Triail idirghníomhach","Identificación de Componentes de Placas Base":"Comhpháirteanna máthairchlár a aithint","Detalles visuales realistas basados en modelos reales de PcComponentes: esquemas detallados de socket AM4, VRM con disipadores de aluminio, ranuras PCIe blindadas con Steel Armor, ranuras M.2 NVMe con Shield Frozr/Armor, códecs de audio aislados y puertos reales.":"Mionsonraí réadúla bunaithe ar mhúnlaí fíora PcComponentes: soicéad AM4 mionsonraithe, VRM le doirtil teasa alúmanaim, sliotáin PCIe treisithe le Steel Armor, sliotáin M.2 NVMe le Shield Frozr/Armor, codecanna fuaime inslithe agus poirt fhíora.","Nombre del participante":"Ainm an rannpháirtí","Escribe tu nombre...":"Scríobh d'ainm...","Comenzar Test":"Tosaigh an triail","Ver resultados":"Féach ar na torthaí","Resultados Finales":"Torthaí deiridh","Evaluación":"Measúnú","Excelente · Experto en Hardware":"Ar fheabhas · Saineolaí crua-earraí","Notable · Buen conocimiento":"An-mhaith · Eolas maith","Aprobado · Requiere práctica":"Sásúil · Tuilleadh cleachtaidh ag teastáil","Repaso recomendado":"Athbhreithniú molta","Resultados de la prueba":"Torthaí na trialach","Promedio Global":"Meán iomlán","Zócalo CPU AM4":"Soicéad LAP AM4","Ranuras RAM DDR4":"Sliotáin RAM DDR4","Alimentación 24 pines":"Cumhacht 24 bioráin","Alimentación CPU 8 pines":"Cumhacht LAP 8 bioráin","Disipador VRM":"Doirteal teasa VRM","Ranura PCIe x16":"Sliotán PCIe x16","Ranura PCIe x1":"Sliotán PCIe x1","Ranura M.2 NVMe":"Sliotán M.2 NVMe","Puertos SATA":"Poirt SATA","Panel trasero E/S":"Painéal I/A cúil","Pila CMOS":"Ceallra CMOS","Cabezal USB 3.0":"Nascóir USB 3.0","Conector panel frontal":"Nascóir an phainéil tosaigh","Módulo Wi-Fi":"Modúl Wi-Fi","Ventilador CPU":"Gaothrán LAP","Códec de audio":"Codec fuaime","Chip BIOS":"Slis BIOS","Audio frontal":"Fuaim tosaigh","· AM4 · B550 · ATX · DDR4 · Formato ATX completo con disipador VRM extendido, M.2 Shield Frozr y PCIe con Steel Armor.":"· AM4 · B550 · ATX · DDR4 · Formáid iomlán ATX le doirteal teasa VRM sínte, M.2 Shield Frozr agus PCIe le Steel Armor.","· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Placa cuadrada Micro-ATX con diseño geométrico Cyber-Lines, Wi-Fi 6 integrado y ASUS SafeSlot Core.":"· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Clár cearnógach Micro-ATX le dearadh geoiméadrach Cyber-Lines, Wi-Fi 6 ionsuite agus ASUS SafeSlot Core.","· AM4 · B550 · Micro-ATX · DDR4 · Estética Aorus Falcon con VRM angular, PCIe Ultra Durable Armor y botón Q-Flash Plus en placa.":"· AM4 · B550 · Micro-ATX · DDR4 · Stíl Aorus Falcon le VRM uilleach, PCIe Ultra Durable Armor agus cnaipe Q-Flash Plus ar an gclár.","· AM4 · B550 · Micro-ATX · DDR4 · PCB Sapphire Black con franjas deportivas blancas, doble disipador XXL de aluminio y M.2 Armor.":"· AM4 · B550 · Micro-ATX · DDR4 · PCB Sapphire Black le stríocaí spóirt bána, doirteal teasa dúbailte XXL alúmanaim agus M.2 Armor."},"r":[["Número (\\d+)","Uimhir $1"],["¡Felicidades (.*?) ?!","Comhghairdeas, $1!"],["Placa (\\d+) / (\\d+)","Clár $1 / $2"],["Resultados de (.+)","Torthaí $1"]]},
      hr: {"t":{"Tiempo por etiqueta:":"Vrijeme po oznaci:","Tiempo por elemento:":"Vrijeme po elementu:","Tiempo por componente:":"Vrijeme po komponenti:","Tiempo:":"Vrijeme:","Sin tiempo":"Bez ograničenja","⏱ Sin tiempo":"⏱ Bez ograničenja","⏱ ¡Tiempo agotado!":"⏱ Vrijeme je isteklo!","▶ Cómo se juega":"▶ Kako se igra","Tiempo restante para colocar la siguiente etiqueta":"Preostalo vrijeme za postavljanje sljedeće oznake","Tiempo restante para localizar el elemento":"Preostalo vrijeme za pronalazak elementa","Tiempo restante para localizar el componente":"Preostalo vrijeme za pronalazak komponente","Nivel de tiempo":"Razina vremena","Vídeo: cómo se juega":"Video: kako se igra","Cerrar":"Zatvori","Pantalla completa":"Cijeli zaslon","Siguiente":"Dalje","Reiniciar":"Počni ispočetka","Participante":"Sudionik","Participante:":"Sudionik:","Cargando por Favor Espere...":"Učitavanje, pričekajte...","Sitio Web diseñado por Henry Gutierrez":"Web-stranicu dizajnirao Henry Gutierrez","Placas Base AM4 B550":"AM4 B550 matične ploče","Test Interactivo":"Interaktivni test","Identificación de Componentes de Placas Base":"Prepoznavanje komponenti matičnih ploča","Detalles visuales realistas basados en modelos reales de PcComponentes: esquemas detallados de socket AM4, VRM con disipadores de aluminio, ranuras PCIe blindadas con Steel Armor, ranuras M.2 NVMe con Shield Frozr/Armor, códecs de audio aislados y puertos reales.":"Realistični detalji prema stvarnim modelima iz PcComponentesa: detaljno AM4 podnožje, VRM s aluminijskim hladnjacima, PCIe utori ojačani Steel Armorom, M.2 NVMe utori sa Shield Frozr/Armor, izolirani audio kodeci i stvarni portovi.","Nombre del participante":"Ime sudionika","Escribe tu nombre...":"Upiši svoje ime...","Comenzar Test":"Započni test","Ver resultados":"Pogledaj rezultate","Resultados Finales":"Konačni rezultati","Evaluación":"Ocjena","Excelente · Experto en Hardware":"Izvrsno · Stručnjak za hardver","Notable · Buen conocimiento":"Vrlo dobro · Dobro znanje","Aprobado · Requiere práctica":"Dovoljno · Potrebna vježba","Repaso recomendado":"Preporučuje se ponavljanje","Resultados de la prueba":"Rezultati testa","Promedio Global":"Ukupni prosjek","Zócalo CPU AM4":"AM4 podnožje procesora","Ranuras RAM DDR4":"DDR4 RAM utori","Alimentación 24 pines":"24-pinsko napajanje","Alimentación CPU 8 pines":"8-pinsko napajanje procesora","Disipador VRM":"VRM hladnjak","Ranura PCIe x16":"PCIe x16 utor","Ranura PCIe x1":"PCIe x1 utor","Ranura M.2 NVMe":"M.2 NVMe utor","Puertos SATA":"SATA portovi","Panel trasero E/S":"Stražnja U/I ploča","Pila CMOS":"CMOS baterija","Cabezal USB 3.0":"USB 3.0 priključak","Conector panel frontal":"Priključak prednje ploče","Módulo Wi-Fi":"Wi-Fi modul","Ventilador CPU":"Ventilator procesora","Códec de audio":"Audio kodek","Chip BIOS":"BIOS čip","Audio frontal":"Prednji zvuk","· AM4 · B550 · ATX · DDR4 · Formato ATX completo con disipador VRM extendido, M.2 Shield Frozr y PCIe con Steel Armor.":"· AM4 · B550 · ATX · DDR4 · Puni ATX format s produženim VRM hladnjakom, M.2 Shield Frozr i PCIe sa Steel Armorom.","· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Placa cuadrada Micro-ATX con diseño geométrico Cyber-Lines, Wi-Fi 6 integrado y ASUS SafeSlot Core.":"· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Kvadratna Micro-ATX ploča s geometrijskim dizajnom Cyber-Lines, ugrađenim Wi-Fi 6 i ASUS SafeSlot Core.","· AM4 · B550 · Micro-ATX · DDR4 · Estética Aorus Falcon con VRM angular, PCIe Ultra Durable Armor y botón Q-Flash Plus en placa.":"· AM4 · B550 · Micro-ATX · DDR4 · Stil Aorus Falcon s uglatim VRM-om, PCIe Ultra Durable Armor i gumbom Q-Flash Plus na ploči.","· AM4 · B550 · Micro-ATX · DDR4 · PCB Sapphire Black con franjas deportivas blancas, doble disipador XXL de aluminio y M.2 Armor.":"· AM4 · B550 · Micro-ATX · DDR4 · Tiskana pločica Sapphire Black s bijelim sportskim prugama, dvostrukim XXL aluminijskim hladnjakom i M.2 Armor."},"r":[["Número (\\d+)","Broj $1"],["¡Felicidades (.*?) ?!","Čestitamo, $1!"],["Placa (\\d+) / (\\d+)","Ploča $1 / $2"],["Resultados de (.+)","Rezultati: $1"]]},
      hu: {"t":{"Tiempo por etiqueta:":"Idő címkénként:","Tiempo por elemento:":"Idő elemenként:","Tiempo por componente:":"Idő alkatrészenként:","Tiempo:":"Idő:","Sin tiempo":"Nincs korlát","⏱ Sin tiempo":"⏱ Nincs korlát","⏱ ¡Tiempo agotado!":"⏱ Lejárt az idő!","▶ Cómo se juega":"▶ Így kell játszani","Tiempo restante para colocar la siguiente etiqueta":"Hátralévő idő a következő címke elhelyezésére","Tiempo restante para localizar el elemento":"Hátralévő idő az elem megtalálására","Tiempo restante para localizar el componente":"Hátralévő idő az alkatrész megtalálására","Nivel de tiempo":"Időszint","Vídeo: cómo se juega":"Videó: így kell játszani","Cerrar":"Bezárás","Pantalla completa":"Teljes képernyő","Siguiente":"Tovább","Reiniciar":"Újrakezdés","Participante":"Résztvevő","Participante:":"Résztvevő:","Cargando por Favor Espere...":"Betöltés, kérlek várj...","Sitio Web diseñado por Henry Gutierrez":"A weboldalt Henry Gutierrez tervezte","Placas Base AM4 B550":"AM4 B550 alaplapok","Test Interactivo":"Interaktív teszt","Identificación de Componentes de Placas Base":"Alaplapi alkatrészek felismerése","Detalles visuales realistas basados en modelos reales de PcComponentes: esquemas detallados de socket AM4, VRM con disipadores de aluminio, ranuras PCIe blindadas con Steel Armor, ranuras M.2 NVMe con Shield Frozr/Armor, códecs de audio aislados y puertos reales.":"Valósághű részletek a PcComponentes valódi modelljei alapján: részletes AM4-foglalat, alumínium hűtőbordás VRM, Steel Armorral erősített PCIe-foglalatok, Shield Frozr/Armor M.2 NVMe-foglalatok, szigetelt hangkodekek és valódi portok.","Nombre del participante":"A résztvevő neve","Escribe tu nombre...":"Írd be a neved...","Comenzar Test":"Teszt indítása","Ver resultados":"Eredmények megtekintése","Resultados Finales":"Végeredmény","Evaluación":"Értékelés","Excelente · Experto en Hardware":"Kiváló · Hardverszakértő","Notable · Buen conocimiento":"Nagyon jó · Jó tudás","Aprobado · Requiere práctica":"Elégséges · Gyakorlás kell","Repaso recomendado":"Ismétlés ajánlott","Resultados de la prueba":"A teszt eredményei","Promedio Global":"Összesített átlag","Zócalo CPU AM4":"AM4 CPU-foglalat","Ranuras RAM DDR4":"DDR4 RAM-foglalatok","Alimentación 24 pines":"24 tűs tápellátás","Alimentación CPU 8 pines":"8 tűs CPU-tápellátás","Disipador VRM":"VRM-hűtőborda","Ranura PCIe x16":"PCIe x16 foglalat","Ranura PCIe x1":"PCIe x1 foglalat","Ranura M.2 NVMe":"M.2 NVMe foglalat","Puertos SATA":"SATA-portok","Panel trasero E/S":"Hátsó I/O-panel","Pila CMOS":"CMOS-elem","Cabezal USB 3.0":"USB 3.0 csatlakozó","Conector panel frontal":"Előlapi csatlakozó","Módulo Wi-Fi":"Wi-Fi-modul","Ventilador CPU":"CPU-ventilátor","Códec de audio":"Hangkodek","Chip BIOS":"BIOS-chip","Audio frontal":"Előlapi hang","· AM4 · B550 · ATX · DDR4 · Formato ATX completo con disipador VRM extendido, M.2 Shield Frozr y PCIe con Steel Armor.":"· AM4 · B550 · ATX · DDR4 · Teljes ATX formátum meghosszabbított VRM-hűtővel, M.2 Shield Frozr és Steel Armor PCIe.","· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Placa cuadrada Micro-ATX con diseño geométrico Cyber-Lines, Wi-Fi 6 integrado y ASUS SafeSlot Core.":"· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Négyzetes Micro-ATX lap geometrikus Cyber-Lines dizájnnal, beépített Wi-Fi 6-tal és ASUS SafeSlot Core-ral.","· AM4 · B550 · Micro-ATX · DDR4 · Estética Aorus Falcon con VRM angular, PCIe Ultra Durable Armor y botón Q-Flash Plus en placa.":"· AM4 · B550 · Micro-ATX · DDR4 · Aorus Falcon stílus szögletes VRM-mel, PCIe Ultra Durable Armorral és Q-Flash Plus gombbal a lapon.","· AM4 · B550 · Micro-ATX · DDR4 · PCB Sapphire Black con franjas deportivas blancas, doble disipador XXL de aluminio y M.2 Armor.":"· AM4 · B550 · Micro-ATX · DDR4 · Sapphire Black NYÁK fehér sportcsíkokkal, dupla XXL alumínium hűtővel és M.2 Armorral."},"r":[["Número (\\d+)","$1. szám"],["¡Felicidades (.*?) ?!","Gratulálunk, $1!"],["Placa (\\d+) / (\\d+)","Lap $1 / $2"],["Resultados de (.+)","$1 eredményei"]]},
      it: {"t":{"Tiempo por etiqueta:":"Tempo per etichetta:","Tiempo por elemento:":"Tempo per elemento:","Tiempo por componente:":"Tempo per componente:","Tiempo:":"Tempo:","Sin tiempo":"Senza limite","⏱ Sin tiempo":"⏱ Senza limite","⏱ ¡Tiempo agotado!":"⏱ Tempo scaduto!","▶ Cómo se juega":"▶ Come si gioca","Tiempo restante para colocar la siguiente etiqueta":"Tempo rimasto per collocare la prossima etichetta","Tiempo restante para localizar el elemento":"Tempo rimasto per trovare l'elemento","Tiempo restante para localizar el componente":"Tempo rimasto per trovare il componente","Nivel de tiempo":"Livello di tempo","Vídeo: cómo se juega":"Video: come si gioca","Cerrar":"Chiudi","Pantalla completa":"Schermo intero","Siguiente":"Avanti","Reiniciar":"Ricomincia","Participante":"Partecipante","Participante:":"Partecipante:","Cargando por Favor Espere...":"Caricamento, attendere...","Sitio Web diseñado por Henry Gutierrez":"Sito web progettato da Henry Gutierrez","Placas Base AM4 B550":"Schede madri AM4 B550","Test Interactivo":"Test interattivo","Identificación de Componentes de Placas Base":"Identificazione dei componenti delle schede madri","Detalles visuales realistas basados en modelos reales de PcComponentes: esquemas detallados de socket AM4, VRM con disipadores de aluminio, ranuras PCIe blindadas con Steel Armor, ranuras M.2 NVMe con Shield Frozr/Armor, códecs de audio aislados y puertos reales.":"Dettagli realistici basati su modelli reali di PcComponentes: socket AM4 dettagliato, VRM con dissipatori in alluminio, slot PCIe rinforzati Steel Armor, slot M.2 NVMe con Shield Frozr/Armor, codec audio isolati e porte reali.","Nombre del participante":"Nome del partecipante","Escribe tu nombre...":"Scrivi il tuo nome...","Comenzar Test":"Inizia il test","Ver resultados":"Vedi i risultati","Resultados Finales":"Risultati finali","Evaluación":"Valutazione","Excelente · Experto en Hardware":"Eccellente · Esperto di hardware","Notable · Buen conocimiento":"Molto buono · Buona conoscenza","Aprobado · Requiere práctica":"Sufficiente · Serve pratica","Repaso recomendado":"Ripasso consigliato","Resultados de la prueba":"Risultati del test","Promedio Global":"Media generale","Zócalo CPU AM4":"Socket CPU AM4","Ranuras RAM DDR4":"Slot RAM DDR4","Alimentación 24 pines":"Alimentazione a 24 pin","Alimentación CPU 8 pines":"Alimentazione CPU a 8 pin","Disipador VRM":"Dissipatore VRM","Ranura PCIe x16":"Slot PCIe x16","Ranura PCIe x1":"Slot PCIe x1","Ranura M.2 NVMe":"Slot M.2 NVMe","Puertos SATA":"Porte SATA","Panel trasero E/S":"Pannello I/O posteriore","Pila CMOS":"Batteria CMOS","Cabezal USB 3.0":"Header USB 3.0","Conector panel frontal":"Connettore del pannello frontale","Módulo Wi-Fi":"Modulo Wi-Fi","Ventilador CPU":"Ventola CPU","Códec de audio":"Codec audio","Chip BIOS":"Chip BIOS","Audio frontal":"Audio frontale","· AM4 · B550 · ATX · DDR4 · Formato ATX completo con disipador VRM extendido, M.2 Shield Frozr y PCIe con Steel Armor.":"· AM4 · B550 · ATX · DDR4 · Formato ATX completo con dissipatore VRM esteso, M.2 Shield Frozr e PCIe con Steel Armor.","· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Placa cuadrada Micro-ATX con diseño geométrico Cyber-Lines, Wi-Fi 6 integrado y ASUS SafeSlot Core.":"· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Scheda Micro-ATX quadrata con design geometrico Cyber-Lines, Wi-Fi 6 integrato e ASUS SafeSlot Core.","· AM4 · B550 · Micro-ATX · DDR4 · Estética Aorus Falcon con VRM angular, PCIe Ultra Durable Armor y botón Q-Flash Plus en placa.":"· AM4 · B550 · Micro-ATX · DDR4 · Stile Aorus Falcon con VRM angolare, PCIe Ultra Durable Armor e pulsante Q-Flash Plus sulla scheda.","· AM4 · B550 · Micro-ATX · DDR4 · PCB Sapphire Black con franjas deportivas blancas, doble disipador XXL de aluminio y M.2 Armor.":"· AM4 · B550 · Micro-ATX · DDR4 · PCB Sapphire Black con strisce sportive bianche, doppio dissipatore XXL in alluminio e M.2 Armor."},"r":[["Número (\\d+)","Numero $1"],["¡Felicidades (.*?) ?!","Complimenti, $1!"],["Placa (\\d+) / (\\d+)","Scheda $1 / $2"],["Resultados de (.+)","Risultati di $1"]]},
      lt: {"t":{"Tiempo por etiqueta:":"Laikas vienai etiketei:","Tiempo por elemento:":"Laikas vienam elementui:","Tiempo por componente:":"Laikas vienam komponentui:","Tiempo:":"Laikas:","Sin tiempo":"Be apribojimo","⏱ Sin tiempo":"⏱ Be apribojimo","⏱ ¡Tiempo agotado!":"⏱ Laikas baigėsi!","▶ Cómo se juega":"▶ Kaip žaisti","Tiempo restante para colocar la siguiente etiqueta":"Likęs laikas kitai etiketei padėti","Tiempo restante para localizar el elemento":"Likęs laikas elementui rasti","Tiempo restante para localizar el componente":"Likęs laikas komponentui rasti","Nivel de tiempo":"Laiko lygis","Vídeo: cómo se juega":"Vaizdo įrašas: kaip žaisti","Cerrar":"Uždaryti","Pantalla completa":"Visas ekranas","Siguiente":"Toliau","Reiniciar":"Pradėti iš naujo","Participante":"Dalyvis","Participante:":"Dalyvis:","Cargando por Favor Espere...":"Įkeliama, palaukite...","Sitio Web diseñado por Henry Gutierrez":"Svetainę sukūrė Henry Gutierrez","Placas Base AM4 B550":"AM4 B550 pagrindinės plokštės","Test Interactivo":"Interaktyvus testas","Identificación de Componentes de Placas Base":"Pagrindinių plokščių komponentų atpažinimas","Detalles visuales realistas basados en modelos reales de PcComponentes: esquemas detallados de socket AM4, VRM con disipadores de aluminio, ranuras PCIe blindadas con Steel Armor, ranuras M.2 NVMe con Shield Frozr/Armor, códecs de audio aislados y puertos reales.":"Realistiškos detalės pagal tikrus PcComponentes modelius: detalus AM4 lizdas, VRM su aliuminio radiatoriais, Steel Armor sustiprinti PCIe lizdai, M.2 NVMe lizdai su Shield Frozr/Armor, izoliuoti garso kodekai ir tikri prievadai.","Nombre del participante":"Dalyvio vardas","Escribe tu nombre...":"Įrašyk savo vardą...","Comenzar Test":"Pradėti testą","Ver resultados":"Žiūrėti rezultatus","Resultados Finales":"Galutiniai rezultatai","Evaluación":"Įvertinimas","Excelente · Experto en Hardware":"Puikiai · Aparatinės įrangos ekspertas","Notable · Buen conocimiento":"Labai gerai · Geros žinios","Aprobado · Requiere práctica":"Patenkinamai · Reikia pasipraktikuoti","Repaso recomendado":"Rekomenduojama pakartoti","Resultados de la prueba":"Testo rezultatai","Promedio Global":"Bendras vidurkis","Zócalo CPU AM4":"AM4 CPU lizdas","Ranuras RAM DDR4":"DDR4 RAM lizdai","Alimentación 24 pines":"24 kontaktų maitinimas","Alimentación CPU 8 pines":"8 kontaktų CPU maitinimas","Disipador VRM":"VRM radiatorius","Ranura PCIe x16":"PCIe x16 lizdas","Ranura PCIe x1":"PCIe x1 lizdas","Ranura M.2 NVMe":"M.2 NVMe lizdas","Puertos SATA":"SATA prievadai","Panel trasero E/S":"Galinis I/O skydelis","Pila CMOS":"CMOS baterija","Cabezal USB 3.0":"USB 3.0 jungtis","Conector panel frontal":"Priekinio skydelio jungtis","Módulo Wi-Fi":"Wi-Fi modulis","Ventilador CPU":"CPU ventiliatorius","Códec de audio":"Garso kodekas","Chip BIOS":"BIOS lustas","Audio frontal":"Priekinis garsas","· AM4 · B550 · ATX · DDR4 · Formato ATX completo con disipador VRM extendido, M.2 Shield Frozr y PCIe con Steel Armor.":"· AM4 · B550 · ATX · DDR4 · Visas ATX formatas su pailgintu VRM radiatoriumi, M.2 Shield Frozr ir PCIe su Steel Armor.","· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Placa cuadrada Micro-ATX con diseño geométrico Cyber-Lines, Wi-Fi 6 integrado y ASUS SafeSlot Core.":"· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Kvadratinė Micro-ATX plokštė su geometriniu Cyber-Lines dizainu, integruotu Wi-Fi 6 ir ASUS SafeSlot Core.","· AM4 · B550 · Micro-ATX · DDR4 · Estética Aorus Falcon con VRM angular, PCIe Ultra Durable Armor y botón Q-Flash Plus en placa.":"· AM4 · B550 · Micro-ATX · DDR4 · Aorus Falcon stilius su kampuotu VRM, PCIe Ultra Durable Armor ir Q-Flash Plus mygtuku plokštėje.","· AM4 · B550 · Micro-ATX · DDR4 · PCB Sapphire Black con franjas deportivas blancas, doble disipador XXL de aluminio y M.2 Armor.":"· AM4 · B550 · Micro-ATX · DDR4 · Sapphire Black plokštė su baltomis sportinėmis juostomis, dvigubu XXL aliuminio radiatoriumi ir M.2 Armor."},"r":[["Número (\\d+)","Numeris $1"],["¡Felicidades (.*?) ?!","Sveikiname, $1!"],["Placa (\\d+) / (\\d+)","Plokštė $1 / $2"],["Resultados de (.+)","$1 rezultatai"]]},
      lv: {"t":{"Tiempo por etiqueta:":"Laiks uz etiķeti:","Tiempo por elemento:":"Laiks uz elementu:","Tiempo por componente:":"Laiks uz komponentu:","Tiempo:":"Laiks:","Sin tiempo":"Bez ierobežojuma","⏱ Sin tiempo":"⏱ Bez ierobežojuma","⏱ ¡Tiempo agotado!":"⏱ Laiks beidzies!","▶ Cómo se juega":"▶ Kā spēlēt","Tiempo restante para colocar la siguiente etiqueta":"Atlikušais laiks nākamās etiķetes novietošanai","Tiempo restante para localizar el elemento":"Atlikušais laiks elementa atrašanai","Tiempo restante para localizar el componente":"Atlikušais laiks komponenta atrašanai","Nivel de tiempo":"Laika līmenis","Vídeo: cómo se juega":"Video: kā spēlēt","Cerrar":"Aizvērt","Pantalla completa":"Pilnekrāns","Siguiente":"Tālāk","Reiniciar":"Sākt no jauna","Participante":"Dalībnieks","Participante:":"Dalībnieks:","Cargando por Favor Espere...":"Ielādē, lūdzu, uzgaidiet...","Sitio Web diseñado por Henry Gutierrez":"Vietni izstrādāja Henry Gutierrez","Placas Base AM4 B550":"AM4 B550 mātesplates","Test Interactivo":"Interaktīvs tests","Identificación de Componentes de Placas Base":"Mātesplašu komponentu atpazīšana","Detalles visuales realistas basados en modelos reales de PcComponentes: esquemas detallados de socket AM4, VRM con disipadores de aluminio, ranuras PCIe blindadas con Steel Armor, ranuras M.2 NVMe con Shield Frozr/Armor, códecs de audio aislados y puertos reales.":"Reālistiskas detaļas pēc īstiem PcComponentes modeļiem: detalizēta AM4 ligzda, VRM ar alumīnija radiatoriem, ar Steel Armor pastiprināti PCIe sloti, M.2 NVMe sloti ar Shield Frozr/Armor, izolēti audio kodeki un īsti porti.","Nombre del participante":"Dalībnieka vārds","Escribe tu nombre...":"Ieraksti savu vārdu...","Comenzar Test":"Sākt testu","Ver resultados":"Skatīt rezultātus","Resultados Finales":"Galīgie rezultāti","Evaluación":"Vērtējums","Excelente · Experto en Hardware":"Izcili · Aparatūras eksperts","Notable · Buen conocimiento":"Ļoti labi · Labas zināšanas","Aprobado · Requiere práctica":"Pietiekami · Jāvingrinās","Repaso recomendado":"Ieteicams atkārtot","Resultados de la prueba":"Testa rezultāti","Promedio Global":"Kopējais vidējais","Zócalo CPU AM4":"AM4 CPU ligzda","Ranuras RAM DDR4":"DDR4 RAM sloti","Alimentación 24 pines":"24 kontaktu barošana","Alimentación CPU 8 pines":"8 kontaktu CPU barošana","Disipador VRM":"VRM radiators","Ranura PCIe x16":"PCIe x16 slots","Ranura PCIe x1":"PCIe x1 slots","Ranura M.2 NVMe":"M.2 NVMe slots","Puertos SATA":"SATA porti","Panel trasero E/S":"Aizmugurējais I/O panelis","Pila CMOS":"CMOS baterija","Cabezal USB 3.0":"USB 3.0 savienotājs","Conector panel frontal":"Priekšējā paneļa savienotājs","Módulo Wi-Fi":"Wi-Fi modulis","Ventilador CPU":"CPU ventilators","Códec de audio":"Audio kodeks","Chip BIOS":"BIOS mikroshēma","Audio frontal":"Priekšējais audio","· AM4 · B550 · ATX · DDR4 · Formato ATX completo con disipador VRM extendido, M.2 Shield Frozr y PCIe con Steel Armor.":"· AM4 · B550 · ATX · DDR4 · Pilns ATX formāts ar pagarinātu VRM radiatoru, M.2 Shield Frozr un PCIe ar Steel Armor.","· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Placa cuadrada Micro-ATX con diseño geométrico Cyber-Lines, Wi-Fi 6 integrado y ASUS SafeSlot Core.":"· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Kvadrātveida Micro-ATX plate ar ģeometrisku Cyber-Lines dizainu, iebūvētu Wi-Fi 6 un ASUS SafeSlot Core.","· AM4 · B550 · Micro-ATX · DDR4 · Estética Aorus Falcon con VRM angular, PCIe Ultra Durable Armor y botón Q-Flash Plus en placa.":"· AM4 · B550 · Micro-ATX · DDR4 · Aorus Falcon stils ar stūrainu VRM, PCIe Ultra Durable Armor un Q-Flash Plus pogu uz plates.","· AM4 · B550 · Micro-ATX · DDR4 · PCB Sapphire Black con franjas deportivas blancas, doble disipador XXL de aluminio y M.2 Armor.":"· AM4 · B550 · Micro-ATX · DDR4 · Sapphire Black plate ar baltām sporta svītrām, dubultu XXL alumīnija radiatoru un M.2 Armor."},"r":[["Número (\\d+)","Numurs $1"],["¡Felicidades (.*?) ?!","Apsveicam, $1!"],["Placa (\\d+) / (\\d+)","Plate $1 / $2"],["Resultados de (.+)","$1 rezultāti"]]},
      mt: {"t":{"Tiempo por etiqueta:":"Ħin għal kull tikketta:","Tiempo por elemento:":"Ħin għal kull element:","Tiempo por componente:":"Ħin għal kull komponent:","Tiempo:":"Ħin:","Sin tiempo":"Bla limitu","⏱ Sin tiempo":"⏱ Bla limitu","⏱ ¡Tiempo agotado!":"⏱ Il-ħin spiċċa!","▶ Cómo se juega":"▶ Kif tilgħab","Tiempo restante para colocar la siguiente etiqueta":"Ħin li fadal biex tpoġġi t-tikketta li jmiss","Tiempo restante para localizar el elemento":"Ħin li fadal biex issib l-element","Tiempo restante para localizar el componente":"Ħin li fadal biex issib il-komponent","Nivel de tiempo":"Livell tal-ħin","Vídeo: cómo se juega":"Vidjo: kif tilgħab","Cerrar":"Agħlaq","Pantalla completa":"Skrin sħiħ","Siguiente":"Li jmiss","Reiniciar":"Erġa' ibda","Participante":"Parteċipant","Participante:":"Parteċipant:","Cargando por Favor Espere...":"Qed jillowdja, stenna...","Sitio Web diseñado por Henry Gutierrez":"Sit web iddisinjat minn Henry Gutierrez","Placas Base AM4 B550":"Motherboards AM4 B550","Test Interactivo":"Test interattiv","Identificación de Componentes de Placas Base":"Identifikazzjoni tal-komponenti tal-motherboards","Detalles visuales realistas basados en modelos reales de PcComponentes: esquemas detallados de socket AM4, VRM con disipadores de aluminio, ranuras PCIe blindadas con Steel Armor, ranuras M.2 NVMe con Shield Frozr/Armor, códecs de audio aislados y puertos reales.":"Dettalji realistiċi bbażati fuq mudelli veri ta' PcComponentes: sokit AM4 dettaljat, VRM b'heatsinks tal-aluminju, slots PCIe msaħħa b'Steel Armor, slots M.2 NVMe b'Shield Frozr/Armor, codecs tal-awdjo iżolati u portijiet veri.","Nombre del participante":"Isem il-parteċipant","Escribe tu nombre...":"Ikteb ismek...","Comenzar Test":"Ibda t-test","Ver resultados":"Ara r-riżultati","Resultados Finales":"Riżultati finali","Evaluación":"Valutazzjoni","Excelente · Experto en Hardware":"Eċċellenti · Espert fil-hardware","Notable · Buen conocimiento":"Tajjeb ħafna · Għarfien tajjeb","Aprobado · Requiere práctica":"Sodisfaċenti · Għandek bżonn prattika","Repaso recomendado":"Reviżjoni rakkomandata","Resultados de la prueba":"Riżultati tat-test","Promedio Global":"Medja ġenerali","Zócalo CPU AM4":"Sokit tas-CPU AM4","Ranuras RAM DDR4":"Slots tar-RAM DDR4","Alimentación 24 pines":"Enerġija b'24 pin","Alimentación CPU 8 pines":"Enerġija tas-CPU b'8 pin","Disipador VRM":"Heatsink tal-VRM","Ranura PCIe x16":"Slot PCIe x16","Ranura PCIe x1":"Slot PCIe x1","Ranura M.2 NVMe":"Slot M.2 NVMe","Puertos SATA":"Portijiet SATA","Panel trasero E/S":"Pannell I/O ta' wara","Pila CMOS":"Batterija CMOS","Cabezal USB 3.0":"Header USB 3.0","Conector panel frontal":"Konnettur tal-pannell ta' quddiem","Módulo Wi-Fi":"Modulu Wi-Fi","Ventilador CPU":"Fann tas-CPU","Códec de audio":"Codec tal-awdjo","Chip BIOS":"Ċippa tal-BIOS","Audio frontal":"Awdjo ta' quddiem","· AM4 · B550 · ATX · DDR4 · Formato ATX completo con disipador VRM extendido, M.2 Shield Frozr y PCIe con Steel Armor.":"· AM4 · B550 · ATX · DDR4 · Format ATX sħiħ b'heatsink tal-VRM estiż, M.2 Shield Frozr u PCIe b'Steel Armor.","· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Placa cuadrada Micro-ATX con diseño geométrico Cyber-Lines, Wi-Fi 6 integrado y ASUS SafeSlot Core.":"· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Bord Micro-ATX kwadru b'disinn ġeometriku Cyber-Lines, Wi-Fi 6 integrat u ASUS SafeSlot Core.","· AM4 · B550 · Micro-ATX · DDR4 · Estética Aorus Falcon con VRM angular, PCIe Ultra Durable Armor y botón Q-Flash Plus en placa.":"· AM4 · B550 · Micro-ATX · DDR4 · Stil Aorus Falcon b'VRM angolari, PCIe Ultra Durable Armor u buttuna Q-Flash Plus fuq il-bord.","· AM4 · B550 · Micro-ATX · DDR4 · PCB Sapphire Black con franjas deportivas blancas, doble disipador XXL de aluminio y M.2 Armor.":"· AM4 · B550 · Micro-ATX · DDR4 · PCB Sapphire Black bi strixxi sportivi bojod, heatsink doppju XXL tal-aluminju u M.2 Armor."},"r":[["Número (\\d+)","Numru $1"],["¡Felicidades (.*?) ?!","Prosit, $1!"],["Placa (\\d+) / (\\d+)","Bord $1 / $2"],["Resultados de (.+)","Riżultati ta' $1"]]},
      nl: {"t":{"Tiempo por etiqueta:":"Tijd per label:","Tiempo por elemento:":"Tijd per element:","Tiempo por componente:":"Tijd per component:","Tiempo:":"Tijd:","Sin tiempo":"Geen limiet","⏱ Sin tiempo":"⏱ Geen limiet","⏱ ¡Tiempo agotado!":"⏱ De tijd is om!","▶ Cómo se juega":"▶ Zo speel je","Tiempo restante para colocar la siguiente etiqueta":"Resterende tijd om het volgende label te plaatsen","Tiempo restante para localizar el elemento":"Resterende tijd om het element te vinden","Tiempo restante para localizar el componente":"Resterende tijd om het component te vinden","Nivel de tiempo":"Tijdsniveau","Vídeo: cómo se juega":"Video: zo speel je","Cerrar":"Sluiten","Pantalla completa":"Volledig scherm","Siguiente":"Volgende","Reiniciar":"Opnieuw beginnen","Participante":"Deelnemer","Participante:":"Deelnemer:","Cargando por Favor Espere...":"Laden, even geduld...","Sitio Web diseñado por Henry Gutierrez":"Website ontworpen door Henry Gutierrez","Placas Base AM4 B550":"AM4 B550-moederborden","Test Interactivo":"Interactieve test","Identificación de Componentes de Placas Base":"Componenten van moederborden herkennen","Detalles visuales realistas basados en modelos reales de PcComponentes: esquemas detallados de socket AM4, VRM con disipadores de aluminio, ranuras PCIe blindadas con Steel Armor, ranuras M.2 NVMe con Shield Frozr/Armor, códecs de audio aislados y puertos reales.":"Realistische details gebaseerd op echte PcComponentes-modellen: gedetailleerde AM4-socket, VRM met aluminium koelers, PCIe-sleuven versterkt met Steel Armor, M.2 NVMe-sleuven met Shield Frozr/Armor, geïsoleerde audiocodecs en echte poorten.","Nombre del participante":"Naam van de deelnemer","Escribe tu nombre...":"Typ je naam...","Comenzar Test":"Test starten","Ver resultados":"Resultaten bekijken","Resultados Finales":"Eindresultaten","Evaluación":"Beoordeling","Excelente · Experto en Hardware":"Uitstekend · Hardware-expert","Notable · Buen conocimiento":"Zeer goed · Goede kennis","Aprobado · Requiere práctica":"Voldoende · Meer oefening nodig","Repaso recomendado":"Herhaling aanbevolen","Resultados de la prueba":"Testresultaten","Promedio Global":"Totaal gemiddelde","Zócalo CPU AM4":"AM4-CPU-socket","Ranuras RAM DDR4":"DDR4-RAM-sleuven","Alimentación 24 pines":"24-pins voeding","Alimentación CPU 8 pines":"8-pins CPU-voeding","Disipador VRM":"VRM-koeler","Ranura PCIe x16":"PCIe x16-sleuf","Ranura PCIe x1":"PCIe x1-sleuf","Ranura M.2 NVMe":"M.2 NVMe-sleuf","Puertos SATA":"SATA-poorten","Panel trasero E/S":"I/O-achterpaneel","Pila CMOS":"CMOS-batterij","Cabezal USB 3.0":"USB 3.0-header","Conector panel frontal":"Aansluiting voorpaneel","Módulo Wi-Fi":"Wifi-module","Ventilador CPU":"CPU-ventilator","Códec de audio":"Audiocodec","Chip BIOS":"BIOS-chip","Audio frontal":"Audio voorkant","· AM4 · B550 · ATX · DDR4 · Formato ATX completo con disipador VRM extendido, M.2 Shield Frozr y PCIe con Steel Armor.":"· AM4 · B550 · ATX · DDR4 · Volledig ATX-formaat met verlengde VRM-koeler, M.2 Shield Frozr en PCIe met Steel Armor.","· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Placa cuadrada Micro-ATX con diseño geométrico Cyber-Lines, Wi-Fi 6 integrado y ASUS SafeSlot Core.":"· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Vierkant Micro-ATX-bord met geometrisch Cyber-Lines-ontwerp, ingebouwde Wi-Fi 6 en ASUS SafeSlot Core.","· AM4 · B550 · Micro-ATX · DDR4 · Estética Aorus Falcon con VRM angular, PCIe Ultra Durable Armor y botón Q-Flash Plus en placa.":"· AM4 · B550 · Micro-ATX · DDR4 · Aorus Falcon-stijl met hoekige VRM, PCIe Ultra Durable Armor en Q-Flash Plus-knop op het bord.","· AM4 · B550 · Micro-ATX · DDR4 · PCB Sapphire Black con franjas deportivas blancas, doble disipador XXL de aluminio y M.2 Armor.":"· AM4 · B550 · Micro-ATX · DDR4 · Sapphire Black-PCB met witte sportstrepen, dubbele XXL-aluminium koeler en M.2 Armor."},"r":[["Número (\\d+)","Nummer $1"],["¡Felicidades (.*?) ?!","Gefeliciteerd, $1!"],["Placa (\\d+) / (\\d+)","Bord $1 / $2"],["Resultados de (.+)","Resultaten van $1"]]},
      pl: {"t":{"Tiempo por etiqueta:":"Czas na etykietę:","Tiempo por elemento:":"Czas na element:","Tiempo por componente:":"Czas na podzespół:","Tiempo:":"Czas:","Sin tiempo":"Bez limitu","⏱ Sin tiempo":"⏱ Bez limitu","⏱ ¡Tiempo agotado!":"⏱ Koniec czasu!","▶ Cómo se juega":"▶ Jak grać","Tiempo restante para colocar la siguiente etiqueta":"Czas pozostały na umieszczenie następnej etykiety","Tiempo restante para localizar el elemento":"Czas pozostały na znalezienie elementu","Tiempo restante para localizar el componente":"Czas pozostały na znalezienie podzespołu","Nivel de tiempo":"Poziom czasu","Vídeo: cómo se juega":"Wideo: jak grać","Cerrar":"Zamknij","Pantalla completa":"Pełny ekran","Siguiente":"Dalej","Reiniciar":"Zacznij od nowa","Participante":"Uczestnik","Participante:":"Uczestnik:","Cargando por Favor Espere...":"Ładowanie, proszę czekać...","Sitio Web diseñado por Henry Gutierrez":"Strona zaprojektowana przez Henry'ego Gutierreza","Placas Base AM4 B550":"Płyty główne AM4 B550","Test Interactivo":"Test interaktywny","Identificación de Componentes de Placas Base":"Rozpoznawanie podzespołów płyt głównych","Detalles visuales realistas basados en modelos reales de PcComponentes: esquemas detallados de socket AM4, VRM con disipadores de aluminio, ranuras PCIe blindadas con Steel Armor, ranuras M.2 NVMe con Shield Frozr/Armor, códecs de audio aislados y puertos reales.":"Realistyczne szczegóły oparte na prawdziwych modelach z PcComponentes: szczegółowe gniazdo AM4, VRM z aluminiowymi radiatorami, gniazda PCIe wzmocnione Steel Armor, gniazda M.2 NVMe z Shield Frozr/Armor, izolowane kodeki audio i prawdziwe porty.","Nombre del participante":"Imię uczestnika","Escribe tu nombre...":"Wpisz swoje imię...","Comenzar Test":"Rozpocznij test","Ver resultados":"Zobacz wyniki","Resultados Finales":"Wyniki końcowe","Evaluación":"Ocena","Excelente · Experto en Hardware":"Celujący · Ekspert od sprzętu","Notable · Buen conocimiento":"Bardzo dobry · Dobra wiedza","Aprobado · Requiere práctica":"Dostateczny · Potrzeba praktyki","Repaso recomendado":"Zalecana powtórka","Resultados de la prueba":"Wyniki testu","Promedio Global":"Średnia ogólna","Zócalo CPU AM4":"Gniazdo CPU AM4","Ranuras RAM DDR4":"Gniazda RAM DDR4","Alimentación 24 pines":"Zasilanie 24-pinowe","Alimentación CPU 8 pines":"Zasilanie CPU 8-pinowe","Disipador VRM":"Radiator VRM","Ranura PCIe x16":"Gniazdo PCIe x16","Ranura PCIe x1":"Gniazdo PCIe x1","Ranura M.2 NVMe":"Gniazdo M.2 NVMe","Puertos SATA":"Porty SATA","Panel trasero E/S":"Tylny panel we/wy","Pila CMOS":"Bateria CMOS","Cabezal USB 3.0":"Złącze USB 3.0","Conector panel frontal":"Złącze panelu przedniego","Módulo Wi-Fi":"Moduł Wi-Fi","Ventilador CPU":"Wentylator CPU","Códec de audio":"Kodek audio","Chip BIOS":"Układ BIOS","Audio frontal":"Przedni panel audio","· AM4 · B550 · ATX · DDR4 · Formato ATX completo con disipador VRM extendido, M.2 Shield Frozr y PCIe con Steel Armor.":"· AM4 · B550 · ATX · DDR4 · Pełny format ATX z wydłużonym radiatorem VRM, M.2 Shield Frozr i PCIe ze Steel Armor.","· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Placa cuadrada Micro-ATX con diseño geométrico Cyber-Lines, Wi-Fi 6 integrado y ASUS SafeSlot Core.":"· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Kwadratowa płyta Micro-ATX z geometrycznym wzorem Cyber-Lines, wbudowanym Wi-Fi 6 i ASUS SafeSlot Core.","· AM4 · B550 · Micro-ATX · DDR4 · Estética Aorus Falcon con VRM angular, PCIe Ultra Durable Armor y botón Q-Flash Plus en placa.":"· AM4 · B550 · Micro-ATX · DDR4 · Styl Aorus Falcon z kanciastym VRM, PCIe Ultra Durable Armor i przyciskiem Q-Flash Plus na płycie.","· AM4 · B550 · Micro-ATX · DDR4 · PCB Sapphire Black con franjas deportivas blancas, doble disipador XXL de aluminio y M.2 Armor.":"· AM4 · B550 · Micro-ATX · DDR4 · Laminat Sapphire Black z białymi sportowymi paskami, podwójnym radiatorem XXL z aluminium i M.2 Armor."},"r":[["Número (\\d+)","Numer $1"],["¡Felicidades (.*?) ?!","Gratulacje, $1!"],["Placa (\\d+) / (\\d+)","Płyta $1 / $2"],["Resultados de (.+)","Wyniki: $1"]]},
      pt: {"t":{"Tiempo por etiqueta:":"Tempo por etiqueta:","Tiempo por elemento:":"Tempo por elemento:","Tiempo por componente:":"Tempo por componente:","Tiempo:":"Tempo:","Sin tiempo":"Sem limite","⏱ Sin tiempo":"⏱ Sem limite","⏱ ¡Tiempo agotado!":"⏱ O tempo acabou!","▶ Cómo se juega":"▶ Como se joga","Tiempo restante para colocar la siguiente etiqueta":"Tempo restante para colocar a etiqueta seguinte","Tiempo restante para localizar el elemento":"Tempo restante para encontrar o elemento","Tiempo restante para localizar el componente":"Tempo restante para encontrar o componente","Nivel de tiempo":"Nível de tempo","Vídeo: cómo se juega":"Vídeo: como se joga","Cerrar":"Fechar","Pantalla completa":"Ecrã inteiro","Siguiente":"Seguinte","Reiniciar":"Recomeçar","Participante":"Participante","Participante:":"Participante:","Cargando por Favor Espere...":"A carregar, aguarde...","Sitio Web diseñado por Henry Gutierrez":"Sítio web criado por Henry Gutierrez","Placas Base AM4 B550":"Placas-mãe AM4 B550","Test Interactivo":"Teste interativo","Identificación de Componentes de Placas Base":"Identificação de componentes de placas-mãe","Detalles visuales realistas basados en modelos reales de PcComponentes: esquemas detallados de socket AM4, VRM con disipadores de aluminio, ranuras PCIe blindadas con Steel Armor, ranuras M.2 NVMe con Shield Frozr/Armor, códecs de audio aislados y puertos reales.":"Detalhes visuais realistas baseados em modelos reais da PcComponentes: socket AM4 detalhado, VRM com dissipadores de alumínio, ranhuras PCIe reforçadas com Steel Armor, ranhuras M.2 NVMe com Shield Frozr/Armor, codecs de áudio isolados e portas reais.","Nombre del participante":"Nome do participante","Escribe tu nombre...":"Escreve o teu nome...","Comenzar Test":"Começar o teste","Ver resultados":"Ver resultados","Resultados Finales":"Resultados finais","Evaluación":"Avaliação","Excelente · Experto en Hardware":"Excelente · Especialista em hardware","Notable · Buen conocimiento":"Muito bom · Bons conhecimentos","Aprobado · Requiere práctica":"Aprovado · Precisa de praticar","Repaso recomendado":"Revisão recomendada","Resultados de la prueba":"Resultados do teste","Promedio Global":"Média global","Zócalo CPU AM4":"Socket de CPU AM4","Ranuras RAM DDR4":"Ranhuras de RAM DDR4","Alimentación 24 pines":"Alimentação de 24 pinos","Alimentación CPU 8 pines":"Alimentação da CPU de 8 pinos","Disipador VRM":"Dissipador VRM","Ranura PCIe x16":"Ranhura PCIe x16","Ranura PCIe x1":"Ranhura PCIe x1","Ranura M.2 NVMe":"Ranhura M.2 NVMe","Puertos SATA":"Portas SATA","Panel trasero E/S":"Painel traseiro de E/S","Pila CMOS":"Pilha CMOS","Cabezal USB 3.0":"Conector interno USB 3.0","Conector panel frontal":"Conector do painel frontal","Módulo Wi-Fi":"Módulo Wi-Fi","Ventilador CPU":"Ventoinha da CPU","Códec de audio":"Codec de áudio","Chip BIOS":"Chip da BIOS","Audio frontal":"Áudio frontal","· AM4 · B550 · ATX · DDR4 · Formato ATX completo con disipador VRM extendido, M.2 Shield Frozr y PCIe con Steel Armor.":"· AM4 · B550 · ATX · DDR4 · Formato ATX completo com dissipador VRM alargado, M.2 Shield Frozr e PCIe com Steel Armor.","· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Placa cuadrada Micro-ATX con diseño geométrico Cyber-Lines, Wi-Fi 6 integrado y ASUS SafeSlot Core.":"· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Placa Micro-ATX quadrada com desenho geométrico Cyber-Lines, Wi-Fi 6 integrado e ASUS SafeSlot Core.","· AM4 · B550 · Micro-ATX · DDR4 · Estética Aorus Falcon con VRM angular, PCIe Ultra Durable Armor y botón Q-Flash Plus en placa.":"· AM4 · B550 · Micro-ATX · DDR4 · Estética Aorus Falcon com VRM angular, PCIe Ultra Durable Armor e botão Q-Flash Plus na placa.","· AM4 · B550 · Micro-ATX · DDR4 · PCB Sapphire Black con franjas deportivas blancas, doble disipador XXL de aluminio y M.2 Armor.":"· AM4 · B550 · Micro-ATX · DDR4 · PCB Sapphire Black com riscas desportivas brancas, duplo dissipador XXL de alumínio e M.2 Armor."},"r":[["Número (\\d+)","Número $1"],["¡Felicidades (.*?) ?!","Parabéns, $1!"],["Placa (\\d+) / (\\d+)","Placa $1 / $2"],["Resultados de (.+)","Resultados de $1"]]},
      ro: {"t":{"Tiempo por etiqueta:":"Timp per etichetă:","Tiempo por elemento:":"Timp per element:","Tiempo por componente:":"Timp per componentă:","Tiempo:":"Timp:","Sin tiempo":"Fără limită","⏱ Sin tiempo":"⏱ Fără limită","⏱ ¡Tiempo agotado!":"⏱ Timpul a expirat!","▶ Cómo se juega":"▶ Cum se joacă","Tiempo restante para colocar la siguiente etiqueta":"Timp rămas pentru a plasa următoarea etichetă","Tiempo restante para localizar el elemento":"Timp rămas pentru a găsi elementul","Tiempo restante para localizar el componente":"Timp rămas pentru a găsi componenta","Nivel de tiempo":"Nivel de timp","Vídeo: cómo se juega":"Video: cum se joacă","Cerrar":"Închide","Pantalla completa":"Ecran complet","Siguiente":"Înainte","Reiniciar":"Începe din nou","Cargando por Favor Espere...":"Se încarcă, așteptați...","Sitio Web diseñado por Henry Gutierrez":"Site web realizat de Henry Gutierrez","Placas Base AM4 B550":"Plăci de bază AM4 B550","Test Interactivo":"Test interactiv","Identificación de Componentes de Placas Base":"Identificarea componentelor plăcilor de bază","Detalles visuales realistas basados en modelos reales de PcComponentes: esquemas detallados de socket AM4, VRM con disipadores de aluminio, ranuras PCIe blindadas con Steel Armor, ranuras M.2 NVMe con Shield Frozr/Armor, códecs de audio aislados y puertos reales.":"Detalii realiste după modele reale de la PcComponentes: soclu AM4 detaliat, VRM cu radiatoare din aluminiu, sloturi PCIe întărite cu Steel Armor, sloturi M.2 NVMe cu Shield Frozr/Armor, codecuri audio izolate și porturi reale.","Nombre del participante":"Numele participantului","Escribe tu nombre...":"Scrie-ți numele...","Comenzar Test":"Începe testul","Ver resultados":"Vezi rezultatele","Resultados Finales":"Rezultate finale","Evaluación":"Evaluare","Excelente · Experto en Hardware":"Excelent · Expert în hardware","Notable · Buen conocimiento":"Foarte bine · Cunoștințe bune","Aprobado · Requiere práctica":"Suficient · Mai trebuie exersat","Repaso recomendado":"Recapitulare recomandată","Resultados de la prueba":"Rezultatele testului","Promedio Global":"Media generală","Zócalo CPU AM4":"Soclu CPU AM4","Ranuras RAM DDR4":"Sloturi RAM DDR4","Alimentación 24 pines":"Alimentare 24 pini","Alimentación CPU 8 pines":"Alimentare CPU 8 pini","Disipador VRM":"Radiator VRM","Ranura PCIe x16":"Slot PCIe x16","Ranura PCIe x1":"Slot PCIe x1","Ranura M.2 NVMe":"Slot M.2 NVMe","Puertos SATA":"Porturi SATA","Panel trasero E/S":"Panou I/O spate","Pila CMOS":"Baterie CMOS","Cabezal USB 3.0":"Conector USB 3.0","Conector panel frontal":"Conector panou frontal","Módulo Wi-Fi":"Modul Wi-Fi","Ventilador CPU":"Ventilator CPU","Códec de audio":"Codec audio","Chip BIOS":"Cip BIOS","Audio frontal":"Audio frontal","· AM4 · B550 · ATX · DDR4 · Formato ATX completo con disipador VRM extendido, M.2 Shield Frozr y PCIe con Steel Armor.":"· AM4 · B550 · ATX · DDR4 · Format ATX complet cu radiator VRM extins, M.2 Shield Frozr și PCIe cu Steel Armor.","· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Placa cuadrada Micro-ATX con diseño geométrico Cyber-Lines, Wi-Fi 6 integrado y ASUS SafeSlot Core.":"· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Placă Micro-ATX pătrată cu design geometric Cyber-Lines, Wi-Fi 6 integrat și ASUS SafeSlot Core.","· AM4 · B550 · Micro-ATX · DDR4 · Estética Aorus Falcon con VRM angular, PCIe Ultra Durable Armor y botón Q-Flash Plus en placa.":"· AM4 · B550 · Micro-ATX · DDR4 · Stil Aorus Falcon cu VRM unghiular, PCIe Ultra Durable Armor și buton Q-Flash Plus pe placă.","· AM4 · B550 · Micro-ATX · DDR4 · PCB Sapphire Black con franjas deportivas blancas, doble disipador XXL de aluminio y M.2 Armor.":"· AM4 · B550 · Micro-ATX · DDR4 · PCB Sapphire Black cu dungi sport albe, radiator dublu XXL din aluminiu și M.2 Armor."},"r":[["Número (\\d+)","Numărul $1"],["¡Felicidades (.*?) ?!","Felicitări, $1!"],["Placa (\\d+) / (\\d+)","Placa $1 / $2"],["Resultados de (.+)","Rezultatele lui $1"]]},
      sk: {"t":{"Tiempo por etiqueta:":"Čas na štítok:","Tiempo por elemento:":"Čas na prvok:","Tiempo por componente:":"Čas na súčiastku:","Tiempo:":"Čas:","Sin tiempo":"Bez limitu","⏱ Sin tiempo":"⏱ Bez limitu","⏱ ¡Tiempo agotado!":"⏱ Čas vypršal!","▶ Cómo se juega":"▶ Ako hrať","Tiempo restante para colocar la siguiente etiqueta":"Zostávajúci čas na umiestnenie ďalšieho štítka","Tiempo restante para localizar el elemento":"Zostávajúci čas na nájdenie prvku","Tiempo restante para localizar el componente":"Zostávajúci čas na nájdenie súčiastky","Nivel de tiempo":"Úroveň času","Vídeo: cómo se juega":"Video: ako hrať","Cerrar":"Zavrieť","Pantalla completa":"Celá obrazovka","Siguiente":"Ďalej","Reiniciar":"Začať znova","Participante":"Účastník","Participante:":"Účastník:","Cargando por Favor Espere...":"Načítava sa, čakajte...","Sitio Web diseñado por Henry Gutierrez":"Web navrhol Henry Gutierrez","Placas Base AM4 B550":"Základné dosky AM4 B550","Test Interactivo":"Interaktívny test","Identificación de Componentes de Placas Base":"Rozpoznávanie súčiastok základných dosiek","Detalles visuales realistas basados en modelos reales de PcComponentes: esquemas detallados de socket AM4, VRM con disipadores de aluminio, ranuras PCIe blindadas con Steel Armor, ranuras M.2 NVMe con Shield Frozr/Armor, códecs de audio aislados y puertos reales.":"Realistické detaily podľa skutočných modelov z PcComponentes: detailná pätica AM4, VRM s hliníkovými chladičmi, sloty PCIe zosilnené Steel Armor, sloty M.2 NVMe so Shield Frozr/Armor, izolované zvukové kodeky a skutočné porty.","Nombre del participante":"Meno účastníka","Escribe tu nombre...":"Napíš svoje meno...","Comenzar Test":"Spustiť test","Ver resultados":"Zobraziť výsledky","Resultados Finales":"Konečné výsledky","Evaluación":"Hodnotenie","Excelente · Experto en Hardware":"Výborne · Expert na hardvér","Notable · Buen conocimiento":"Veľmi dobre · Dobré znalosti","Aprobado · Requiere práctica":"Dostatočne · Treba precvičiť","Repaso recomendado":"Odporúča sa zopakovať","Resultados de la prueba":"Výsledky testu","Promedio Global":"Celkový priemer","Zócalo CPU AM4":"Pätica CPU AM4","Ranuras RAM DDR4":"Sloty RAM DDR4","Alimentación 24 pines":"24-pinové napájanie","Alimentación CPU 8 pines":"8-pinové napájanie CPU","Disipador VRM":"Chladič VRM","Ranura PCIe x16":"Slot PCIe x16","Ranura PCIe x1":"Slot PCIe x1","Ranura M.2 NVMe":"Slot M.2 NVMe","Puertos SATA":"Porty SATA","Panel trasero E/S":"Zadný panel V/V","Pila CMOS":"Batéria CMOS","Cabezal USB 3.0":"Konektor USB 3.0","Conector panel frontal":"Konektor predného panela","Módulo Wi-Fi":"Modul Wi-Fi","Ventilador CPU":"Ventilátor CPU","Códec de audio":"Zvukový kodek","Chip BIOS":"Čip BIOS","Audio frontal":"Predný zvuk","· AM4 · B550 · ATX · DDR4 · Formato ATX completo con disipador VRM extendido, M.2 Shield Frozr y PCIe con Steel Armor.":"· AM4 · B550 · ATX · DDR4 · Plný formát ATX s predĺženým chladičom VRM, M.2 Shield Frozr a PCIe so Steel Armor.","· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Placa cuadrada Micro-ATX con diseño geométrico Cyber-Lines, Wi-Fi 6 integrado y ASUS SafeSlot Core.":"· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Štvorcová doska Micro-ATX s geometrickým dizajnom Cyber-Lines, integrovanou Wi-Fi 6 a ASUS SafeSlot Core.","· AM4 · B550 · Micro-ATX · DDR4 · Estética Aorus Falcon con VRM angular, PCIe Ultra Durable Armor y botón Q-Flash Plus en placa.":"· AM4 · B550 · Micro-ATX · DDR4 · Štýl Aorus Falcon s hranatým VRM, PCIe Ultra Durable Armor a tlačidlom Q-Flash Plus na doske.","· AM4 · B550 · Micro-ATX · DDR4 · PCB Sapphire Black con franjas deportivas blancas, doble disipador XXL de aluminio y M.2 Armor.":"· AM4 · B550 · Micro-ATX · DDR4 · Doska Sapphire Black s bielymi športovými pruhmi, dvojitým hliníkovým chladičom XXL a M.2 Armor."},"r":[["Número (\\d+)","Číslo $1"],["¡Felicidades (.*?) ?!","Gratulujeme, $1!"],["Placa (\\d+) / (\\d+)","Doska $1 / $2"],["Resultados de (.+)","Výsledky: $1"]]},
      sl: {"t":{"Tiempo por etiqueta:":"Čas na oznako:","Tiempo por elemento:":"Čas na element:","Tiempo por componente:":"Čas na komponento:","Tiempo:":"Čas:","Sin tiempo":"Brez omejitve","⏱ Sin tiempo":"⏱ Brez omejitve","⏱ ¡Tiempo agotado!":"⏱ Čas je potekel!","▶ Cómo se juega":"▶ Kako igrati","Tiempo restante para colocar la siguiente etiqueta":"Preostali čas za postavitev naslednje oznake","Tiempo restante para localizar el elemento":"Preostali čas za iskanje elementa","Tiempo restante para localizar el componente":"Preostali čas za iskanje komponente","Nivel de tiempo":"Raven časa","Vídeo: cómo se juega":"Video: kako igrati","Cerrar":"Zapri","Pantalla completa":"Celozaslonski način","Siguiente":"Naprej","Reiniciar":"Začni znova","Participante":"Udeleženec","Participante:":"Udeleženec:","Cargando por Favor Espere...":"Nalaganje, počakajte...","Sitio Web diseñado por Henry Gutierrez":"Spletno stran je oblikoval Henry Gutierrez","Placas Base AM4 B550":"Matične plošče AM4 B550","Test Interactivo":"Interaktivni test","Identificación de Componentes de Placas Base":"Prepoznavanje komponent matičnih plošč","Detalles visuales realistas basados en modelos reales de PcComponentes: esquemas detallados de socket AM4, VRM con disipadores de aluminio, ranuras PCIe blindadas con Steel Armor, ranuras M.2 NVMe con Shield Frozr/Armor, códecs de audio aislados y puertos reales.":"Realistične podrobnosti po resničnih modelih iz PcComponentes: podroben podnožje AM4, VRM z aluminijastimi hladilniki, reže PCIe ojačane s Steel Armor, reže M.2 NVMe s Shield Frozr/Armor, izolirani zvočni kodeki in resnična vrata.","Nombre del participante":"Ime udeleženca","Escribe tu nombre...":"Vpiši svoje ime...","Comenzar Test":"Začni test","Ver resultados":"Poglej rezultate","Resultados Finales":"Končni rezultati","Evaluación":"Ocena","Excelente · Experto en Hardware":"Odlično · Strokovnjak za strojno opremo","Notable · Buen conocimiento":"Prav dobro · Dobro znanje","Aprobado · Requiere práctica":"Zadostno · Potrebuješ vajo","Repaso recomendado":"Priporočeno ponavljanje","Resultados de la prueba":"Rezultati testa","Promedio Global":"Skupno povprečje","Zócalo CPU AM4":"Podnožje CPU AM4","Ranuras RAM DDR4":"Reže RAM DDR4","Alimentación 24 pines":"24-pinsko napajanje","Alimentación CPU 8 pines":"8-pinsko napajanje CPU","Disipador VRM":"Hladilnik VRM","Ranura PCIe x16":"Reža PCIe x16","Ranura PCIe x1":"Reža PCIe x1","Ranura M.2 NVMe":"Reža M.2 NVMe","Puertos SATA":"Vrata SATA","Panel trasero E/S":"Zadnja plošča V/I","Pila CMOS":"Baterija CMOS","Cabezal USB 3.0":"Priključek USB 3.0","Conector panel frontal":"Priključek sprednje plošče","Módulo Wi-Fi":"Modul Wi-Fi","Ventilador CPU":"Ventilator CPU","Códec de audio":"Zvočni kodek","Chip BIOS":"Čip BIOS","Audio frontal":"Sprednji zvok","· AM4 · B550 · ATX · DDR4 · Formato ATX completo con disipador VRM extendido, M.2 Shield Frozr y PCIe con Steel Armor.":"· AM4 · B550 · ATX · DDR4 · Polni format ATX s podaljšanim hladilnikom VRM, M.2 Shield Frozr in PCIe s Steel Armor.","· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Placa cuadrada Micro-ATX con diseño geométrico Cyber-Lines, Wi-Fi 6 integrado y ASUS SafeSlot Core.":"· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Kvadratna plošča Micro-ATX z geometrijskim dizajnom Cyber-Lines, vgrajenim Wi-Fi 6 in ASUS SafeSlot Core.","· AM4 · B550 · Micro-ATX · DDR4 · Estética Aorus Falcon con VRM angular, PCIe Ultra Durable Armor y botón Q-Flash Plus en placa.":"· AM4 · B550 · Micro-ATX · DDR4 · Slog Aorus Falcon z oglatim VRM, PCIe Ultra Durable Armor in gumbom Q-Flash Plus na plošči.","· AM4 · B550 · Micro-ATX · DDR4 · PCB Sapphire Black con franjas deportivas blancas, doble disipador XXL de aluminio y M.2 Armor.":"· AM4 · B550 · Micro-ATX · DDR4 · Tiskanina Sapphire Black z belimi športnimi črtami, dvojnim aluminijastim hladilnikom XXL in M.2 Armor."},"r":[["Número (\\d+)","Številka $1"],["¡Felicidades (.*?) ?!","Čestitke, $1!"],["Placa (\\d+) / (\\d+)","Plošča $1 / $2"],["Resultados de (.+)","Rezultati: $1"]]},
      sv: {"t":{"Tiempo por etiqueta:":"Tid per etikett:","Tiempo por elemento:":"Tid per element:","Tiempo por componente:":"Tid per komponent:","Tiempo:":"Tid:","Sin tiempo":"Ingen gräns","⏱ Sin tiempo":"⏱ Ingen gräns","⏱ ¡Tiempo agotado!":"⏱ Tiden är ute!","▶ Cómo se juega":"▶ Så spelar du","Tiempo restante para colocar la siguiente etiqueta":"Tid kvar att placera nästa etikett","Tiempo restante para localizar el elemento":"Tid kvar att hitta elementet","Tiempo restante para localizar el componente":"Tid kvar att hitta komponenten","Nivel de tiempo":"Tidsnivå","Vídeo: cómo se juega":"Video: så spelar du","Cerrar":"Stäng","Pantalla completa":"Helskärm","Siguiente":"Nästa","Reiniciar":"Börja om","Participante":"Deltagare","Participante:":"Deltagare:","Cargando por Favor Espere...":"Laddar, vänta...","Sitio Web diseñado por Henry Gutierrez":"Webbplats skapad av Henry Gutierrez","Placas Base AM4 B550":"AM4 B550-moderkort","Test Interactivo":"Interaktivt test","Identificación de Componentes de Placas Base":"Identifiering av moderkortskomponenter","Detalles visuales realistas basados en modelos reales de PcComponentes: esquemas detallados de socket AM4, VRM con disipadores de aluminio, ranuras PCIe blindadas con Steel Armor, ranuras M.2 NVMe con Shield Frozr/Armor, códecs de audio aislados y puertos reales.":"Realistiska detaljer baserade på riktiga modeller från PcComponentes: detaljerad AM4-sockel, VRM med aluminiumkylflänsar, PCIe-platser förstärkta med Steel Armor, M.2 NVMe-platser med Shield Frozr/Armor, isolerade ljudcodecs och riktiga portar.","Nombre del participante":"Deltagarens namn","Escribe tu nombre...":"Skriv ditt namn...","Comenzar Test":"Starta testet","Ver resultados":"Visa resultat","Resultados Finales":"Slutresultat","Evaluación":"Bedömning","Excelente · Experto en Hardware":"Utmärkt · Hårdvaruexpert","Notable · Buen conocimiento":"Mycket bra · Goda kunskaper","Aprobado · Requiere práctica":"Godkänt · Behöver öva","Repaso recomendado":"Repetition rekommenderas","Resultados de la prueba":"Testresultat","Promedio Global":"Totalt medel","Zócalo CPU AM4":"AM4-processorsockel","Ranuras RAM DDR4":"DDR4-RAM-platser","Alimentación 24 pines":"24-polig ström","Alimentación CPU 8 pines":"8-polig processorström","Disipador VRM":"VRM-kylfläns","Ranura PCIe x16":"PCIe x16-plats","Ranura PCIe x1":"PCIe x1-plats","Ranura M.2 NVMe":"M.2 NVMe-plats","Puertos SATA":"SATA-portar","Panel trasero E/S":"Bakre I/O-panel","Pila CMOS":"CMOS-batteri","Cabezal USB 3.0":"USB 3.0-header","Conector panel frontal":"Frontpanelskontakt","Módulo Wi-Fi":"Wi-Fi-modul","Ventilador CPU":"Processorfläkt","Códec de audio":"Ljudcodec","Chip BIOS":"BIOS-krets","Audio frontal":"Främre ljud","· AM4 · B550 · ATX · DDR4 · Formato ATX completo con disipador VRM extendido, M.2 Shield Frozr y PCIe con Steel Armor.":"· AM4 · B550 · ATX · DDR4 · Fullt ATX-format med förlängd VRM-kylfläns, M.2 Shield Frozr och PCIe med Steel Armor.","· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Placa cuadrada Micro-ATX con diseño geométrico Cyber-Lines, Wi-Fi 6 integrado y ASUS SafeSlot Core.":"· AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4 · Kvadratiskt Micro-ATX-kort med geometrisk Cyber-Lines-design, inbyggt Wi-Fi 6 och ASUS SafeSlot Core.","· AM4 · B550 · Micro-ATX · DDR4 · Estética Aorus Falcon con VRM angular, PCIe Ultra Durable Armor y botón Q-Flash Plus en placa.":"· AM4 · B550 · Micro-ATX · DDR4 · Aorus Falcon-stil med kantig VRM, PCIe Ultra Durable Armor och Q-Flash Plus-knapp på kortet.","· AM4 · B550 · Micro-ATX · DDR4 · PCB Sapphire Black con franjas deportivas blancas, doble disipador XXL de aluminio y M.2 Armor.":"· AM4 · B550 · Micro-ATX · DDR4 · Sapphire Black-kretskort med vita sportränder, dubbel XXL-kylfläns i aluminium och M.2 Armor."},"r":[["Número (\\d+)","Nummer $1"],["¡Felicidades (.*?) ?!","Grattis, $1!"],["Placa (\\d+) / (\\d+)","Kort $1 / $2"],["Resultados de (.+)","Resultat för $1"]]}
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

  const $ = s => document.querySelector(s);
  const stage = $('#stage'), screen = $('#screen');

  /* ---------- Definición de nombres de componentes ---------- */
  const NAMES = {
    socket: 'Zócalo CPU AM4',
    dimm: 'Ranuras RAM DDR4',
    atx24: 'Alimentación 24 pines',
    eps: 'Alimentación CPU 8 pines',
    vrm: 'Disipador VRM',
    chipset: 'Chipset B550',
    pcie16: 'Ranura PCIe x16',
    pcie1: 'Ranura PCIe x1',
    m2: 'Ranura M.2 NVMe',
    sata: 'Puertos SATA',
    io: 'Panel trasero E/S',
    cmos: 'Pila CMOS',
    usb3: 'Cabezal USB 3.0',
    fpanel: 'Conector panel frontal',
    wifi: 'Módulo Wi-Fi',
    cpufan: 'Ventilador CPU',
    audio: 'Códec de audio',
    bios: 'Chip BIOS',
    faudio: 'Audio frontal'
  };

  /* ---------- Layouts y coordenadas exactas de cada placa ---------- */
  const LAYOUTS = {
    msi: {
      w: 320, h: 380, c: {
        io: [0, 14, 34, 160, 17, 94],
        vrm: [34, 14, 44, 120, 56, 74],
        eps: [126, 2, 38, 13, 145, 8],
        socket: [94, 60, 84, 84, 136, 102],
        dimm: [202, 18, 46, 146, 225, 91],
        atx24: [298, 36, 16, 72, 306, 72],
        usb3: [288, 158, 18, 30, 297, 173],
        m2: [86, 166, 96, 22, 134, 177],
        pcie16: [22, 198, 192, 16, 118, 206],
        pcie1: [22, 230, 72, 13, 58, 236],
        cmos: [118, 232, 26, 26, 131, 245],
        chipset: [214, 242, 72, 72, 250, 278],
        sata: [282, 252, 34, 52, 299, 278],
        fpanel: [262, 354, 50, 14, 287, 361]
      }
    },
    asus: {
      w: 376, h: 376, c: {
        io: [0, 14, 38, 146, 19, 70],
        wifi: [2, 120, 38, 32, 21, 136],
        vrm: [40, 20, 38, 106, 59, 73],
        eps: [110, 2, 38, 13, 129, 8],
        cpufan: [176, 4, 30, 14, 191, 11],
        socket: [92, 56, 84, 84, 134, 98],
        dimm: [206, 18, 48, 144, 230, 90],
        atx24: [348, 34, 16, 72, 356, 70],
        m2: [88, 160, 94, 16, 135, 168],
        pcie16: [24, 194, 188, 16, 118, 202],
        cmos: [124, 228, 26, 26, 137, 241],
        chipset: [244, 236, 68, 68, 278, 270],
        sata: [334, 278, 34, 40, 351, 298],
        audio: [8, 324, 42, 40, 28, 344]
      }
    },
    giga: {
      w: 376, h: 376, c: {
        io: [0, 14, 38, 146, 19, 87],
        vrm: [40, 16, 42, 112, 61, 72],
        eps: [112, 2, 38, 13, 131, 8],
        socket: [92, 56, 84, 84, 134, 98],
        dimm: [206, 18, 48, 144, 230, 90],
        atx24: [348, 34, 16, 72, 356, 70],
        m2: [88, 160, 94, 16, 135, 168],
        pcie16: [24, 194, 188, 16, 118, 202],
        pcie1: [24, 232, 68, 13, 58, 238],
        chipset: [244, 236, 68, 68, 278, 270],
        sata: [334, 276, 34, 40, 351, 296],
        bios: [198, 344, 34, 22, 215, 355],
        fpanel: [298, 350, 52, 16, 324, 358],
        faudio: [48, 352, 36, 14, 66, 359]
      }
    },
    asrock: {
      w: 376, h: 376, c: {
        io: [0, 14, 38, 146, 19, 87],
        vrm: [40, 16, 42, 112, 61, 72],
        eps: [136, 2, 38, 13, 155, 8],
        socket: [94, 56, 84, 84, 136, 98],
        dimm: [206, 18, 48, 144, 230, 90],
        atx24: [348, 34, 16, 72, 356, 70],
        usb3: [334, 166, 18, 32, 343, 182],
        m2: [88, 160, 98, 22, 137, 171],
        pcie16: [24, 196, 188, 16, 118, 204],
        cmos: [124, 228, 26, 26, 137, 241],
        chipset: [244, 236, 68, 68, 278, 270],
        sata: [332, 262, 36, 52, 350, 288],
        audio: [8, 322, 42, 40, 28, 342],
        bios: [202, 344, 28, 18, 217, 353]
      }
    }
  };

  const BOARDS = [
    {
      id: 'msi',
      name: 'MSI MPG B550 GAMING PLUS',
      sub: 'AM4 · B550 · ATX · DDR4',
      badge: 'ATX · MSI Gaming',
      desc: 'Formato ATX completo con disipador VRM extendido, M.2 Shield Frozr y PCIe con Steel Armor.',
      L: LAYOUTS.msi,
      keys: ['socket', 'dimm', 'atx24', 'eps', 'vrm', 'chipset', 'pcie16', 'pcie1', 'm2', 'sata', 'io', 'cmos', 'usb3', 'fpanel']
    },
    {
      id: 'asus',
      name: 'ASUS PRIME B550M-A WIFI II',
      sub: 'AM4 · B550 · Micro-ATX · Wi-Fi 6 · DDR4',
      badge: 'Micro-ATX · ASUS Prime',
      desc: 'Placa cuadrada Micro-ATX con diseño geométrico Cyber-Lines, Wi-Fi 6 integrado y ASUS SafeSlot Core.',
      L: LAYOUTS.asus,
      wifi: true,
      keys: ['socket', 'dimm', 'atx24', 'eps', 'vrm', 'chipset', 'pcie16', 'm2', 'sata', 'io', 'cmos', 'wifi', 'cpufan', 'audio']
    },
    {
      id: 'giga',
      name: 'Gigabyte B550M Aorus Elite',
      sub: 'AM4 · B550 · Micro-ATX · DDR4',
      badge: 'Micro-ATX · Aorus Elite',
      desc: 'Estética Aorus Falcon con VRM angular, PCIe Ultra Durable Armor y botón Q-Flash Plus en placa.',
      L: LAYOUTS.giga,
      keys: ['socket', 'dimm', 'atx24', 'eps', 'vrm', 'chipset', 'pcie16', 'pcie1', 'm2', 'sata', 'io', 'bios', 'fpanel', 'faudio']
    },
    {
      id: 'asrock',
      name: 'ASRock B550M Pro4',
      sub: 'AM4 · B550 · Micro-ATX · DDR4',
      badge: 'Micro-ATX · ASRock Super Alloy',
      desc: 'PCB Sapphire Black con franjas deportivas blancas, doble disipador XXL de aluminio y M.2 Armor.',
      L: LAYOUTS.asrock,
      keys: ['socket', 'dimm', 'atx24', 'eps', 'vrm', 'chipset', 'pcie16', 'm2', 'sata', 'io', 'cmos', 'usb3', 'audio', 'bios']
    }
  ];

  /* ---------- Gráficos SVG Ultra Realistas ---------- */
  function svgDefs() {
    return `
    <defs>
      <!-- Brushed Dark Metal (MSI / Gigabyte) -->
      <linearGradient id="g-alum-dark" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#2c2e35"/>
        <stop offset="25%" stop-color="#1b1c20"/>
        <stop offset="50%" stop-color="#383c47"/>
        <stop offset="75%" stop-color="#1e2025"/>
        <stop offset="100%" stop-color="#141518"/>
      </linearGradient>

      <!-- Brushed Silver Aluminum (ASUS / ASRock) -->
      <linearGradient id="g-alum-silver" x1="0%" y1="0%" x2="100%" y2="80%">
        <stop offset="0%" stop-color="#c8ced8"/>
        <stop offset="25%" stop-color="#edf2f8"/>
        <stop offset="50%" stop-color="#a4abb8"/>
        <stop offset="75%" stop-color="#f4f8fd"/>
        <stop offset="100%" stop-color="#939aa5"/>
      </linearGradient>

      <!-- Stainless Steel Armor (PCIe x16) -->
      <linearGradient id="g-steel" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#b2bac5"/>
        <stop offset="18%" stop-color="#ffffff"/>
        <stop offset="45%" stop-color="#8a93a0"/>
        <stop offset="68%" stop-color="#eef3f7"/>
        <stop offset="100%" stop-color="#646d79"/>
      </linearGradient>

      <!-- Gold Audio Capacitor -->
      <linearGradient id="g-gold-cap" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#b3820a"/>
        <stop offset="28%" stop-color="#ffe24d"/>
        <stop offset="55%" stop-color="#cf980f"/>
        <stop offset="80%" stop-color="#fff4a3"/>
        <stop offset="100%" stop-color="#8a5a02"/>
      </linearGradient>

      <!-- Solid Polymer Capacitor (Silver Can) -->
      <linearGradient id="g-cap-can" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#dce1e8"/>
        <stop offset="50%" stop-color="#ffffff"/>
        <stop offset="100%" stop-color="#9aa0ac"/>
      </linearGradient>

      <!-- CMOS Coin Battery CR2032 -->
      <linearGradient id="g-cmos" x1="20%" y1="20%" x2="80%" y2="80%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="35%" stop-color="#d4dbe4"/>
        <stop offset="70%" stop-color="#f8fafc"/>
        <stop offset="100%" stop-color="#94a3b8"/>
      </linearGradient>

      <!-- AM4 Socket Cream Plastic -->
      <linearGradient id="g-am4-body" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#eff2f5"/>
        <stop offset="50%" stop-color="#dfe3e8"/>
        <stop offset="100%" stop-color="#cdd3da"/>
      </linearGradient>

      <!-- Lever Chrome -->
      <linearGradient id="g-lever" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#cbd5e1"/>
        <stop offset="50%" stop-color="#ffffff"/>
        <stop offset="100%" stop-color="#94a3b8"/>
      </linearGradient>

      <!-- PCB subtle surface lighting -->
      <linearGradient id="g-pcb-light" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.04"/>
        <stop offset="100%" stop-color="#000000" stop-opacity="0.25"/>
      </linearGradient>

      <!-- Drop Shadows for 3D realism -->
      <filter id="f-drop-sm" x="-15%" y="-15%" width="130%" height="130%">
        <feDropShadow dx="0.8" dy="1.2" stdDeviation="0.8" flood-color="#000" flood-opacity="0.6"/>
      </filter>
      <filter id="f-drop-lg" x="-15%" y="-15%" width="130%" height="130%">
        <feDropShadow dx="1.5" dy="2.2" stdDeviation="1.8" flood-color="#000" flood-opacity="0.7"/>
      </filter>

      <!-- High density pin patterns -->
      <pattern id="pat-am4" width="3" height="3" patternUnits="userSpaceOnUse">
        <circle cx="1.5" cy="1.5" r="0.75" fill="#475569"/>
      </pattern>
      <pattern id="pat-dimm" width="2" height="6" patternUnits="userSpaceOnUse">
        <rect x="0.5" y="1" width="1" height="4" fill="#d97706" opacity="0.85"/>
      </pattern>
    </defs>
    `;
  }

  const R = (x, y, w, h, f, s, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${s ? ` stroke="${s}" stroke-width="1"` : ''} ${extra}/>`;
  const C = (x, y, r, f, s, sw = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${sw}"` : ''}/>`;
  const T = (x, y, text, size, fill, weight = 'normal', anchor = 'start', extra = '') => `<text x="${x}" y="${y}" font-size="${size}" font-family="Arial, sans-serif" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" ${extra}>${text}</text>`;

  function drawMountHole(x, y) {
    let o = C(x, y, 6.5, '#737a85', '#2a2e35', 0.5);
    for (let a = 0; a < 360; a += 45) {
      const rad = a * Math.PI / 180;
      const x1 = x + Math.cos(rad) * 4.2, y1 = y + Math.sin(rad) * 4.2;
      const x2 = x + Math.cos(rad) * 6.5, y2 = y + Math.sin(rad) * 6.5;
      o += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#cbd5e1" stroke-width="1"/>`;
    }
    o += C(x, y, 3.5, '#0b0b0e', '#334155', 0.8);
    return o;
  }

  function drawCap(x, y, markColor = '#2563eb', d = 8) {
    const r = d / 2;
    let o = C(x, y, r, 'url(#g-cap-can)', '#475569', 0.5);
    o += `<path d="M ${x - r * 0.75} ${y} A ${r * 0.75} ${r * 0.75} 0 0 1 ${x + r * 0.75} ${y} Z" fill="${markColor}" opacity="0.85"/>`;
    o += `<line x1="${x - r + 1}" y1="${y}" x2="${x + r - 1}" y2="${y}" stroke="rgba(255,255,255,0.4)" stroke-width="0.5"/>`;
    return o;
  }

  function drawChoke(x, y, size = 9, label = 'R80') {
    let o = `<g filter="url(#f-drop-sm)">`;
    o += R(x, y, size, size, '#1e2025', '#333742', 'rx="1"');
    o += R(x + 1, y + 1, size - 2, size - 2, '#282b33', '#111317', 'rx="0.5"');
    if (size >= 8) {
      o += T(x + size / 2, y + size / 2 + 2, label, 3.2, '#94a3b8', 'bold', 'middle');
    }
    o += `</g>`;
    return o;
  }

  function drawAM4(x, y, w, h) {
    let o = `<g filter="url(#f-drop-lg)">`;
    o += R(x, y, w, h, 'url(#g-am4-body)', '#94a3b8', 'rx="3"');
    o += R(x + 2, y + 2, w - 4, h - 4, '#edf2f7', 'rgba(0,0,0,0.15)', 'rx="2"');

    // Retention brackets (top and bottom)
    o += R(x + 10, y - 6, w - 20, 9, '#18191c', '#0f1012', 'rx="1.5"');
    o += R(x + w / 2 - 10, y - 8, 20, 3, '#2a2c32', '#0f1012', 'rx="1"');
    o += C(x + 16, y - 1.5, 2.4, '#cbd5e1', '#475569', 0.5);
    o += `<path d="M ${x + 14.5} ${y - 1.5} h 3 M ${x + 16} ${y - 3} v 3" stroke="#475569" stroke-width="0.7"/>`;
    o += C(x + w - 16, y - 1.5, 2.4, '#cbd5e1', '#475569', 0.5);
    o += `<path d="M ${x + w - 17.5} ${y - 1.5} h 3 M ${x + w - 16} ${y - 3} v 3" stroke="#475569" stroke-width="0.7"/>`;

    o += R(x + 10, y + h - 3, w - 20, 9, '#18191c', '#0f1012', 'rx="1.5"');
    o += R(x + w / 2 - 10, y + h + 5, 20, 3, '#2a2c32', '#0f1012', 'rx="1"');
    o += C(x + 16, y + h + 1.5, 2.4, '#cbd5e1', '#475569', 0.5);
    o += `<path d="M ${x + 14.5} ${y + h + 1.5} h 3 M ${x + 16} ${y + h} v 3" stroke="#475569" stroke-width="0.7"/>`;
    o += C(x + w - 16, y + h + 1.5, 2.4, '#cbd5e1', '#475569', 0.5);
    o += `<path d="M ${x + w - 17.5} ${y + h + 1.5} h 3 M ${x + w - 16} ${y + h} v 3" stroke="#475569" stroke-width="0.7"/>`;

    // Pin matrix
    const pw = w - 18, ph = h - 18, px = x + 9, py = y + 9;
    o += R(px, py, pw, ph, '#cad1d8', '#8b939e');
    o += R(px, py, pw, ph, 'url(#pat-am4)');

    // AMD AM4 Central Voids
    o += R(px + pw / 2 - 10, py + ph / 2 - 12, 20, 24, '#d8dee6', '#9aa2ad');
    o += T(px + pw / 2, py + ph / 2 - 2, 'AMD', 6.5, '#475569', 'bold', 'middle');
    o += T(px + pw / 2, py + ph / 2 + 7, 'SOCKET AM4', 4.5, '#64748b', 'bold', 'middle');
    o += `<polygon points="${px + 2},${py + ph - 2} ${px + 7},${py + ph - 2} ${px + 2},${py + ph - 7}" fill="#f59e0b"/>`;

    // Chrome Lever
    o += R(x + w + 1, y + 4, 3, h - 8, 'url(#g-lever)', '#64748b', 'rx="1"');
    o += C(x + w + 2.5, y + 5, 3, '#94a3b8', '#475569');
    o += R(x + w + 1, y + h - 6, 7, 5, '#1e293b', '#0f172a', 'rx="1"');
    o += `</g>`;
    return o;
  }

  function drawDIMM(x, y, w, h, isAsus = false) {
    let o = `<g filter="url(#f-drop-sm)">`;
    const slotW = (w - 6) / 4;
    for (let i = 0; i < 4; i++) {
      const sx = x + i * (slotW + 2);
      const isGray = isAsus && (i === 1 || i === 3);
      const bodyColor = isGray ? '#6b7280' : '#1e2025';
      const latchColor = isGray ? '#9ca3af' : '#e2e8f0';

      o += R(sx, y, slotW, h, bodyColor, '#111317', 'rx="1"');
      const tw = slotW - 3;
      o += R(sx + 1.5, y + 8, tw, h - 16, '#090a0c', '#262930');
      o += R(sx + 2, y + 10, tw - 1, h - 20, 'url(#pat-dimm)');
      o += R(sx + 1, y + Math.round(h * 0.56), tw + 1, 3, bodyColor);

      o += R(sx - 0.5, y - 2, slotW + 1, 6, latchColor, '#334155', 'rx="1"');
      if (isAsus) {
        o += R(sx + 0.5, y + h - 4, slotW - 1, 4, bodyColor, '#111317');
      } else {
        o += R(sx - 0.5, y + h - 4, slotW + 1, 6, latchColor, '#334155', 'rx="1"');
      }
      o += T(sx + slotW / 2, y + h + 8, `DDR4_${i + 1}`, 3.2, '#94a3b8', 'bold', 'middle');
    }
    o += `</g>`;
    return o;
  }

  function drawPCIe16(x, y, w, h, isSteel = true) {
    let o = `<g filter="url(#f-drop-sm)">`;
    if (isSteel) {
      o += R(x, y, w, h, 'url(#g-steel)', '#475569', 'rx="1.5"');
      o += R(x + 12, y - 1, 6, 2, '#cbd5e1', '#334155');
      o += R(x + w - 24, y - 1, 6, 2, '#cbd5e1', '#334155');
      o += R(x + 12, y + h - 1, 6, 2, '#cbd5e1', '#334155');
      o += R(x + w - 24, y + h - 1, 6, 2, '#cbd5e1', '#334155');
      o += R(x + 4, y + 3, w - 22, h - 6, '#0f1115', '#2a2e36');
      o += R(x + 20, y + 2, 3, h - 4, '#475569');
    } else {
      o += R(x, y, w, h, '#18191d', '#333740', 'rx="1"');
      o += R(x + 4, y + 3, w - 22, h - 6, '#0b0c0e', '#22252c');
      o += R(x + 20, y + 2, 3, h - 4, '#18191d');
    }
    o += `<line x1="${x + 6}" y1="${y + h / 2}" x2="${x + 18}" y2="${y + h / 2}" stroke="#d97706" stroke-dasharray="1 1" stroke-width="2"/>`;
    o += `<line x1="${x + 24}" y1="${y + h / 2}" x2="${x + w - 20}" y2="${y + h / 2}" stroke="#d97706" stroke-dasharray="1 1" stroke-width="2"/>`;
    o += R(x + w - 16, y - 2, 16, h + 4, '#1e293b', '#0f172a', 'rx="1.5"');
    o += R(x + w - 12, y + 1, 10, h - 2, '#334155', '#1e293b', 'rx="1"');
    o += `</g>`;
    return o;
  }

  function drawPCIe1(x, y, w, h) {
    let o = `<g filter="url(#f-drop-sm)">`;
    o += R(x, y, w, h, '#18191d', '#374151', 'rx="1"');
    o += R(x + 3, y + 2.5, w - 12, h - 5, '#0b0c0e', '#1f2937');
    o += `<line x1="${x + 6}" y1="${y + h / 2}" x2="${x + w - 12}" y2="${y + h / 2}" stroke="#d97706" stroke-dasharray="1 1" stroke-width="1.8"/>`;
    o += R(x + w - 8, y - 1, 8, h + 2, '#334155', '#0f172a', 'rx="1"');
    o += `</g>`;
    return o;
  }

  function drawM2(x, y, w, h, boardId) {
    let o = `<g filter="url(#f-drop-sm)">`;
    if (boardId === 'msi') {
      o += R(x, y, w, h, 'url(#g-alum-dark)', '#475569', 'rx="2"');
      o += `<polygon points="${x + w - 14},${y} ${x + w},${y + 8} ${x + w},${y + h} ${x + w - 14},${y + h}" fill="#22252c"/>`;
      o += `<line x1="${x + 4}" y1="${y + 2}" x2="${x + w - 16}" y2="${y + 2}" stroke="#d32f2f" stroke-width="1.5"/>`;
      o += T(x + 12, y + h / 2 + 3, 'M.2 SHIELD FROZR', 5.5, '#e2e8f0', 'bold');
      o += C(x + w - 7, y + h / 2, 3.5, '#cbd5e1', '#334155', 0.8);
      o += `<path d="M ${x + w - 9} ${y + h / 2} h 4 M ${x + w - 7} ${y + h / 2 - 2} v 4" stroke="#475569" stroke-width="0.8"/>`;
    } else if (boardId === 'asrock') {
      o += R(x, y, w, h, 'url(#g-alum-silver)', '#64748b', 'rx="2"');
      o += `<line x1="${x + 4}" y1="${y + 3}" x2="${x + w - 16}" y2="${y + 3}" stroke="#ffffff" stroke-width="1"/>`;
      o += T(x + 12, y + h / 2 + 3, 'M.2 ARMOR · HYPER M.2', 5, '#1e293b', 'bold');
      o += C(x + w - 7, y + h / 2, 3.5, '#94a3b8', '#334155', 0.8);
      o += `<path d="M ${x + w - 9} ${y + h / 2} h 4 M ${x + w - 7} ${y + h / 2 - 2} v 4" stroke="#475569" stroke-width="0.8"/>`;
    } else {
      o += R(x, y + 2, 12, h - 4, '#18191c', '#3b4252', 'rx="1"');
      o += `<line x1="${x + 2}" y1="${y + h / 2}" x2="${x + 10}" y2="${y + h / 2}" stroke="#d97706" stroke-dasharray="1 1" stroke-width="2"/>`;
      o += R(x + 14, y + 3, w - 16, h - 6, 'rgba(15, 23, 42, 0.45)', '#334155', 'stroke-dasharray="2 2"');
      for (const sx of [x + 36, x + 56, x + w - 8]) {
        o += C(sx, y + h / 2, 3.2, '#eab308', '#78350f', 0.5);
        o += C(sx, y + h / 2, 1.8, '#cbd5e1', '#334155', 0.5);
      }
      o += T(x + 20, y + h / 2 + 2.5, 'PCIE 4.0 M.2', 4.5, '#64748b', 'bold');
    }
    o += `</g>`;
    return o;
  }

  function drawCMOS(x, y, w, h) {
    const cx = x + w / 2, cy = y + h / 2, r = w / 2;
    let o = `<g filter="url(#f-drop-sm)">`;
    o += C(cx, cy, r, '#141518', '#333741', 1);
    o += `<path d="M ${cx - 4} ${cy - r - 1} h 8 v 3 h -8 Z" fill="#94a3b8" stroke="#475569" stroke-width="0.5"/>`;
    o += C(cx, cy, r - 2.5, 'url(#g-cmos)', '#64748b', 0.8);
    o += T(cx, cy - 2.5, '+', 7, '#475569', 'bold', 'middle');
    o += T(cx, cy + 2.5, 'CR2032', 4, '#475569', 'bold', 'middle');
    o += T(cx, cy + 6.5, 'LITHIUM 3V', 2.8, '#64748b', 'normal', 'middle');
    o += `</g>`;
    return o;
  }

  function drawATX24(x, y, w, h) {
    let o = `<g filter="url(#f-drop-sm)">`;
    o += R(x, y, w, h, '#18191c', '#475569', 'rx="1"');
    o += R(x - 2, y + h / 2 - 10, 2.5, 20, '#334155', '#1e293b', 'rx="0.5"');
    const pinH = (h - 6) / 12;
    for (let r = 0; r < 12; r++) {
      const py = y + 3 + r * pinH;
      o += R(x + 2.5, py + 0.5, pinH - 1, pinH - 1, '#090a0c', '#334155');
      o += R(x + w / 2 + 0.5, py + 0.5, pinH - 1, pinH - 1, '#090a0c', '#334155');
      o += C(x + 2.5 + (pinH - 1) / 2, py + 0.5 + (pinH - 1) / 2, 0.8, '#f59e0b');
      o += C(x + w / 2 + 0.5 + (pinH - 1) / 2, py + 0.5 + (pinH - 1) / 2, 0.8, '#f59e0b');
    }
    o += `</g>`;
    return o;
  }

  function drawEPS8(x, y, w, h) {
    let o = `<g filter="url(#f-drop-sm)">`;
    o += R(x, y, w, h, '#18191c', '#475569', 'rx="1"');
    o += R(x + w / 2 - 8, y - 2, 16, 2.5, '#334155', '#1e293b', 'rx="0.5"');
    const pinW = (w - 6) / 4;
    for (let c = 0; c < 4; c++) {
      const px = x + 3 + c * pinW;
      o += R(px + 0.5, y + 2, pinW - 1, (h - 6) / 2, '#090a0c', '#334155');
      o += R(px + 0.5, y + h / 2 + 1, pinW - 1, (h - 6) / 2, '#090a0c', '#334155');
      o += C(px + pinW / 2, y + 2 + (h - 6) / 4, 0.8, '#f59e0b');
      o += C(px + pinW / 2, y + h / 2 + 1 + (h - 6) / 4, 0.8, '#f59e0b');
    }
    o += `</g>`;
    return o;
  }

  function drawSATA(x, y, w, h, count = 4) {
    let o = `<g filter="url(#f-drop-sm)">`;
    const rows = count <= 4 ? 2 : 3;
    const bh = (h - (rows - 1) * 3) / rows;
    for (let r = 0; r < rows; r++) {
      const py = y + r * (bh + 3);
      o += R(x, py, w, bh, '#111215', '#374151', 'rx="1"');
      const subW = (w - 5) / 2;
      for (let c = 0; c < 2; c++) {
        const px = x + 2 + c * (subW + 1);
        o += R(px, py + 1.5, subW, bh - 3, '#090a0c', '#1f242d');
        o += `<path d="M ${px + 2} ${py + 3} h 6 v 2 h -4 v ${bh - 8} h -2 Z" fill="#dc2626"/>`;
        o += `<line x1="${px + 4}" y1="${py + bh - 4}" x2="${px + subW - 3}" y2="${py + bh - 4}" stroke="#d97706" stroke-width="1"/>`;
      }
    }
    o += `</g>`;
    return o;
  }

  function drawRearIO(x, y, w, h, boardId) {
    let o = `<g filter="url(#f-drop-sm)">`;
    const isMsi = boardId === 'msi';
    const baseFill = isMsi ? '#141518' : '#cbd5e1';
    const stroke = isMsi ? '#2a2e37' : '#64748b';
    o += R(x, y, w, h, baseFill, stroke, 'rx="1.5"');

    let cy = y + 4;
    if (isMsi) {
      o += C(x + 8, cy + 4, 3, '#334155', '#94a3b8');
      o += C(x + w - 12, cy + 6, 5, '#8b5cf6', '#1e1b4b');
      o += R(x + 4, cy + 14, w - 8, 12, '#18191c', '#475569');
      cy += 30;
      o += R(x + 4, cy, w - 8, 14, '#94a3b8', '#334155');
      o += R(x + 6, cy + 2, w - 12, 10, '#0f172a');
      o += R(x + 4, cy + 18, w - 8, 13, '#94a3b8', '#334155');
      o += R(x + 6, cy + 20, w - 12, 9, '#0f172a');
      cy += 36;
      o += R(x + 4, cy, w - 8, 14, '#1e40af', '#1e3a8a');
      cy += 18;
      o += R(x + 4, cy, w - 8, 18, '#64748b', '#334155');
      o += R(x + 6, cy + 2, w - 12, 14, '#0f172a');
      o += C(x + 8, cy + 14, 1.2, '#22c55e');
      o += C(x + w - 8, cy + 14, 1.2, '#f97316');
      cy += 22;
      o += R(x + 4, cy, (w - 10) / 2, 12, '#dc2626', '#991b1b');
      o += R(x + (w - 10) / 2 + 6, cy + 2, (w - 10) / 2 - 2, 8, '#334155', '#64748b', 'rx="3"');
      cy += 16;
      o += R(x + 4, cy, 10, 10, '#000000', '#dc2626');
      o += C(x + 9, cy + 5, 2, '#ef4444');
      for (let i = 0; i < 5; i++) {
        const jx = x + 8 + (i % 2) * 16, jy = cy + 14 + Math.floor(i / 2) * 11;
        o += C(jx, jy, 4, '#1e293b', '#eab308', 1);
        o += C(jx, jy, 1.8, '#000000');
      }
    } else if (boardId === 'asus') {
      o += C(x + 12, cy + 7, 6, '#8b5cf6', '#1e1b4b');
      cy += 18;
      o += R(x + 4, cy, w - 8, 16, '#2563eb', '#1d4ed8');
      o += T(x + w / 2, cy + 11, 'VGA', 4, '#ffffff', 'bold', 'middle');
      cy += 20;
      o += R(x + 4, cy, w - 8, 16, '#e2e8f0', '#64748b');
      cy += 20;
      o += R(x + 4, cy, w - 8, 12, '#94a3b8', '#334155');
      cy += 16;
      o += R(x + 4, cy, w - 8, 14, '#0d9488', '#115e59');
      cy += 18;
      o += R(x + 4, cy, w - 8, 16, '#64748b', '#334155');
      cy += 20;
      o += C(x + 10, cy + 6, 4.5, '#eab308', '#78350f', 1);
      o += C(x + 10, cy + 6, 1.2, '#0f172a');
      o += C(x + w - 10, cy + 6, 4.5, '#eab308', '#78350f', 1);
      o += C(x + w - 10, cy + 6, 1.2, '#0f172a');
      cy += 16;
      const colors = ['#3b82f6', '#22c55e', '#ec4899'];
      for (let i = 0; i < 3; i++) {
        o += C(x + 7 + i * 11, cy + 6, 4.2, colors[i], '#1e293b', 1);
        o += C(x + 7 + i * 11, cy + 6, 1.8, '#0f172a');
      }
    } else if (boardId === 'giga') {
      o += C(x + 12, cy + 7, 6, '#8b5cf6', '#1e1b4b');
      cy += 18;
      o += R(x + 4, cy, w - 8, 16, '#e2e8f0', '#64748b');
      cy += 20;
      o += R(x + 4, cy, w - 8, 12, '#94a3b8', '#334155');
      cy += 16;
      o += R(x + 4, cy, w - 8, 14, '#1d4ed8', '#1e3a8a');
      cy += 18;
      o += R(x + 4, cy, w - 8, 16, '#64748b', '#334155');
      cy += 20;
      o += R(x + 4, cy, w - 8, 14, '#18191c', '#475569');
      cy += 18;
      const colors = ['#3b82f6', '#22c55e', '#ec4899'];
      for (let i = 0; i < 3; i++) {
        o += C(x + 7 + i * 11, cy + 6, 4.2, colors[i], '#1e293b', 1);
        o += C(x + 7 + i * 11, cy + 6, 1.8, '#0f172a');
      }
    } else {
      o += R(x + 4, cy, w - 8, 16, '#2563eb', '#1d4ed8');
      cy += 20;
      o += R(x + 4, cy, w - 8, 12, '#94a3b8', '#334155');
      cy += 16;
      o += R(x + 4, cy, w - 8, 13, '#64748b', '#334155');
      cy += 17;
      o += R(x + 4, cy, (w - 10) / 2, 12, '#dc2626', '#991b1b');
      o += R(x + (w - 10) / 2 + 6, cy + 2, (w - 10) / 2 - 2, 8, '#334155', '#64748b', 'rx="3"');
      cy += 16;
      o += R(x + 4, cy, w - 8, 16, '#64748b', '#334155');
      cy += 20;
      o += R(x + 4, cy, w - 8, 14, '#1d4ed8', '#1e3a8a');
      cy += 18;
      const colors = ['#3b82f6', '#22c55e', '#ec4899'];
      for (let i = 0; i < 3; i++) {
        o += C(x + 7 + i * 11, cy + 6, 4.2, colors[i], '#1e293b', 1);
        o += C(x + 7 + i * 11, cy + 6, 1.8, '#0f172a');
      }
    }
    o += `</g>`;
    return o;
  }

  function drawAudio(x, y, w, h, isElna = false) {
    let o = `<g>`;
    o += `<path d="M ${x - 4} ${y - 12} C ${x + w + 8} ${y - 12}, ${x + w + 8} ${y + h}, ${x + 6} ${y + h + 10}" fill="none" stroke="#f59e0b" stroke-width="1.2" stroke-dasharray="8 2" opacity="0.85"/>`;
    o += R(x + 4, y + 4, 16, 16, '#18191d', '#475569', 'rx="1"');
    o += `<circle cx="${x + 7}" cy="${y + 7}" r="1" fill="#94a3b8"/>`;
    o += T(x + 12, y + 14, 'ALC', 4, '#94a3b8', 'bold', 'middle');

    const capGrad = isElna ? '#1e2025' : 'url(#g-gold-cap)';
    const stroke = isElna ? '#eab308' : '#854d0e';
    const caps = [
      [x + 26, y + 8, 7],
      [x + 35, y + 8, 7],
      [x + 26, y + 20, 7],
      [x + 35, y + 20, 7],
      [x + 12, y + 26, 6]
    ];
    for (const [cx, cy, d] of caps) {
      o += `<g filter="url(#f-drop-sm)">`;
      o += C(cx, cy, d / 2, capGrad, stroke, 0.8);
      o += `<path d="M ${cx - d / 4} ${cy - d / 2 + 0.5} A ${d / 2} ${d / 2} 0 0 1 ${cx + d / 4} ${cy - d / 2 + 0.5} Z" fill="#000000" opacity="0.6"/>`;
      o += `<path d="M ${cx - 1.5} ${cy} h 3 M ${cx} ${cy - 1.5} v 3" stroke="#eab308" stroke-width="0.5"/>`;
      o += `</g>`;
    }
    o += `</g>`;
    return o;
  }

  function drawFrontPanel(x, y, w, h) {
    let o = `<g filter="url(#f-drop-sm)">`;
    o += R(x, y, w, h, '#18191c', '#475569', 'rx="1"');
    const dx = (w - 6) / 5;
    for (let c = 0; c < 5; c++) {
      const px = x + 3 + c * dx + dx / 2;
      o += C(px, y + 3.5, 0.9, '#f59e0b');
      if (c !== 4) o += C(px, y + h - 3.5, 0.9, '#f59e0b');
    }
    o += T(x + w / 2, y + h + 6, 'JFP1 / PANEL', 3.5, '#94a3b8', 'bold', 'middle');
    o += `</g>`;
    return o;
  }

  function drawFrontAudio(x, y, w, h) {
    let o = `<g filter="url(#f-drop-sm)">`;
    o += R(x, y, w, h, '#18191c', '#475569', 'rx="1"');
    const dx = (w - 6) / 5;
    for (let c = 0; c < 5; c++) {
      const px = x + 3 + c * dx + dx / 2;
      if (c !== 3) o += C(px, y + 3.5, 0.9, '#f59e0b');
      o += C(px, y + h - 3.5, 0.9, '#f59e0b');
    }
    o += T(x + w / 2, y + h + 6, 'JAUD1 / AUDIO', 3.5, '#94a3b8', 'bold', 'middle');
    o += `</g>`;
    return o;
  }

  function drawUSB3(x, y, w, h) {
    let o = `<g filter="url(#f-drop-sm)">`;
    o += R(x, y, w, h, '#1d4ed8', '#1e3a8a', 'rx="1.5"');
    o += R(x + 2, y + 2, w - 4, h - 4, '#0f172a', '#1e293b');
    o += R(x, y + h / 2 - 3, 2.5, 6, '#0f172a');
    for (let r = 0; r < 9; r++) {
      const py = y + 4 + r * (h - 8) / 9;
      o += C(x + 5, py, 0.7, '#fbbf24');
      o += C(x + w - 5, py, 0.7, '#fbbf24');
    }
    o += T(x + w / 2, y - 3, 'USB 3.0', 3.5, '#93c5fd', 'bold', 'middle');
    o += `</g>`;
    return o;
  }

  function drawBIOS(x, y, w, h, hasButton = false) {
    let o = `<g filter="url(#f-drop-sm)">`;
    o += R(x, y, 14, 12, '#18191c', '#475569', 'rx="1"');
    o += C(x + 3, y + 3, 0.9, '#94a3b8');
    o += T(x + 7, y + 8, 'BIOS', 3.2, '#94a3b8', 'bold', 'middle');
    for (let i = 0; i < 4; i++) {
      o += `<line x1="${x - 1.5}" y1="${y + 2 + i * 2.8}" x2="${x}" y2="${y + 2 + i * 2.8}" stroke="#cbd5e1" stroke-width="0.8"/>`;
      o += `<line x1="${x + 14}" y1="${y + 2 + i * 2.8}" x2="${x + 15.5}" y2="${y + 2 + i * 2.8}" stroke="#cbd5e1" stroke-width="0.8"/>`;
    }
    if (hasButton) {
      o += R(x + 18, y, 12, 12, '#e2e8f0', '#64748b', 'rx="2"');
      o += C(x + 24, y + 6, 3.5, '#f97316', '#c2410c');
      o += T(x + 16, y + 18, 'Q-FLASH+', 3.2, '#f97316', 'bold', 'middle');
    }
    o += `</g>`;
    return o;
  }

  function drawCPUFan(x, y, w, h) {
    let o = `<g filter="url(#f-drop-sm)">`;
    o += R(x, y, w, h, '#f8fafc', '#94a3b8', 'rx="1"');
    o += R(x + 2, y, w - 4, 2, '#475569');
    const dx = (w - 4) / 4;
    for (let i = 0; i < 4; i++) {
      o += C(x + 2 + i * dx + dx / 2, y + h / 2 + 1, 0.9, '#475569');
    }
    o += T(x + w / 2, y + h + 6, 'CPU_FAN', 3.5, '#94a3b8', 'bold', 'middle');
    o += `</g>`;
    return o;
  }

  function drawWiFi(x, y, w, h) {
    let o = `<g filter="url(#f-drop-sm)">`;
    o += R(x, y, w, h, '#15803d', '#14532d', 'rx="1"');
    o += R(x + 2, y + 2, w - 12, h - 4, 'url(#g-steel)', '#64748b', 'rx="1"');
    o += T(x + (w - 12) / 2 + 2, y + h / 2 + 2, 'Wi-Fi 6', 4.5, '#1e293b', 'bold', 'middle');
    o += C(x + w - 5, y + 6, 3.5, '#eab308', '#78350f', 0.8);
    o += C(x + w - 5, y + h - 6, 3.5, '#eab308', '#78350f', 0.8);
    o += `</g>`;
    return o;
  }

  function drawMsiVRM(x, y, w, h) {
    let o = '<g filter="url(#f-drop-lg)">';
    o += R(x, y, 44, 120, 'url(#g-alum-dark)', '#475569', 'rx="2"');
    o += '<polygon points="' + (x + 30) + ',' + y + ' ' + (x + 44) + ',' + (y + 14) + ' ' + (x + 44) + ',' + (y + 120) + ' ' + x + ',' + (y + 120) + ' ' + x + ',' + y + '" fill="url(#g-alum-dark)"/>';
    o += '<line x1="' + (x + 3) + '" y1="' + (y + 20) + '" x2="' + (x + 36) + '" y2="' + (y + 20) + '" stroke="#d32f2f" stroke-width="2.5"/>';
    for (let i = 0; i < 6; i++) {
      o += '<line x1="' + (x + 4) + '" y1="' + (y + 36 + i * 12) + '" x2="' + (x + 38) + '" y2="' + (y + 36 + i * 12) + '" stroke="#0f1115" stroke-width="2"/>';
      o += '<line x1="' + (x + 4) + '" y1="' + (y + 37 + i * 12) + '" x2="' + (x + 38) + '" y2="' + (y + 37 + i * 12) + '" stroke="#475569" stroke-width="0.8"/>';
    }
    o += T(x + 20, y + 112, 'MPG', 8, '#e2e8f0', 'bold', 'middle');

    o += R(x + 46, y, 96, 26, 'url(#g-alum-dark)', '#475569', 'rx="2"');
    for (let i = 0; i < 3; i++) {
      o += '<line x1="' + (x + 50) + '" y1="' + (y + 6 + i * 7) + '" x2="' + (x + 138) + '" y2="' + (y + 6 + i * 7) + '" stroke="#0f1115" stroke-width="2"/>';
    }
    o += '</g>';

    for (let i = 0; i < 8; i++) {
      o += drawChoke(x + 46, y + 32 + i * 11, 8.5, 'R80');
      o += drawCap(x + 58, y + 36 + i * 11, '#dc2626', 7);
    }
    for (let i = 0; i < 4; i++) {
      o += drawChoke(x + 60 + i * 18, y + 28, 8.5, 'R80');
      o += drawCap(x + 64 + i * 18, y + 38, '#dc2626', 7);
    }
    return o;
  }

  function drawMsiChipset(x, y, w, h) {
    let o = '<g filter="url(#f-drop-lg)">';
    o += '<polygon points="' + x + ',' + y + ' ' + (x + w) + ',' + y + ' ' + (x + w) + ',' + (y + h - 16) + ' ' + (x + w - 16) + ',' + (y + h) + ' ' + x + ',' + (y + h) + '" fill="url(#g-alum-dark)" stroke="#475569" stroke-width="1"/>';
    o += '<line x1="' + (x + 6) + '" y1="' + (y + h - 8) + '" x2="' + (x + w - 24) + '" y2="' + (y + 12) + '" stroke="#d32f2f" stroke-width="2"/>';
    o += '<line x1="' + (x + 14) + '" y1="' + (y + h - 6) + '" x2="' + (x + w - 16) + '" y2="' + (y + 20) + '" stroke="#333742" stroke-width="2"/>';
    o += T(x + w / 2 - 4, y + 26, 'MSI', 7.5, '#e2e8f0', 'bold', 'middle');
    o += T(x + w / 2 - 4, y + 36, 'B550', 5.5, '#94a3b8', 'bold', 'middle');
    o += C(x + 8, y + 8, 2, '#475569');
    o += C(x + w - 8, y + 8, 2, '#475569');
    o += '</g>';
    return o;
  }

  function drawAsusVRM(x, y, w, h) {
    let o = '<g filter="url(#f-drop-lg)">';
    o += R(x, y, 38, 106, 'url(#g-alum-silver)', '#64748b', 'rx="2"');
    for (let i = 0; i < 5; i++) {
      const gx = x + 6 + i * 6.5;
      o += '<line x1="' + gx + '" y1="' + (y + 6) + '" x2="' + gx + '" y2="' + (y + 98) + '" stroke="#475569" stroke-width="1.8"/>';
      o += '<line x1="' + (gx + 0.5) + '" y1="' + (y + 6) + '" x2="' + (gx + 0.5) + '" y2="' + (y + 98) + '" stroke="#ffffff" stroke-width="0.8"/>';
    }
    o += T(x + 19, y + 102, 'PRIME', 5, '#1e293b', 'bold', 'middle');
    o += '</g>';

    for (let i = 0; i < 7; i++) {
      o += drawChoke(x + 40, y + 8 + i * 14, 8.5, '1R0');
      o += drawCap(x + 50, y + 12 + i * 14, '#2563eb', 7.5);
    }
    for (let i = 0; i < 4; i++) {
      o += drawChoke(x + 44 + i * 18, y - 6, 8.5, '1R0');
      o += drawCap(x + 48 + i * 18, y + 4, '#2563eb', 7.5);
    }
    return o;
  }

  function drawAsusChipset(x, y, w, h) {
    const cx = x + w / 2, cy = y + h / 2, r = w / 2 - 2;
    let o = '<g filter="url(#f-drop-lg)">';
    o += C(cx, cy, r, 'url(#g-alum-silver)', '#64748b', 1);
    o += C(cx, cy, r - 5, 'url(#g-alum-silver)', '#cbd5e1', 0.8);
    o += C(cx, cy, r - 12, '#1e293b', '#0f172a', 1);
    o += T(cx, cy + 2.5, 'PRIME', 6, '#ffffff', 'bold', 'middle');
    o += T(cx, cy + 9, 'B550', 4, '#94a3b8', 'bold', 'middle');
    o += '</g>';
    return o;
  }

  function drawGigaVRM(x, y, w, h) {
    let o = '<g filter="url(#f-drop-lg)">';
    o += '<polygon points="' + x + ',' + y + ' ' + (x + 40) + ',' + y + ' ' + (x + 40) + ',' + (y + 110) + ' ' + (x + 6) + ',' + (y + 110) + ' ' + x + ',' + (y + 96) + '" fill="url(#g-alum-dark)" stroke="#475569" stroke-width="1"/>';
    o += '<line x1="' + (x + 4) + '" y1="' + (y + 4) + '" x2="' + (x + 36) + '" y2="' + (y + 4) + '" stroke="#cbd5e1" stroke-width="1.5"/>';
    o += '<line x1="' + (x + 4) + '" y1="' + (y + 8) + '" x2="' + (x + 36) + '" y2="' + (y + 8) + '" stroke="#f97316" stroke-width="2"/>';
    o += '<path d="M ' + (x + 20) + ' ' + (y + 24) + ' l 8 8 h -6 l -4 8 l -2 -6 l -6 2 Z" fill="#f97316"/>';
    o += T(x + 20, y + 54, 'AORUS', 6.5, '#e2e8f0', 'bold', 'middle');
    for (let i = 0; i < 4; i++) {
      o += '<line x1="' + (x + 4) + '" y1="' + (y + 64 + i * 11) + '" x2="' + (x + 36) + '" y2="' + (y + 64 + i * 11) + '" stroke="#0f1115" stroke-width="1.8"/>';
    }
    o += '</g>';

    for (let i = 0; i < 7; i++) {
      o += drawChoke(x + 42, y + 10 + i * 14, 8.5, 'LR22');
      o += drawCap(x + 52, y + 14 + i * 14, '#1e293b', 7.5);
    }
    for (let i = 0; i < 4; i++) {
      o += drawChoke(x + 46 + i * 18, y - 4, 8.5, 'LR22');
      o += drawCap(x + 50 + i * 18, y + 6, '#1e293b', 7.5);
    }
    return o;
  }

  function drawGigaChipset(x, y, w, h) {
    let o = '<g filter="url(#f-drop-lg)">';
    o += '<polygon points="' + x + ',' + (y + 12) + ' ' + (x + 14) + ',' + y + ' ' + (x + w) + ',' + y + ' ' + (x + w) + ',' + (y + h) + ' ' + (x + 12) + ',' + (y + h) + ' ' + x + ',' + (y + h - 14) + '" fill="url(#g-alum-dark)" stroke="#475569" stroke-width="1"/>';
    o += '<line x1="' + (x + 14) + '" y1="' + (y + 2) + '" x2="' + (x + w - 4) + '" y2="' + (y + 2) + '" stroke="#cbd5e1" stroke-width="1"/>';
    const fx = x + w / 2, fy = y + h / 2 - 4;
    o += '<path d="M ' + fx + ' ' + (fy - 10) + ' l 10 10 h -7 l -5 10 l -3 -8 l -7 3 Z" fill="#f97316"/>';
    o += T(fx, fy + 18, 'AORUS', 6.5, '#ffffff', 'bold', 'middle');
    o += '</g>';
    return o;
  }

  function drawAsrockVRM(x, y, w, h) {
    let o = '<g filter="url(#f-drop-lg)">';
    o += R(x, y, 40, 112, 'url(#g-alum-silver)', '#64748b', 'rx="2"');
    for (let i = 0; i < 7; i++) {
      o += '<line x1="' + (x + 4) + '" y1="' + (y + 14 + i * 13) + '" x2="' + (x + 36) + '" y2="' + (y + 14 + i * 13) + '" stroke="#475569" stroke-width="2"/>';
      o += '<line x1="' + (x + 4) + '" y1="' + (y + 15 + i * 13) + '" x2="' + (x + 36) + '" y2="' + (y + 15 + i * 13) + '" stroke="#ffffff" stroke-width="0.8"/>';
    }
    o += T(x + 20, y + 106, 'ASRock', 5.5, '#1e293b', 'bold', 'middle');

    o += R(x + 42, y, 102, 28, 'url(#g-alum-silver)', '#64748b', 'rx="2"');
    for (let i = 0; i < 4; i++) {
      o += '<line x1="' + (x + 46) + '" y1="' + (y + 6 + i * 6) + '" x2="' + (x + 140) + '" y2="' + (y + 6 + i * 6) + '" stroke="#475569" stroke-width="1.8"/>';
      o += '<line x1="' + (x + 46) + '" y1="' + (y + 7 + i * 6) + '" x2="' + (x + 140) + '" y2="' + (y + 7 + i * 6) + '" stroke="#ffffff" stroke-width="0.8"/>';
    }
    o += '</g>';

    for (let i = 0; i < 7; i++) {
      o += drawChoke(x + 42, y + 32 + i * 11, 8.5, '50A');
      o += drawCap(x + 54, y + 36 + i * 11, '#090a0c', 7.5);
    }
    return o;
  }

  function drawAsrockChipset(x, y, w, h) {
    let o = '<g filter="url(#f-drop-lg)">';
    o += R(x, y, w, h, 'url(#g-alum-silver)', '#64748b', 'rx="2"');
    o += '<line x1="' + (x + 6) + '" y1="' + (y + 6) + '" x2="' + (x + w - 6) + '" y2="' + (y + 6) + '" stroke="#ffffff" stroke-width="1.5"/>';
    o += R(x + 8, y + 12, w - 16, h - 24, '#1e293b', '#0f172a', 'rx="1"');
    o += T(x + w / 2, y + 28, 'PRO 4', 7.5, '#ffffff', 'bold', 'middle');
    o += T(x + w / 2, y + 38, 'ASRock B550', 4.5, '#94a3b8', 'bold', 'middle');
    o += '</g>';
    return o;
  }

  function boardSVG(b) {
    const { w, h } = b.L, id = b.id;
    let o = `<svg class="board" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true">`;
    o += svgDefs();

    if (id === 'msi') {
      o += R(1, 1, w - 2, h - 2, '#141518', '#000000', 'rx="4" stroke-width="2"');
      o += R(1, 1, w - 2, h - 2, 'url(#g-pcb-light)', null, 'rx="4"');
      o += '<line x1="0" y1="240" x2="140" y2="380" stroke="#d32f2f" stroke-width="1.5" opacity="0.45"/>';
      o += '<line x1="40" y1="210" x2="210" y2="380" stroke="#333742" stroke-width="2" opacity="0.6"/>';
      o += T(98, 156, 'MPG B550 GAMING PLUS', 6, '#cbd5e1', 'bold');
      o += T(98, 192, 'LIGHTNING GEN 4 M.2', 4, '#94a3b8', 'bold');
      o += T(206, 14, 'DDR4 BOOST', 4, '#94a3b8', 'bold');
      o += T(14, 320, 'AUDIO BOOST', 4, '#eab308', 'bold');

      for (const [mx, my] of [[12, 12], [160, 12], [308, 12], [12, 190], [160, 190], [308, 190], [12, 368], [160, 368], [308, 368]]) {
        o += drawMountHole(mx, my);
      }

      o += drawRearIO(0, 14, 34, 160, 'msi');
      o += drawMsiVRM(34, 14, 140, 120);
      o += drawEPS8(126, 2, 38, 13);
      o += drawAM4(94, 60, 84, 84);
      o += drawDIMM(202, 18, 46, 146, false);
      o += drawATX24(298, 36, 16, 72);
      o += drawUSB3(288, 158, 18, 30);
      o += drawM2(86, 166, 96, 22, 'msi');
      o += drawPCIe16(22, 198, 192, 16, true);
      o += drawPCIe1(22, 230, 72, 13);
      o += drawCMOS(118, 232, 26, 26);
      o += drawM2(98, 252, 88, 16, 'bare');
      o += drawPCIe16(22, 276, 192, 16, false);
      o += drawPCIe1(22, 306, 72, 13);
      o += drawMsiChipset(214, 242, 72, 72);
      o += drawSATA(282, 252, 34, 52, 6);
      o += drawAudio(8, 330, 42, 38, false);
      o += drawFrontPanel(262, 354, 50, 14);
    } else if (id === 'asus') {
      o += R(1, 1, w - 2, h - 2, '#18191c', '#000000', 'rx="4" stroke-width="2"');
      o += R(1, 1, w - 2, h - 2, 'url(#g-pcb-light)', null, 'rx="4"');
      o += '<path d="M 170 140 L 230 200 L 230 280 L 190 320 M 185 140 L 245 200 L 320 200 M 50 180 L 120 250 L 120 340 M 60 170 L 140 250 L 140 350" stroke="#e2e8f0" stroke-width="1.2" opacity="0.32" fill="none"/>';
      o += T(92, 152, 'PRIME B550M-A WIFI II', 6.5, '#f1f5f9', 'bold');
      o += T(208, 14, 'ASUS', 5.5, '#94a3b8', 'bold');

      for (const [mx, my] of [[12, 12], [188, 12], [364, 12], [12, 194], [364, 194], [12, 364], [188, 364], [364, 364]]) {
        o += drawMountHole(mx, my);
      }

      o += drawRearIO(0, 14, 38, 146, 'asus');
      o += drawWiFi(2, 120, 38, 32);
      o += drawAsusVRM(40, 20, 140, 110);
      o += drawEPS8(110, 2, 38, 13);
      o += drawCPUFan(176, 4, 30, 14);
      o += drawAM4(92, 56, 84, 84);
      o += drawDIMM(206, 18, 48, 144, true);
      o += drawATX24(348, 34, 16, 72);
      o += drawM2(88, 160, 94, 16, 'asus');
      o += drawPCIe16(24, 194, 188, 16, true);
      o += drawPCIe1(24, 230, 68, 13);
      o += drawPCIe1(24, 266, 68, 13);
      o += drawCMOS(124, 228, 26, 26);
      o += drawM2(88, 310, 88, 16, 'asus');
      o += drawAsusChipset(244, 236, 68, 68);
      o += drawSATA(334, 278, 34, 40, 4);
      o += drawAudio(8, 324, 42, 40, false);
      o += drawFrontPanel(298, 350, 52, 16);
    } else if (id === 'giga') {
      o += R(1, 1, w - 2, h - 2, '#15161a', '#000000', 'rx="4" stroke-width="2"');
      o += R(1, 1, w - 2, h - 2, 'url(#g-pcb-light)', null, 'rx="4"');
      o += '<path d="M 60 180 L 140 180 L 190 230 L 190 320 L 230 360 M 70 170 L 150 170 L 200 220 L 200 310" stroke="#f97316" stroke-width="1.2" opacity="0.38" fill="none"/>';
      o += T(92, 152, 'B550M AORUS ELITE', 6.5, '#f1f5f9', 'bold');
      o += T(208, 14, 'GIGABYTE', 5.5, '#94a3b8', 'bold');

      for (const [mx, my] of [[12, 12], [188, 12], [364, 12], [12, 194], [364, 194], [12, 364], [188, 364], [364, 364]]) {
        o += drawMountHole(mx, my);
      }

      o += drawRearIO(0, 14, 38, 146, 'giga');
      o += drawGigaVRM(40, 16, 140, 112);
      o += drawEPS8(112, 2, 38, 13);
      o += drawAM4(92, 56, 84, 84);
      o += drawDIMM(206, 18, 48, 144, false);
      o += drawATX24(348, 34, 16, 72);
      o += drawM2(88, 160, 94, 16, 'giga');
      o += drawPCIe16(24, 194, 188, 16, true);
      o += drawPCIe1(24, 232, 68, 13);
      o += drawPCIe16(24, 268, 188, 16, false);
      o += drawCMOS(124, 224, 26, 26);
      o += drawGigaChipset(244, 236, 68, 68);
      o += drawSATA(334, 276, 34, 40, 4);
      o += drawAudio(8, 322, 42, 40, false);
      o += drawFrontAudio(48, 352, 36, 14);
      o += drawBIOS(198, 344, 34, 22, true);
      o += drawFrontPanel(298, 350, 52, 16);
    } else {
      o += R(1, 1, w - 2, h - 2, '#17181c', '#000000', 'rx="4" stroke-width="2"');
      o += R(1, 1, w - 2, h - 2, 'url(#g-pcb-light)', null, 'rx="4"');
      o += '<path d="M 120 0 L 0 120 M 180 0 L 0 180 M 240 0 L 0 240 M 300 0 L 0 300 M 360 0 L 0 360 M 376 60 L 60 376 M 376 120 L 120 376" stroke="#ffffff" stroke-width="1.8" opacity="0.22" fill="none"/>';
      o += T(94, 152, 'B550M Pro4', 6.5, '#f1f5f9', 'bold');
      o += T(208, 14, 'ASRock', 5.5, '#94a3b8', 'bold');

      for (const [mx, my] of [[12, 12], [188, 12], [364, 12], [12, 194], [364, 194], [12, 364], [188, 364], [364, 364]]) {
        o += drawMountHole(mx, my);
      }

      o += drawRearIO(0, 14, 38, 146, 'asrock');
      o += drawAsrockVRM(40, 16, 146, 112);
      o += drawEPS8(136, 2, 38, 13);
      o += drawAM4(94, 56, 84, 84);
      o += drawDIMM(206, 18, 48, 144, false);
      o += drawATX24(348, 34, 16, 72);
      o += drawUSB3(334, 166, 18, 32);
      o += drawM2(88, 160, 98, 22, 'asrock');
      o += drawPCIe16(24, 196, 188, 16, true);
      o += drawPCIe1(24, 232, 68, 13);
      o += drawPCIe16(24, 268, 188, 16, false);
      o += drawCMOS(124, 228, 26, 26);
      o += drawAsrockChipset(244, 236, 68, 68);
      o += drawSATA(332, 262, 36, 52, 6);
      o += drawAudio(8, 322, 42, 40, true);
      o += drawBIOS(202, 344, 28, 18, false);
    }

    return o + '</svg>';
  }

  /* ---------- Utilidades ---------- */
  const el = (tag, cls, css, html) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (css) Object.assign(e.style, css);
    if (html != null) e.innerHTML = html;
    return e;
  };
  const px = (e, x, y) => { e.style.left = x + 'px'; e.style.top = y + 'px'; };
  const shuffle = a => {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const esc = s => String(s).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));

  let ac;
  function ding() {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const t = ac.currentTime;
      // High-tech dual harmonic chime
      const o1 = ac.createOscillator(), g1 = ac.createGain();
      o1.type = 'sine'; o1.frequency.setValueAtTime(880, t); o1.frequency.exponentialRampToValueAtTime(1760, t + 0.12);
      g1.gain.setValueAtTime(0.18, t); g1.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      o1.connect(g1); g1.connect(ac.destination);
      o1.start(t); o1.stop(t + 0.35);
    } catch (e) { /* sin audio */ }
  }

  function flash() {
    const f = $('#flash');
    if (!f) return;
    f.classList.add('on');
    setTimeout(() => f.classList.remove('on'), 300);
  }

  /* ---------- Estado y Pantallas ---------- */
  let player = '', scores = [], cur = 0, state = null;
  const header = (title, right) =>
    `<div class="head-left"><h1>${esc(title)}</h1></div><div class="head-right"><span class="badge-pill">${esc(right || '')}</span></div>`;

  /* (2) colocación con un clic: clic en la etiqueta y clic en el marcador */
  let dblSel = null;
  const ocupados = () => (state && state.markers ? state.markers.filter(m => m.by).length : 0);
  function seleccionarDbl(l) {
    if (dblSel) dblSel.classList.remove('dbl-sel');
    dblSel = l;
    if (l) l.classList.add('dbl-sel');
  }
  screen.addEventListener('click', e => {
    const sobre = e.target.closest('.label');
    if (!dblSel || !state || !state.markers || e.target.closest('button') || (sobre && (sobre === dblSel || !sobre._m))) return;
    const r = stage.getBoundingClientRect(), k = r.width / 640;
    const mx = (e.clientX - r.left) / k, my = (e.clientY - r.top) / k;
    let best = null, bd2 = 34 * 34;
    for (const m of state.markers) {
      const dd = (m.x - mx) ** 2 + (m.y - my) ** 2;
      if (dd < bd2 && (!m.by || m.by === dblSel)) { bd2 = dd; best = m; }
    }
    if (!best) return;
    const l = dblSel, antes = ocupados();
    seleccionarDbl(null);
    l.style.zIndex = ++state.z > 50 ? (state.z = 11) : state.z;
    l._aplicar(best, { x: l._pos.x, y: l._pos.y, m: l._m });
    if (ocupados() > antes) TIEMPO.reiniciar();
  });

  function intro() {
    TIEMPO.parar();
    screen.innerHTML = '';
    screen.append(el('div', 'head', null, header('Placas Base AM4 B550', 'Test Interactivo')));
    const d = el('div', 'intro', null, `
      <div class="intro-card">
        <h2>Identificación de Componentes de Placas Base</h2>
        <p class="intro-desc">Detalles visuales realistas basados en modelos reales de PcComponentes: esquemas detallados de socket AM4, VRM con disipadores de aluminio, ranuras PCIe blindadas con Steel Armor, ranuras M.2 NVMe con Shield Frozr/Armor, códecs de audio aislados y puertos reales.</p>
        <div class="boards-grid">
          ${BOARDS.map((b, i) => `
            <div class="board-card">
              <span class="board-num">0${i + 1}</span>
              <div class="board-info">
                <strong>${esc(b.name)}</strong>
                <small>${esc(b.sub)}</small>
              </div>
            </div>
          `).join('')}
        </div>
        <div class="player-input-wrap">
          <label for="pname">Nombre del participante</label>
          <input id="pname" maxlength="30" autocomplete="off" placeholder="Escribe tu nombre..." value="${esc(player)}">
        </div>
      </div>
    `);
    screen.append(d);

    const go = el('button', 'nbtn', { left: '250px', top: '422px', width: '140px', height: '38px' }, 'Comenzar Test');
    go.type = 'button';
    go.onclick = () => {
      player = $('#pname').value.trim();
      scores = [];
      cur = 0;
      showBoard();
    };
    screen.append(go);
    // (4)(5) nivel de tiempo y vídeo «Cómo se juega»
    const tl = el('div', 'tl-intro', { left: '0px', top: '342px', width: '640px' });
    tl.append(TIEMPO.selector(), botonVideo(), IDIOMA.selector());
    screen.append(tl);
    $('#pname').addEventListener('keydown', e => { if (e.key === 'Enter') go.click(); });
  }

  function showBoard() {
    const b = BOARDS[cur], L = b.L;
    screen.innerHTML = '';
    screen.append(el('div', 'head', null, header(b.name, `Placa ${cur + 1} / ${BOARDS.length}`)));
    const flashEl = el('div', '', null);
    flashEl.id = 'flash';
    screen.append(flashEl);

    const ox = 6 + Math.round((474 - L.w) / 2), oy = 48;
    const bd = el('div', 'board-wrap', { left: ox + 'px', top: oy + 'px', width: L.w + 'px', height: L.h + 'px' }, boardSVG(b));
    screen.append(bd);

    const sub = el('div', 'sub', null, `<b>${esc(b.name)}</b> · ${esc(b.sub)} · ${esc(b.desc)}`);
    screen.append(sub);

    const markers = b.keys.map(k => {
      const c = L.c[k];
      const cx = c[4] != null ? c[4] : c[0] + c[2] / 2;
      const cy = c[5] != null ? c[5] : c[1] + c[3] / 2;
      const m = {
        key: k,
        x: ox + cx,
        y: oy + cy,
        by: null,
        el: el('div', 'mk', { left: ox + cx - 11 + 'px', top: oy + cy - 11 + 'px' })
      };
      screen.append(m.el);
      return m;
    });

    const labels = shuffle(b.keys).map((k, i) => {
      const hx = 490, hy = 44 + i * 28;
      const l = el('div', 'label', null, esc(NAMES[k]));
      l.dataset.k = k;
      px(l, hx, hy);
      l._home = { x: hx, y: hy };
      l._pos = { x: hx, y: hy };
      l._m = null;
      screen.append(l);
      attach(l);
      return l;
    });

    const last = cur === BOARDS.length - 1;
    const nb = el('button', 'nbtn', { left: '490px', top: '440px', width: '144px', height: '32px' }, last ? 'Ver resultados' : 'Siguiente');
    nb.type = 'button';
    nb.onclick = finishBoard;
    screen.append(nb);

    state = { b, markers, labels, z: 10, ox, oy };
    // (4) cuenta atrás por etiqueta (se muestra en la cabecera)
    const hud = TIEMPO.crearHud();
    const hr = screen.querySelector('.head-right');
    if (hr) hr.prepend(hud);
    const st = state;
    TIEMPO.iniciar(hud, () => { avisoTiempo(screen); setTimeout(() => { if (state === st) finishBoard(); }, 1300); });

    function attach(l) {
      let d = null;
      l.addEventListener('pointerdown', e => {
        if (e.button > 0) return;
        if (dblSel && dblSel !== l && l._m) return;   // con otra seleccionada, el clic atraviesa al marcador
        l.setPointerCapture(e.pointerId);
        const k = stage.getBoundingClientRect().width / 640;
        d = { k, sx: e.clientX, sy: e.clientY, x: l._pos.x, y: l._pos.y, prev: { x: l._pos.x, y: l._pos.y, m: l._m } };
        l.classList.add('drag');
      });

      l.addEventListener('pointermove', e => {
        if (!d) return;
        const x = d.x + (e.clientX - d.sx) / d.k, y = d.y + (e.clientY - d.sy) / d.k;
        l._pos = { x, y };
        px(l, x, y);
      });

      const end = e => {
        if (!d) return;
        if (e.type !== 'pointercancel' && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 5) {   // (2) un clic: selecciona; luego se pulsa el marcador
          const pv = d.prev; d = null;
          l.classList.remove('drag');
          l._pos = { x: pv.x, y: pv.y }; px(l, pv.x, pv.y);
          seleccionarDbl(dblSel === l ? null : l);
          return;
        }
        const r = stage.getBoundingClientRect(), k = d.k;
        const mx = (e.clientX - r.left) / k, my = (e.clientY - r.top) / k;
        l.classList.remove('drag');
        l.style.zIndex = ++state.z > 50 ? (state.z = 11) : state.z;

        let best = null, bd2 = 28 * 28;
        for (const m of markers) {
          const dd = (m.x - mx) ** 2 + (m.y - my) ** 2;
          if (dd < bd2 && (!m.by || m.by === l)) {
            bd2 = dd;
            best = m;
          }
        }
        const prev = d.prev;
        d = null;
        if (e.type === 'pointercancel') best = null;
        if (dblSel === l) seleccionarDbl(null);
        const antes = ocupados();
        aplicar(best, prev);
        if (ocupados() > antes) TIEMPO.reiniciar();
      };
      // coloca la etiqueta en el marcador «best» (o la devuelve a su sitio anterior)
      const aplicar = (best, prev) => {

        if (l._m) {
          l._m.by = null;
          l._m = null;
        }

        if (best) {
          best.by = l;
          l._m = best;
          const x = Math.max(0, Math.min(640 - 144, best.x - 72)), y = best.y - 12;
          l._pos = { x, y };
          px(l, x, y);
          l.classList.add('placed');
          const ok = best.key === l.dataset.k;
          if (ok && !(prev.m === best)) {
            ding();
            flash();
          }
        } else if (prev.m) {
          prev.m.by = l;
          l._m = prev.m;
          l._pos = { x: prev.x, y: prev.y };
          px(l, prev.x, prev.y);
        } else {
          l._pos = { x: prev.x, y: prev.y };
          px(l, prev.x, prev.y);
          l.classList.remove('placed');
        }
        if (!l._m) l.classList.remove('placed');
      };

      l.addEventListener('pointerup', end);
      l.addEventListener('pointercancel', end);
      l._aplicar = aplicar;
    }
  }

  function currentHits() {
    return state.markers.filter(m => m.by && m.by.dataset.k === m.key).length;
  }

  function finishBoard() {
    TIEMPO.parar();
    seleccionarDbl(null);
    const total = state.markers.length;
    scores[cur] = currentHits() * 100 / total;
    if (cur < BOARDS.length - 1) {
      cur++;
      showBoard();
    } else {
      results();
    }
  }

  function results() {
    TIEMPO.parar();
    screen.innerHTML = '';
    screen.append(el('div', 'head', null, header('Resultados Finales', player || 'Evaluación')));
    const avg = Math.round(scores.reduce((a, b) => a + b, 0) / BOARDS.length);
    const tier = avg >= 90 ? 'Excelente · Experto en Hardware' : avg >= 70 ? 'Notable · Buen conocimiento' : avg >= 50 ? 'Aprobado · Requiere práctica' : 'Repaso recomendado';

    const rows = BOARDS.map((b, i) => `
      <tr>
        <td>
          <div class="res-board">
            <strong>${esc(b.name)}</strong>
            <small>${esc(b.sub)}</small>
          </div>
        </td>
        <td>
          <div class="bar-wrap"><div class="bar-fill" style="width: ${Math.round(scores[i])}%"></div></div>
        </td>
        <td class="res-score">${Math.round(scores[i])}%</td>
      </tr>
    `).join('');

    screen.append(el('div', 'res', null, `
      <div class="res-card">
        <h2>${player ? 'Resultados de ' + esc(player) : 'Resultados de la prueba'}</h2>
        <div class="res-badge">${tier}</div>
        <table>
          ${rows}
          <tr class="avg">
            <td><strong>Promedio Global</strong></td>
            <td><div class="bar-wrap"><div class="bar-fill avg-fill" style="width: ${avg}%"></div></div></td>
            <td class="res-score">${avg}%</td>
          </tr>
        </table>
      </div>
    `));

    const again = el('button', 'nbtn', { left: '260px', top: '426px', width: '120px', height: '36px' }, 'Reiniciar');
    again.type = 'button';
    again.onclick = intro;
    screen.append(again);
  }

  /* ---------- Ajuste responsive al escenario ---------- */
  function fit() {
    const k = Math.min(innerWidth / 640, innerHeight / 480);
    stage.style.transform = `translate(${(innerWidth - 640 * k) / 2}px, ${(innerHeight - 480 * k) / 2}px) scale(${k})`;
  }
  addEventListener('resize', fit);
  fit();

  window.__app = { BOARDS, get state() { return state; }, finishBoard, get scores() { return scores; }, intro };
  intro();
})();
