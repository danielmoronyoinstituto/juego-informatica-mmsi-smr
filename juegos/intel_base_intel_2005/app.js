/* Identifique los componentes de 4 tarjetas madre Intel
 * Conversión a tecnologías web (HTML + CSS + SVG + JavaScript) de la aplicación Flash
 * "P2b_intel.swf" (Repare su PC). La lógica reproduce el ActionScript original:
 *  - 4 pantallas de tarjeta madre (CC820, VC820, D845PESV, D845GLVA) con 19/20 bolas numeradas;
 *  - la leyenda de la izquierda dice qué componente es cada número;
 *  - al soltar, la bola se "imanta" a la casilla bajo el puntero (zona de 70 × 20 px);
 *  - al pulsar «Siguiente» se cuenta cuántas bolas solapan su casilla correcta;
 *  - nota por tarjeta = aciertos * 100 / nº de bolas; promedio de las cuatro.
 * Las coordenadas están en píxeles del escenario original (640 × 480).
 */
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
      va: {"t":{"Tiempo por etiqueta:":"Temps per etiqueta:","Tiempo por elemento:":"Temps per element:","Tiempo por componente:":"Temps per component:","Tiempo:":"Temps:","Sin tiempo":"Sense temps","⏱ Sin tiempo":"⏱ Sense temps","⏱ ¡Tiempo agotado!":"⏱ S'ha acabat el temps!","▶ Cómo se juega":"▶ Com es juga","Tiempo restante para colocar la siguiente etiqueta":"Temps restant per a col·locar la següent etiqueta","Tiempo restante para localizar el elemento":"Temps restant per a localitzar l'element","Tiempo restante para localizar el componente":"Temps restant per a localitzar el component","Nivel de tiempo":"Nivell de temps","Vídeo: cómo se juega":"Vídeo: com es juga","Cerrar":"Tanca","Pantalla completa":"Pantalla completa","Siguiente":"Següent","Reiniciar":"Reinicia","Participante":"Participant","Participante:":"Participant:","Cargando por Favor Espere...":"Carregant, espereu...","Sitio Web diseñado por Henry Gutierrez":"Lloc web dissenyat per Henry Gutierrez","Identifique los componentes":"Identifiqueu els components","de 4 tarjetas madre Intel:":"de 4 plaques base Intel:","Promedio":"Mitjana","Batería":"Bateria","Bocina":"Brunzidor","Conector de CD-ROM":"Connector de CD-ROM","Conector de disquetera":"Connector de disquetera","Conector de voltaje":"Connector de voltatge","Conectores IDE":"Connectors IDE","Puerto Paralelo":"Port paral·lel","Puerto Serie":"Port sèrie","Ranuras AGP":"Ranures AGP","Ranuras AMR":"Ranures AMR","Ranuras PCI":"Ranures PCI","Slot para Microprocesador":"Slot per al microprocessador","Sockets DIMM":"Sòcols DIMM","Sonido Creative Labs* Soundblaster*":"So Creative Labs* Soundblaster*","Teclado y Mouse":"Teclat i ratolí","USB panel Posterior":"USB del panell posterior","Sockets RDRAM RIMM":"Sòcols RDRAM RIMM","Conector ATX12V":"Connector ATX12V","Conector Panel Frontal":"Connector del panell frontal","Conector USB Frontal":"Connector USB frontal","Controlador I/O":"Controlador d'E/S","Chip LAN":"Xip LAN","Jumper de conf. BIOS Setup":"Jumper de conf. del BIOS Setup","Audio Codec":"Còdec d'àudio","Ranura CNR":"Ranura CNR"},"r":[["Número (\\d+)","Número $1"],["¡Felicidades (.*?) ?!","Enhorabona, $1!"],["Tarjeta Madre Intel® (.+)","Placa base Intel® $1"]]},
      en: {"t":{"Tiempo por etiqueta:":"Time per label:","Tiempo por elemento:":"Time per item:","Tiempo por componente:":"Time per component:","Tiempo:":"Time:","Sin tiempo":"No limit","⏱ Sin tiempo":"⏱ No limit","⏱ ¡Tiempo agotado!":"⏱ Time's up!","▶ Cómo se juega":"▶ How to play","Tiempo restante para colocar la siguiente etiqueta":"Time left to place the next label","Tiempo restante para localizar el elemento":"Time left to find the item","Tiempo restante para localizar el componente":"Time left to find the component","Nivel de tiempo":"Time level","Vídeo: cómo se juega":"Video: how to play","Cerrar":"Close","Pantalla completa":"Full screen","Siguiente":"Next","Reiniciar":"Restart","Participante":"Participant","Participante:":"Participant:","Cargando por Favor Espere...":"Loading, please wait...","Sitio Web diseñado por Henry Gutierrez":"Website designed by Henry Gutierrez","Identifique los componentes":"Identify the components","de 4 tarjetas madre Intel:":"of 4 Intel motherboards:","Promedio":"Average","Batería":"Battery","Bocina":"Speaker","Conector de CD-ROM":"CD-ROM connector","Conector de disquetera":"Floppy drive connector","Conector de voltaje":"Power connector","Conectores IDE":"IDE connectors","Puerto Paralelo":"Parallel port","Puerto Serie":"Serial port","Ranuras AGP":"AGP slots","Ranuras AMR":"AMR slots","Ranuras PCI":"PCI slots","Slot para Microprocesador":"Processor slot","Sockets DIMM":"DIMM sockets","Sonido Creative Labs* Soundblaster*":"Creative Labs* Soundblaster* sound","Teclado y Mouse":"Keyboard and mouse","USB panel Posterior":"Rear panel USB","Sockets RDRAM RIMM":"RDRAM RIMM sockets","Conector ATX12V":"ATX12V connector","Conector Panel Frontal":"Front panel connector","Conector USB Frontal":"Front USB connector","Controlador I/O":"I/O controller","Chip LAN":"LAN chip","Jumper de conf. BIOS Setup":"BIOS Setup config jumper","Audio Codec":"Audio codec","Ranura CNR":"CNR slot"},"r":[["Número (\\d+)","Number $1"],["¡Felicidades (.*?) ?!","Congratulations, $1!"],["Tarjeta Madre Intel® (.+)","Intel® $1 motherboard"]]},
      bg: {"t":{"Tiempo por etiqueta:":"Време за етикет:","Tiempo por elemento:":"Време за елемент:","Tiempo por componente:":"Време за компонент:","Tiempo:":"Време:","Sin tiempo":"Без ограничение","⏱ Sin tiempo":"⏱ Без ограничение","⏱ ¡Tiempo agotado!":"⏱ Времето изтече!","▶ Cómo se juega":"▶ Как се играе","Tiempo restante para colocar la siguiente etiqueta":"Оставащо време за поставяне на следващия етикет","Tiempo restante para localizar el elemento":"Оставащо време за намиране на елемента","Tiempo restante para localizar el componente":"Оставащо време за намиране на компонента","Nivel de tiempo":"Ниво на времето","Vídeo: cómo se juega":"Видео: как се играе","Cerrar":"Затвори","Pantalla completa":"Цял екран","Siguiente":"Напред","Reiniciar":"Започни отначало","Participante":"Участник","Participante:":"Участник:","Cargando por Favor Espere...":"Зарежда се, моля изчакайте...","Sitio Web diseñado por Henry Gutierrez":"Уебсайт, създаден от Henry Gutierrez","Identifique los componentes":"Разпознай компонентите","de 4 tarjetas madre Intel:":"на 4 дънни платки Intel:","Promedio":"Средно","Batería":"Батерия","Bocina":"Високоговорител","Conector de CD-ROM":"Конектор за CD-ROM","Conector de disquetera":"Конектор за флопи устройство","Conector de voltaje":"Захранващ конектор","Conectores IDE":"IDE конектори","Puerto Paralelo":"Паралелен порт","Puerto Serie":"Сериен порт","Ranuras AGP":"AGP слотове","Ranuras AMR":"AMR слотове","Ranuras PCI":"PCI слотове","Slot para Microprocesador":"Слот за процесор","Sockets DIMM":"DIMM цокли","Sonido Creative Labs* Soundblaster*":"Звук Creative Labs* Soundblaster*","Teclado y Mouse":"Клавиатура и мишка","USB panel Posterior":"USB на задния панел","Sockets RDRAM RIMM":"RDRAM RIMM цокли","Conector ATX12V":"Конектор ATX12V","Conector Panel Frontal":"Конектор на предния панел","Conector USB Frontal":"Преден USB конектор","Controlador I/O":"Контролер за вход/изход","Chip LAN":"LAN чип","Jumper de conf. BIOS Setup":"Джъмпер за настройка на BIOS","Audio Codec":"Аудио кодек","Ranura CNR":"CNR слот"},"r":[["Número (\\d+)","Номер $1"],["¡Felicidades (.*?) ?!","Поздравления, $1!"],["Tarjeta Madre Intel® (.+)","Дънна платка Intel® $1"]]},
      cs: {"t":{"Tiempo por etiqueta:":"Čas na štítek:","Tiempo por elemento:":"Čas na prvek:","Tiempo por componente:":"Čas na součástku:","Tiempo:":"Čas:","Sin tiempo":"Bez limitu","⏱ Sin tiempo":"⏱ Bez limitu","⏱ ¡Tiempo agotado!":"⏱ Čas vypršel!","▶ Cómo se juega":"▶ Jak hrát","Tiempo restante para colocar la siguiente etiqueta":"Zbývající čas na umístění dalšího štítku","Tiempo restante para localizar el elemento":"Zbývající čas na nalezení prvku","Tiempo restante para localizar el componente":"Zbývající čas na nalezení součástky","Nivel de tiempo":"Úroveň času","Vídeo: cómo se juega":"Video: jak hrát","Cerrar":"Zavřít","Pantalla completa":"Celá obrazovka","Siguiente":"Další","Reiniciar":"Začít znovu","Participante":"Účastník","Participante:":"Účastník:","Cargando por Favor Espere...":"Načítání, čekejte...","Sitio Web diseñado por Henry Gutierrez":"Web navrhl Henry Gutierrez","Identifique los componentes":"Rozpoznej součástky","de 4 tarjetas madre Intel:":"4 základních desek Intel:","Promedio":"Průměr","Batería":"Baterie","Bocina":"Reproduktor","Conector de CD-ROM":"Konektor CD-ROM","Conector de disquetera":"Konektor disketové mechaniky","Conector de voltaje":"Napájecí konektor","Conectores IDE":"Konektory IDE","Puerto Paralelo":"Paralelní port","Puerto Serie":"Sériový port","Ranuras AGP":"Sloty AGP","Ranuras AMR":"Sloty AMR","Ranuras PCI":"Sloty PCI","Slot para Microprocesador":"Slot procesoru","Sockets DIMM":"Patice DIMM","Sonido Creative Labs* Soundblaster*":"Zvuk Creative Labs* Soundblaster*","Teclado y Mouse":"Klávesnice a myš","USB panel Posterior":"USB na zadním panelu","Sockets RDRAM RIMM":"Patice RDRAM RIMM","Conector ATX12V":"Konektor ATX12V","Conector Panel Frontal":"Konektor předního panelu","Conector USB Frontal":"Přední konektor USB","Controlador I/O":"Řadič V/V","Chip LAN":"Čip LAN","Jumper de conf. BIOS Setup":"Propojka konfigurace BIOS","Audio Codec":"Zvukový kodek","Ranura CNR":"Slot CNR"},"r":[["Número (\\d+)","Číslo $1"],["¡Felicidades (.*?) ?!","Gratulujeme, $1!"],["Tarjeta Madre Intel® (.+)","Základní deska Intel® $1"]]},
      da: {"t":{"Tiempo por etiqueta:":"Tid pr. etiket:","Tiempo por elemento:":"Tid pr. element:","Tiempo por componente:":"Tid pr. komponent:","Tiempo:":"Tid:","Sin tiempo":"Ingen grænse","⏱ Sin tiempo":"⏱ Ingen grænse","⏱ ¡Tiempo agotado!":"⏱ Tiden er gået!","▶ Cómo se juega":"▶ Sådan spiller du","Tiempo restante para colocar la siguiente etiqueta":"Tid tilbage til at placere næste etiket","Tiempo restante para localizar el elemento":"Tid tilbage til at finde elementet","Tiempo restante para localizar el componente":"Tid tilbage til at finde komponenten","Nivel de tiempo":"Tidsniveau","Vídeo: cómo se juega":"Video: sådan spiller du","Cerrar":"Luk","Pantalla completa":"Fuld skærm","Siguiente":"Næste","Reiniciar":"Start forfra","Participante":"Deltager","Participante:":"Deltager:","Cargando por Favor Espere...":"Indlæser, vent venligst...","Sitio Web diseñado por Henry Gutierrez":"Hjemmeside designet af Henry Gutierrez","Identifique los componentes":"Identificér komponenterne","de 4 tarjetas madre Intel:":"på 4 Intel-bundkort:","Promedio":"Gennemsnit","Batería":"Batteri","Bocina":"Højttaler","Conector de CD-ROM":"CD-ROM-stik","Conector de disquetera":"Stik til diskettedrev","Conector de voltaje":"Strømstik","Conectores IDE":"IDE-stik","Puerto Paralelo":"Parallelport","Puerto Serie":"Seriel port","Ranuras AGP":"AGP-stik","Ranuras AMR":"AMR-stik","Ranuras PCI":"PCI-stik","Slot para Microprocesador":"Processorstik (slot)","Sockets DIMM":"DIMM-sokler","Sonido Creative Labs* Soundblaster*":"Creative Labs* Soundblaster*-lyd","Teclado y Mouse":"Tastatur og mus","USB panel Posterior":"USB på bagpanelet","Sockets RDRAM RIMM":"RDRAM RIMM-sokler","Conector ATX12V":"ATX12V-stik","Conector Panel Frontal":"Frontpanelstik","Conector USB Frontal":"USB-stik foran","Controlador I/O":"I/O-controller","Chip LAN":"LAN-chip","Jumper de conf. BIOS Setup":"BIOS-konfigurationsjumper","Audio Codec":"Lydcodec","Ranura CNR":"CNR-stik"},"r":[["Número (\\d+)","Nummer $1"],["¡Felicidades (.*?) ?!","Tillykke, $1!"],["Tarjeta Madre Intel® (.+)","Intel®-bundkort $1"]]},
      de: {"t":{"Tiempo por etiqueta:":"Zeit pro Etikett:","Tiempo por elemento:":"Zeit pro Element:","Tiempo por componente:":"Zeit pro Bauteil:","Tiempo:":"Zeit:","Sin tiempo":"Ohne Zeitlimit","⏱ Sin tiempo":"⏱ Ohne Zeitlimit","⏱ ¡Tiempo agotado!":"⏱ Zeit abgelaufen!","▶ Cómo se juega":"▶ So wird gespielt","Tiempo restante para colocar la siguiente etiqueta":"Verbleibende Zeit für das nächste Etikett","Tiempo restante para localizar el elemento":"Verbleibende Zeit, um das Element zu finden","Tiempo restante para localizar el componente":"Verbleibende Zeit, um das Bauteil zu finden","Nivel de tiempo":"Zeitstufe","Vídeo: cómo se juega":"Video: So wird gespielt","Cerrar":"Schließen","Pantalla completa":"Vollbild","Siguiente":"Weiter","Reiniciar":"Neu starten","Participante":"Teilnehmer","Participante:":"Teilnehmer:","Cargando por Favor Espere...":"Wird geladen, bitte warten...","Sitio Web diseñado por Henry Gutierrez":"Website gestaltet von Henry Gutierrez","Identifique los componentes":"Bestimme die Bauteile","de 4 tarjetas madre Intel:":"von 4 Intel-Mainboards:","Promedio":"Durchschnitt","Batería":"Batterie","Bocina":"Lautsprecher","Conector de CD-ROM":"CD-ROM-Anschluss","Conector de disquetera":"Diskettenlaufwerk-Anschluss","Conector de voltaje":"Stromanschluss","Conectores IDE":"IDE-Anschlüsse","Puerto Paralelo":"Parallele Schnittstelle","Puerto Serie":"Serielle Schnittstelle","Ranuras AGP":"AGP-Steckplätze","Ranuras AMR":"AMR-Steckplätze","Ranuras PCI":"PCI-Steckplätze","Slot para Microprocesador":"Prozessor-Slot","Sockets DIMM":"DIMM-Sockel","Sonido Creative Labs* Soundblaster*":"Creative Labs* Soundblaster*-Sound","Teclado y Mouse":"Tastatur und Maus","USB panel Posterior":"USB an der Rückseite","Sockets RDRAM RIMM":"RDRAM-RIMM-Sockel","Conector ATX12V":"ATX12V-Anschluss","Conector Panel Frontal":"Frontpanel-Anschluss","Conector USB Frontal":"Front-USB-Anschluss","Controlador I/O":"E/A-Controller","Chip LAN":"LAN-Chip","Jumper de conf. BIOS Setup":"BIOS-Setup-Jumper","Audio Codec":"Audio-Codec","Ranura CNR":"CNR-Steckplatz"},"r":[["Número (\\d+)","Nummer $1"],["¡Felicidades (.*?) ?!","Glückwunsch, $1!"],["Tarjeta Madre Intel® (.+)","Intel® $1 Mainboard"]]},
      el: {"t":{"Tiempo por etiqueta:":"Χρόνος ανά ετικέτα:","Tiempo por elemento:":"Χρόνος ανά στοιχείο:","Tiempo por componente:":"Χρόνος ανά εξάρτημα:","Tiempo:":"Χρόνος:","Sin tiempo":"Χωρίς όριο","⏱ Sin tiempo":"⏱ Χωρίς όριο","⏱ ¡Tiempo agotado!":"⏱ Ο χρόνος τελείωσε!","▶ Cómo se juega":"▶ Πώς παίζεται","Tiempo restante para colocar la siguiente etiqueta":"Χρόνος που απομένει για την επόμενη ετικέτα","Tiempo restante para localizar el elemento":"Χρόνος που απομένει για να βρεις το στοιχείο","Tiempo restante para localizar el componente":"Χρόνος που απομένει για να βρεις το εξάρτημα","Nivel de tiempo":"Επίπεδο χρόνου","Vídeo: cómo se juega":"Βίντεο: πώς παίζεται","Cerrar":"Κλείσιμο","Pantalla completa":"Πλήρης οθόνη","Siguiente":"Επόμενο","Reiniciar":"Από την αρχή","Participante":"Συμμετέχων","Participante:":"Συμμετέχων:","Cargando por Favor Espere...":"Φόρτωση, περιμένετε...","Sitio Web diseñado por Henry Gutierrez":"Ιστότοπος σχεδιασμένος από τον Henry Gutierrez","Identifique los componentes":"Αναγνώρισε τα εξαρτήματα","de 4 tarjetas madre Intel:":"4 μητρικών Intel:","Promedio":"Μέσος όρος","Batería":"Μπαταρία","Bocina":"Ηχείο","Conector de CD-ROM":"Υποδοχή CD-ROM","Conector de disquetera":"Υποδοχή μονάδας δισκέτας","Conector de voltaje":"Υποδοχή τροφοδοσίας","Conectores IDE":"Υποδοχές IDE","Puerto Paralelo":"Παράλληλη θύρα","Puerto Serie":"Σειριακή θύρα","Ranuras AGP":"Υποδοχές AGP","Ranuras AMR":"Υποδοχές AMR","Ranuras PCI":"Υποδοχές PCI","Slot para Microprocesador":"Υποδοχή επεξεργαστή (slot)","Sockets DIMM":"Βάσεις DIMM","Sonido Creative Labs* Soundblaster*":"Ήχος Creative Labs* Soundblaster*","Teclado y Mouse":"Πληκτρολόγιο και ποντίκι","USB panel Posterior":"USB πίσω πάνελ","Sockets RDRAM RIMM":"Βάσεις RDRAM RIMM","Conector ATX12V":"Υποδοχή ATX12V","Conector Panel Frontal":"Υποδοχή μπροστινού πάνελ","Conector USB Frontal":"Μπροστινή υποδοχή USB","Controlador I/O":"Ελεγκτής Ε/Ε","Chip LAN":"Τσιπ LAN","Jumper de conf. BIOS Setup":"Βραχυκυκλωτήρας ρύθμισης BIOS","Audio Codec":"Κωδικοποιητής ήχου","Ranura CNR":"Υποδοχή CNR"},"r":[["Número (\\d+)","Αριθμός $1"],["¡Felicidades (.*?) ?!","Συγχαρητήρια, $1!"],["Tarjeta Madre Intel® (.+)","Μητρική Intel® $1"]]},
      et: {"t":{"Tiempo por etiqueta:":"Aeg sildi kohta:","Tiempo por elemento:":"Aeg elemendi kohta:","Tiempo por componente:":"Aeg komponendi kohta:","Tiempo:":"Aeg:","Sin tiempo":"Piiranguta","⏱ Sin tiempo":"⏱ Piiranguta","⏱ ¡Tiempo agotado!":"⏱ Aeg sai otsa!","▶ Cómo se juega":"▶ Kuidas mängida","Tiempo restante para colocar la siguiente etiqueta":"Järgmise sildi paigutamiseks jäänud aeg","Tiempo restante para localizar el elemento":"Elemendi leidmiseks jäänud aeg","Tiempo restante para localizar el componente":"Komponendi leidmiseks jäänud aeg","Nivel de tiempo":"Ajatase","Vídeo: cómo se juega":"Video: kuidas mängida","Cerrar":"Sulge","Pantalla completa":"Täisekraan","Siguiente":"Edasi","Reiniciar":"Alusta uuesti","Participante":"Osaleja","Participante:":"Osaleja:","Cargando por Favor Espere...":"Laadimine, palun oota...","Sitio Web diseñado por Henry Gutierrez":"Veebisaidi kujundas Henry Gutierrez","Identifique los componentes":"Tuvasta komponendid","de 4 tarjetas madre Intel:":"4 Inteli emaplaadil:","Promedio":"Keskmine","Batería":"Patarei","Bocina":"Kõlar","Conector de CD-ROM":"CD-ROM-i pistik","Conector de disquetera":"Diskettseadme pistik","Conector de voltaje":"Toitepistik","Conectores IDE":"IDE-pistikud","Puerto Paralelo":"Paralleelport","Puerto Serie":"Jadaport","Ranuras AGP":"AGP-pesad","Ranuras AMR":"AMR-pesad","Ranuras PCI":"PCI-pesad","Slot para Microprocesador":"Protsessori pesa (slot)","Sockets DIMM":"DIMM-pesad","Sonido Creative Labs* Soundblaster*":"Creative Labs* Soundblaster* heli","Teclado y Mouse":"Klaviatuur ja hiir","USB panel Posterior":"Tagapaneeli USB","Sockets RDRAM RIMM":"RDRAM RIMM-pesad","Conector ATX12V":"ATX12V-pistik","Conector Panel Frontal":"Esipaneeli pistik","Conector USB Frontal":"Eesmine USB-pistik","Controlador I/O":"S/V-kontroller","Chip LAN":"LAN-kiip","Jumper de conf. BIOS Setup":"BIOS-i seadistushüppaja","Audio Codec":"Helikoodek","Ranura CNR":"CNR-pesa"},"r":[["Número (\\d+)","Number $1"],["¡Felicidades (.*?) ?!","Palju õnne, $1!"],["Tarjeta Madre Intel® (.+)","Inteli® emaplaat $1"]]},
      fi: {"t":{"Tiempo por etiqueta:":"Aika per tarra:","Tiempo por elemento:":"Aika per kohde:","Tiempo por componente:":"Aika per komponentti:","Tiempo:":"Aika:","Sin tiempo":"Ei rajaa","⏱ Sin tiempo":"⏱ Ei rajaa","⏱ ¡Tiempo agotado!":"⏱ Aika loppui!","▶ Cómo se juega":"▶ Näin pelaat","Tiempo restante para colocar la siguiente etiqueta":"Aikaa jäljellä seuraavan tarran sijoittamiseen","Tiempo restante para localizar el elemento":"Aikaa jäljellä kohteen löytämiseen","Tiempo restante para localizar el componente":"Aikaa jäljellä komponentin löytämiseen","Nivel de tiempo":"Aikataso","Vídeo: cómo se juega":"Video: näin pelaat","Cerrar":"Sulje","Pantalla completa":"Koko näyttö","Siguiente":"Seuraava","Reiniciar":"Aloita alusta","Participante":"Osallistuja","Participante:":"Osallistuja:","Cargando por Favor Espere...":"Ladataan, odota...","Sitio Web diseñado por Henry Gutierrez":"Verkkosivun suunnittelija Henry Gutierrez","Identifique los componentes":"Tunnista komponentit","de 4 tarjetas madre Intel:":"4 Intel-emolevyltä:","Promedio":"Keskiarvo","Batería":"Paristo","Bocina":"Kaiutin","Conector de CD-ROM":"CD-ROM-liitin","Conector de disquetera":"Levykeaseman liitin","Conector de voltaje":"Virtaliitin","Conectores IDE":"IDE-liittimet","Puerto Paralelo":"Rinnakkaisportti","Puerto Serie":"Sarjaportti","Ranuras AGP":"AGP-paikat","Ranuras AMR":"AMR-paikat","Ranuras PCI":"PCI-paikat","Slot para Microprocesador":"Suoritinpaikka","Sockets DIMM":"DIMM-kannat","Sonido Creative Labs* Soundblaster*":"Creative Labs* Soundblaster* -ääni","Teclado y Mouse":"Näppäimistö ja hiiri","USB panel Posterior":"Takapaneelin USB","Sockets RDRAM RIMM":"RDRAM RIMM -kannat","Conector ATX12V":"ATX12V-liitin","Conector Panel Frontal":"Etupaneelin liitin","Conector USB Frontal":"Etupaneelin USB-liitin","Controlador I/O":"I/O-ohjain","Chip LAN":"LAN-piiri","Jumper de conf. BIOS Setup":"BIOS-asetusjumpperi","Audio Codec":"Äänikoodekki","Ranura CNR":"CNR-paikka"},"r":[["Número (\\d+)","Numero $1"],["¡Felicidades (.*?) ?!","Onnittelut, $1!"],["Tarjeta Madre Intel® (.+)","Intel®-emolevy $1"]]},
      fr: {"t":{"Tiempo por etiqueta:":"Temps par étiquette :","Tiempo por elemento:":"Temps par élément :","Tiempo por componente:":"Temps par composant :","Tiempo:":"Temps :","Sin tiempo":"Sans limite","⏱ Sin tiempo":"⏱ Sans limite","⏱ ¡Tiempo agotado!":"⏱ Temps écoulé !","▶ Cómo se juega":"▶ Comment jouer","Tiempo restante para colocar la siguiente etiqueta":"Temps restant pour placer l'étiquette suivante","Tiempo restante para localizar el elemento":"Temps restant pour trouver l'élément","Tiempo restante para localizar el componente":"Temps restant pour trouver le composant","Nivel de tiempo":"Niveau de temps","Vídeo: cómo se juega":"Vidéo : comment jouer","Cerrar":"Fermer","Pantalla completa":"Plein écran","Siguiente":"Suivant","Reiniciar":"Recommencer","Participante:":"Participant :","Cargando por Favor Espere...":"Chargement, veuillez patienter...","Sitio Web diseñado por Henry Gutierrez":"Site web conçu par Henry Gutierrez","Identifique los componentes":"Identifiez les composants","de 4 tarjetas madre Intel:":"de 4 cartes mères Intel :","Promedio":"Moyenne","Batería":"Pile","Bocina":"Haut-parleur","Conector de CD-ROM":"Connecteur CD-ROM","Conector de disquetera":"Connecteur de lecteur de disquettes","Conector de voltaje":"Connecteur d'alimentation","Conectores IDE":"Connecteurs IDE","Puerto Paralelo":"Port parallèle","Puerto Serie":"Port série","Ranuras AGP":"Emplacements AGP","Ranuras AMR":"Emplacements AMR","Ranuras PCI":"Emplacements PCI","Slot para Microprocesador":"Slot du processeur","Sockets DIMM":"Supports DIMM","Sonido Creative Labs* Soundblaster*":"Son Creative Labs* Soundblaster*","Teclado y Mouse":"Clavier et souris","USB panel Posterior":"USB du panneau arrière","Sockets RDRAM RIMM":"Supports RDRAM RIMM","Conector ATX12V":"Connecteur ATX12V","Conector Panel Frontal":"Connecteur du panneau avant","Conector USB Frontal":"Connecteur USB avant","Controlador I/O":"Contrôleur d'E/S","Chip LAN":"Puce LAN","Jumper de conf. BIOS Setup":"Cavalier de configuration du BIOS","Audio Codec":"Codec audio","Ranura CNR":"Emplacement CNR"},"r":[["Número (\\d+)","Numéro $1"],["¡Felicidades (.*?) ?!","Félicitations, $1 !"],["Tarjeta Madre Intel® (.+)","Carte mère Intel® $1"]]},
      ga: {"t":{"Tiempo por etiqueta:":"Am in aghaidh an lipéid:","Tiempo por elemento:":"Am in aghaidh na míre:","Tiempo por componente:":"Am in aghaidh na comhpháirte:","Tiempo:":"Am:","Sin tiempo":"Gan teorainn","⏱ Sin tiempo":"⏱ Gan teorainn","⏱ ¡Tiempo agotado!":"⏱ Tá an t-am istigh!","▶ Cómo se juega":"▶ Conas imirt","Tiempo restante para colocar la siguiente etiqueta":"An t-am atá fágtha chun an chéad lipéad eile a chur","Tiempo restante para localizar el elemento":"An t-am atá fágtha chun an mhír a aimsiú","Tiempo restante para localizar el componente":"An t-am atá fágtha chun an chomhpháirt a aimsiú","Nivel de tiempo":"Leibhéal ama","Vídeo: cómo se juega":"Físeán: conas imirt","Cerrar":"Dún","Pantalla completa":"Lánscáileán","Siguiente":"Ar aghaidh","Reiniciar":"Tosaigh arís","Participante":"Rannpháirtí","Participante:":"Rannpháirtí:","Cargando por Favor Espere...":"Á lódáil, fan go fóill...","Sitio Web diseñado por Henry Gutierrez":"Suíomh gréasáin deartha ag Henry Gutierrez","Identifique los componentes":"Aithin na comhpháirteanna","de 4 tarjetas madre Intel:":"ar 4 mháthairchlár Intel:","Promedio":"Meán","Batería":"Ceallra","Bocina":"Callaire","Conector de CD-ROM":"Nascóir CD-ROM","Conector de disquetera":"Nascóir tiomántán diosca flapach","Conector de voltaje":"Nascóir cumhachta","Conectores IDE":"Nascóirí IDE","Puerto Paralelo":"Port comhthreomhar","Puerto Serie":"Port sraitheach","Ranuras AGP":"Sliotáin AGP","Ranuras AMR":"Sliotáin AMR","Ranuras PCI":"Sliotáin PCI","Slot para Microprocesador":"Sliotán an phróiseálaí","Sockets DIMM":"Soicéid DIMM","Sonido Creative Labs* Soundblaster*":"Fuaim Creative Labs* Soundblaster*","Teclado y Mouse":"Méarchlár agus luch","USB panel Posterior":"USB an phainéil chúil","Sockets RDRAM RIMM":"Soicéid RDRAM RIMM","Conector ATX12V":"Nascóir ATX12V","Conector Panel Frontal":"Nascóir an phainéil tosaigh","Conector USB Frontal":"Nascóir USB tosaigh","Controlador I/O":"Rialaitheoir I/A","Chip LAN":"Slis LAN","Jumper de conf. BIOS Setup":"Geansaí cumraíochta BIOS","Audio Codec":"Codec fuaime","Ranura CNR":"Sliotán CNR"},"r":[["Número (\\d+)","Uimhir $1"],["¡Felicidades (.*?) ?!","Comhghairdeas, $1!"],["Tarjeta Madre Intel® (.+)","Máthairchlár Intel® $1"]]},
      hr: {"t":{"Tiempo por etiqueta:":"Vrijeme po oznaci:","Tiempo por elemento:":"Vrijeme po elementu:","Tiempo por componente:":"Vrijeme po komponenti:","Tiempo:":"Vrijeme:","Sin tiempo":"Bez ograničenja","⏱ Sin tiempo":"⏱ Bez ograničenja","⏱ ¡Tiempo agotado!":"⏱ Vrijeme je isteklo!","▶ Cómo se juega":"▶ Kako se igra","Tiempo restante para colocar la siguiente etiqueta":"Preostalo vrijeme za postavljanje sljedeće oznake","Tiempo restante para localizar el elemento":"Preostalo vrijeme za pronalazak elementa","Tiempo restante para localizar el componente":"Preostalo vrijeme za pronalazak komponente","Nivel de tiempo":"Razina vremena","Vídeo: cómo se juega":"Video: kako se igra","Cerrar":"Zatvori","Pantalla completa":"Cijeli zaslon","Siguiente":"Dalje","Reiniciar":"Počni ispočetka","Participante":"Sudionik","Participante:":"Sudionik:","Cargando por Favor Espere...":"Učitavanje, pričekajte...","Sitio Web diseñado por Henry Gutierrez":"Web-stranicu dizajnirao Henry Gutierrez","Identifique los componentes":"Prepoznaj komponente","de 4 tarjetas madre Intel:":"4 Intel matične ploče:","Promedio":"Prosjek","Batería":"Baterija","Bocina":"Zvučnik","Conector de CD-ROM":"CD-ROM priključak","Conector de disquetera":"Priključak disketnog pogona","Conector de voltaje":"Priključak napajanja","Conectores IDE":"IDE priključci","Puerto Paralelo":"Paralelni port","Puerto Serie":"Serijski port","Ranuras AGP":"AGP utori","Ranuras AMR":"AMR utori","Ranuras PCI":"PCI utori","Slot para Microprocesador":"Utor procesora","Sockets DIMM":"DIMM podnožja","Sonido Creative Labs* Soundblaster*":"Zvuk Creative Labs* Soundblaster*","Teclado y Mouse":"Tipkovnica i miš","USB panel Posterior":"USB na stražnjoj ploči","Sockets RDRAM RIMM":"RDRAM RIMM podnožja","Conector ATX12V":"ATX12V priključak","Conector Panel Frontal":"Priključak prednje ploče","Conector USB Frontal":"Prednji USB priključak","Controlador I/O":"U/I kontroler","Chip LAN":"LAN čip","Jumper de conf. BIOS Setup":"Kratkospojnik za konfiguraciju BIOS-a","Audio Codec":"Audio kodek","Ranura CNR":"CNR utor"},"r":[["Número (\\d+)","Broj $1"],["¡Felicidades (.*?) ?!","Čestitamo, $1!"],["Tarjeta Madre Intel® (.+)","Intel® matična ploča $1"]]},
      hu: {"t":{"Tiempo por etiqueta:":"Idő címkénként:","Tiempo por elemento:":"Idő elemenként:","Tiempo por componente:":"Idő alkatrészenként:","Tiempo:":"Idő:","Sin tiempo":"Nincs korlát","⏱ Sin tiempo":"⏱ Nincs korlát","⏱ ¡Tiempo agotado!":"⏱ Lejárt az idő!","▶ Cómo se juega":"▶ Így kell játszani","Tiempo restante para colocar la siguiente etiqueta":"Hátralévő idő a következő címke elhelyezésére","Tiempo restante para localizar el elemento":"Hátralévő idő az elem megtalálására","Tiempo restante para localizar el componente":"Hátralévő idő az alkatrész megtalálására","Nivel de tiempo":"Időszint","Vídeo: cómo se juega":"Videó: így kell játszani","Cerrar":"Bezárás","Pantalla completa":"Teljes képernyő","Siguiente":"Tovább","Reiniciar":"Újrakezdés","Participante":"Résztvevő","Participante:":"Résztvevő:","Cargando por Favor Espere...":"Betöltés, kérlek várj...","Sitio Web diseñado por Henry Gutierrez":"A weboldalt Henry Gutierrez tervezte","Identifique los componentes":"Ismerd fel az alkatrészeket","de 4 tarjetas madre Intel:":"4 Intel alaplapon:","Promedio":"Átlag","Batería":"Elem","Bocina":"Hangszóró","Conector de CD-ROM":"CD-ROM-csatlakozó","Conector de disquetera":"Hajlékonylemez-meghajtó csatlakozója","Conector de voltaje":"Tápcsatlakozó","Conectores IDE":"IDE-csatlakozók","Puerto Paralelo":"Párhuzamos port","Puerto Serie":"Soros port","Ranuras AGP":"AGP-foglalatok","Ranuras AMR":"AMR-foglalatok","Ranuras PCI":"PCI-foglalatok","Slot para Microprocesador":"Processzorfoglalat (slot)","Sockets DIMM":"DIMM-foglalatok","Sonido Creative Labs* Soundblaster*":"Creative Labs* Soundblaster* hang","Teclado y Mouse":"Billentyűzet és egér","USB panel Posterior":"Hátlapi USB","Sockets RDRAM RIMM":"RDRAM RIMM-foglalatok","Conector ATX12V":"ATX12V-csatlakozó","Conector Panel Frontal":"Előlapi csatlakozó","Conector USB Frontal":"Előlapi USB-csatlakozó","Controlador I/O":"I/O-vezérlő","Chip LAN":"LAN-chip","Jumper de conf. BIOS Setup":"BIOS-beállító jumper","Audio Codec":"Hangkodek","Ranura CNR":"CNR-foglalat"},"r":[["Número (\\d+)","$1. szám"],["¡Felicidades (.*?) ?!","Gratulálunk, $1!"],["Tarjeta Madre Intel® (.+)","Intel® alaplap $1"]]},
      it: {"t":{"Tiempo por etiqueta:":"Tempo per etichetta:","Tiempo por elemento:":"Tempo per elemento:","Tiempo por componente:":"Tempo per componente:","Tiempo:":"Tempo:","Sin tiempo":"Senza limite","⏱ Sin tiempo":"⏱ Senza limite","⏱ ¡Tiempo agotado!":"⏱ Tempo scaduto!","▶ Cómo se juega":"▶ Come si gioca","Tiempo restante para colocar la siguiente etiqueta":"Tempo rimasto per collocare la prossima etichetta","Tiempo restante para localizar el elemento":"Tempo rimasto per trovare l'elemento","Tiempo restante para localizar el componente":"Tempo rimasto per trovare il componente","Nivel de tiempo":"Livello di tempo","Vídeo: cómo se juega":"Video: come si gioca","Cerrar":"Chiudi","Pantalla completa":"Schermo intero","Siguiente":"Avanti","Reiniciar":"Ricomincia","Participante":"Partecipante","Participante:":"Partecipante:","Cargando por Favor Espere...":"Caricamento, attendere...","Sitio Web diseñado por Henry Gutierrez":"Sito web progettato da Henry Gutierrez","Identifique los componentes":"Identifica i componenti","de 4 tarjetas madre Intel:":"di 4 schede madri Intel:","Promedio":"Media","Batería":"Batteria","Bocina":"Altoparlante","Conector de CD-ROM":"Connettore CD-ROM","Conector de disquetera":"Connettore unità floppy","Conector de voltaje":"Connettore di alimentazione","Conectores IDE":"Connettori IDE","Puerto Paralelo":"Porta parallela","Puerto Serie":"Porta seriale","Ranuras AGP":"Slot AGP","Ranuras AMR":"Slot AMR","Ranuras PCI":"Slot PCI","Slot para Microprocesador":"Slot del processore","Sockets DIMM":"Zoccoli DIMM","Sonido Creative Labs* Soundblaster*":"Audio Creative Labs* Soundblaster*","Teclado y Mouse":"Tastiera e mouse","USB panel Posterior":"USB del pannello posteriore","Sockets RDRAM RIMM":"Zoccoli RDRAM RIMM","Conector ATX12V":"Connettore ATX12V","Conector Panel Frontal":"Connettore del pannello frontale","Conector USB Frontal":"Connettore USB frontale","Controlador I/O":"Controller I/O","Chip LAN":"Chip LAN","Jumper de conf. BIOS Setup":"Jumper di configurazione BIOS","Audio Codec":"Codec audio","Ranura CNR":"Slot CNR"},"r":[["Número (\\d+)","Numero $1"],["¡Felicidades (.*?) ?!","Complimenti, $1!"],["Tarjeta Madre Intel® (.+)","Scheda madre Intel® $1"]]},
      lt: {"t":{"Tiempo por etiqueta:":"Laikas vienai etiketei:","Tiempo por elemento:":"Laikas vienam elementui:","Tiempo por componente:":"Laikas vienam komponentui:","Tiempo:":"Laikas:","Sin tiempo":"Be apribojimo","⏱ Sin tiempo":"⏱ Be apribojimo","⏱ ¡Tiempo agotado!":"⏱ Laikas baigėsi!","▶ Cómo se juega":"▶ Kaip žaisti","Tiempo restante para colocar la siguiente etiqueta":"Likęs laikas kitai etiketei padėti","Tiempo restante para localizar el elemento":"Likęs laikas elementui rasti","Tiempo restante para localizar el componente":"Likęs laikas komponentui rasti","Nivel de tiempo":"Laiko lygis","Vídeo: cómo se juega":"Vaizdo įrašas: kaip žaisti","Cerrar":"Uždaryti","Pantalla completa":"Visas ekranas","Siguiente":"Toliau","Reiniciar":"Pradėti iš naujo","Participante":"Dalyvis","Participante:":"Dalyvis:","Cargando por Favor Espere...":"Įkeliama, palaukite...","Sitio Web diseñado por Henry Gutierrez":"Svetainę sukūrė Henry Gutierrez","Identifique los componentes":"Atpažink komponentus","de 4 tarjetas madre Intel:":"4 Intel pagrindinėse plokštėse:","Promedio":"Vidurkis","Batería":"Baterija","Bocina":"Garsiakalbis","Conector de CD-ROM":"CD-ROM jungtis","Conector de disquetera":"Diskelių įrenginio jungtis","Conector de voltaje":"Maitinimo jungtis","Conectores IDE":"IDE jungtys","Puerto Paralelo":"Lygiagretusis prievadas","Puerto Serie":"Nuoseklusis prievadas","Ranuras AGP":"AGP lizdai","Ranuras AMR":"AMR lizdai","Ranuras PCI":"PCI lizdai","Slot para Microprocesador":"Procesoriaus lizdas (slot)","Sockets DIMM":"DIMM lizdai","Sonido Creative Labs* Soundblaster*":"Creative Labs* Soundblaster* garsas","Teclado y Mouse":"Klaviatūra ir pelė","USB panel Posterior":"Galinio skydelio USB","Sockets RDRAM RIMM":"RDRAM RIMM lizdai","Conector ATX12V":"ATX12V jungtis","Conector Panel Frontal":"Priekinio skydelio jungtis","Conector USB Frontal":"Priekinė USB jungtis","Controlador I/O":"I/O valdiklis","Chip LAN":"LAN lustas","Jumper de conf. BIOS Setup":"BIOS konfigūravimo trumpiklis","Audio Codec":"Garso kodekas","Ranura CNR":"CNR lizdas"},"r":[["Número (\\d+)","Numeris $1"],["¡Felicidades (.*?) ?!","Sveikiname, $1!"],["Tarjeta Madre Intel® (.+)","Intel® pagrindinė plokštė $1"]]},
      lv: {"t":{"Tiempo por etiqueta:":"Laiks uz etiķeti:","Tiempo por elemento:":"Laiks uz elementu:","Tiempo por componente:":"Laiks uz komponentu:","Tiempo:":"Laiks:","Sin tiempo":"Bez ierobežojuma","⏱ Sin tiempo":"⏱ Bez ierobežojuma","⏱ ¡Tiempo agotado!":"⏱ Laiks beidzies!","▶ Cómo se juega":"▶ Kā spēlēt","Tiempo restante para colocar la siguiente etiqueta":"Atlikušais laiks nākamās etiķetes novietošanai","Tiempo restante para localizar el elemento":"Atlikušais laiks elementa atrašanai","Tiempo restante para localizar el componente":"Atlikušais laiks komponenta atrašanai","Nivel de tiempo":"Laika līmenis","Vídeo: cómo se juega":"Video: kā spēlēt","Cerrar":"Aizvērt","Pantalla completa":"Pilnekrāns","Siguiente":"Tālāk","Reiniciar":"Sākt no jauna","Participante":"Dalībnieks","Participante:":"Dalībnieks:","Cargando por Favor Espere...":"Ielādē, lūdzu, uzgaidiet...","Sitio Web diseñado por Henry Gutierrez":"Vietni izstrādāja Henry Gutierrez","Identifique los componentes":"Atpazīsti komponentus","de 4 tarjetas madre Intel:":"4 Intel mātesplatēs:","Promedio":"Vidēji","Batería":"Baterija","Bocina":"Skaļrunis","Conector de CD-ROM":"CD-ROM savienotājs","Conector de disquetera":"Disketes diskdziņa savienotājs","Conector de voltaje":"Barošanas savienotājs","Conectores IDE":"IDE savienotāji","Puerto Paralelo":"Paralēlais ports","Puerto Serie":"Seriālais ports","Ranuras AGP":"AGP sloti","Ranuras AMR":"AMR sloti","Ranuras PCI":"PCI sloti","Slot para Microprocesador":"Procesora slots","Sockets DIMM":"DIMM ligzdas","Sonido Creative Labs* Soundblaster*":"Creative Labs* Soundblaster* skaņa","Teclado y Mouse":"Tastatūra un pele","USB panel Posterior":"Aizmugurējā paneļa USB","Sockets RDRAM RIMM":"RDRAM RIMM ligzdas","Conector ATX12V":"ATX12V savienotājs","Conector Panel Frontal":"Priekšējā paneļa savienotājs","Conector USB Frontal":"Priekšējais USB savienotājs","Controlador I/O":"I/O kontrolieris","Chip LAN":"LAN mikroshēma","Jumper de conf. BIOS Setup":"BIOS konfigurācijas džemperis","Audio Codec":"Audio kodeks","Ranura CNR":"CNR slots"},"r":[["Número (\\d+)","Numurs $1"],["¡Felicidades (.*?) ?!","Apsveicam, $1!"],["Tarjeta Madre Intel® (.+)","Intel® mātesplate $1"]]},
      mt: {"t":{"Tiempo por etiqueta:":"Ħin għal kull tikketta:","Tiempo por elemento:":"Ħin għal kull element:","Tiempo por componente:":"Ħin għal kull komponent:","Tiempo:":"Ħin:","Sin tiempo":"Bla limitu","⏱ Sin tiempo":"⏱ Bla limitu","⏱ ¡Tiempo agotado!":"⏱ Il-ħin spiċċa!","▶ Cómo se juega":"▶ Kif tilgħab","Tiempo restante para colocar la siguiente etiqueta":"Ħin li fadal biex tpoġġi t-tikketta li jmiss","Tiempo restante para localizar el elemento":"Ħin li fadal biex issib l-element","Tiempo restante para localizar el componente":"Ħin li fadal biex issib il-komponent","Nivel de tiempo":"Livell tal-ħin","Vídeo: cómo se juega":"Vidjo: kif tilgħab","Cerrar":"Agħlaq","Pantalla completa":"Skrin sħiħ","Siguiente":"Li jmiss","Reiniciar":"Erġa' ibda","Participante":"Parteċipant","Participante:":"Parteċipant:","Cargando por Favor Espere...":"Qed jillowdja, stenna...","Sitio Web diseñado por Henry Gutierrez":"Sit web iddisinjat minn Henry Gutierrez","Identifique los componentes":"Identifika l-komponenti","de 4 tarjetas madre Intel:":"ta' 4 motherboards Intel:","Promedio":"Medja","Batería":"Batterija","Bocina":"Spiker","Conector de CD-ROM":"Konnettur tas-CD-ROM","Conector de disquetera":"Konnettur tad-drive tad-diskett","Conector de voltaje":"Konnettur tal-enerġija","Conectores IDE":"Konnetturi IDE","Puerto Paralelo":"Port parallel","Puerto Serie":"Port serjali","Ranuras AGP":"Slots AGP","Ranuras AMR":"Slots AMR","Ranuras PCI":"Slots PCI","Slot para Microprocesador":"Slot tal-proċessur","Sockets DIMM":"Sokits DIMM","Sonido Creative Labs* Soundblaster*":"Ħoss Creative Labs* Soundblaster*","Teclado y Mouse":"Tastiera u maws","USB panel Posterior":"USB tal-pannell ta' wara","Sockets RDRAM RIMM":"Sokits RDRAM RIMM","Conector ATX12V":"Konnettur ATX12V","Conector Panel Frontal":"Konnettur tal-pannell ta' quddiem","Conector USB Frontal":"Konnettur USB ta' quddiem","Controlador I/O":"Kontrollur I/O","Chip LAN":"Ċippa LAN","Jumper de conf. BIOS Setup":"Jumper tal-konfigurazzjoni tal-BIOS","Audio Codec":"Codec tal-awdjo","Ranura CNR":"Slot CNR"},"r":[["Número (\\d+)","Numru $1"],["¡Felicidades (.*?) ?!","Prosit, $1!"],["Tarjeta Madre Intel® (.+)","Motherboard Intel® $1"]]},
      nl: {"t":{"Tiempo por etiqueta:":"Tijd per label:","Tiempo por elemento:":"Tijd per element:","Tiempo por componente:":"Tijd per component:","Tiempo:":"Tijd:","Sin tiempo":"Geen limiet","⏱ Sin tiempo":"⏱ Geen limiet","⏱ ¡Tiempo agotado!":"⏱ De tijd is om!","▶ Cómo se juega":"▶ Zo speel je","Tiempo restante para colocar la siguiente etiqueta":"Resterende tijd om het volgende label te plaatsen","Tiempo restante para localizar el elemento":"Resterende tijd om het element te vinden","Tiempo restante para localizar el componente":"Resterende tijd om het component te vinden","Nivel de tiempo":"Tijdsniveau","Vídeo: cómo se juega":"Video: zo speel je","Cerrar":"Sluiten","Pantalla completa":"Volledig scherm","Siguiente":"Volgende","Reiniciar":"Opnieuw beginnen","Participante":"Deelnemer","Participante:":"Deelnemer:","Cargando por Favor Espere...":"Laden, even geduld...","Sitio Web diseñado por Henry Gutierrez":"Website ontworpen door Henry Gutierrez","Identifique los componentes":"Herken de componenten","de 4 tarjetas madre Intel:":"van 4 Intel-moederborden:","Promedio":"Gemiddelde","Batería":"Batterij","Bocina":"Luidspreker","Conector de CD-ROM":"CD-ROM-aansluiting","Conector de disquetera":"Diskettestation-aansluiting","Conector de voltaje":"Voedingsaansluiting","Conectores IDE":"IDE-aansluitingen","Puerto Paralelo":"Parallelle poort","Puerto Serie":"Seriële poort","Ranuras AGP":"AGP-sleuven","Ranuras AMR":"AMR-sleuven","Ranuras PCI":"PCI-sleuven","Slot para Microprocesador":"Processorsleuf","Sockets DIMM":"DIMM-voetjes","Sonido Creative Labs* Soundblaster*":"Creative Labs* Soundblaster*-geluid","Teclado y Mouse":"Toetsenbord en muis","USB panel Posterior":"USB achterpaneel","Sockets RDRAM RIMM":"RDRAM RIMM-voetjes","Conector ATX12V":"ATX12V-aansluiting","Conector Panel Frontal":"Aansluiting voorpaneel","Conector USB Frontal":"USB-aansluiting voorkant","Controlador I/O":"I/O-controller","Chip LAN":"LAN-chip","Jumper de conf. BIOS Setup":"BIOS-configuratiejumper","Audio Codec":"Audiocodec","Ranura CNR":"CNR-sleuf"},"r":[["Número (\\d+)","Nummer $1"],["¡Felicidades (.*?) ?!","Gefeliciteerd, $1!"],["Tarjeta Madre Intel® (.+)","Intel®-moederbord $1"]]},
      pl: {"t":{"Tiempo por etiqueta:":"Czas na etykietę:","Tiempo por elemento:":"Czas na element:","Tiempo por componente:":"Czas na podzespół:","Tiempo:":"Czas:","Sin tiempo":"Bez limitu","⏱ Sin tiempo":"⏱ Bez limitu","⏱ ¡Tiempo agotado!":"⏱ Koniec czasu!","▶ Cómo se juega":"▶ Jak grać","Tiempo restante para colocar la siguiente etiqueta":"Czas pozostały na umieszczenie następnej etykiety","Tiempo restante para localizar el elemento":"Czas pozostały na znalezienie elementu","Tiempo restante para localizar el componente":"Czas pozostały na znalezienie podzespołu","Nivel de tiempo":"Poziom czasu","Vídeo: cómo se juega":"Wideo: jak grać","Cerrar":"Zamknij","Pantalla completa":"Pełny ekran","Siguiente":"Dalej","Reiniciar":"Zacznij od nowa","Participante":"Uczestnik","Participante:":"Uczestnik:","Cargando por Favor Espere...":"Ładowanie, proszę czekać...","Sitio Web diseñado por Henry Gutierrez":"Strona zaprojektowana przez Henry'ego Gutierreza","Identifique los componentes":"Rozpoznaj podzespoły","de 4 tarjetas madre Intel:":"4 płyt głównych Intel:","Promedio":"Średnia","Batería":"Bateria","Bocina":"Głośnik","Conector de CD-ROM":"Złącze CD-ROM","Conector de disquetera":"Złącze stacji dyskietek","Conector de voltaje":"Złącze zasilania","Conectores IDE":"Złącza IDE","Puerto Paralelo":"Port równoległy","Puerto Serie":"Port szeregowy","Ranuras AGP":"Gniazda AGP","Ranuras AMR":"Gniazda AMR","Ranuras PCI":"Gniazda PCI","Slot para Microprocesador":"Gniazdo procesora (slot)","Sockets DIMM":"Gniazda DIMM","Sonido Creative Labs* Soundblaster*":"Dźwięk Creative Labs* Soundblaster*","Teclado y Mouse":"Klawiatura i mysz","USB panel Posterior":"USB na tylnym panelu","Sockets RDRAM RIMM":"Gniazda RDRAM RIMM","Conector ATX12V":"Złącze ATX12V","Conector Panel Frontal":"Złącze panelu przedniego","Conector USB Frontal":"Przednie złącze USB","Controlador I/O":"Kontroler we/wy","Chip LAN":"Układ LAN","Jumper de conf. BIOS Setup":"Zworka konfiguracji BIOS","Audio Codec":"Kodek audio","Ranura CNR":"Gniazdo CNR"},"r":[["Número (\\d+)","Numer $1"],["¡Felicidades (.*?) ?!","Gratulacje, $1!"],["Tarjeta Madre Intel® (.+)","Płyta główna Intel® $1"]]},
      pt: {"t":{"Tiempo por etiqueta:":"Tempo por etiqueta:","Tiempo por elemento:":"Tempo por elemento:","Tiempo por componente:":"Tempo por componente:","Tiempo:":"Tempo:","Sin tiempo":"Sem limite","⏱ Sin tiempo":"⏱ Sem limite","⏱ ¡Tiempo agotado!":"⏱ O tempo acabou!","▶ Cómo se juega":"▶ Como se joga","Tiempo restante para colocar la siguiente etiqueta":"Tempo restante para colocar a etiqueta seguinte","Tiempo restante para localizar el elemento":"Tempo restante para encontrar o elemento","Tiempo restante para localizar el componente":"Tempo restante para encontrar o componente","Nivel de tiempo":"Nível de tempo","Vídeo: cómo se juega":"Vídeo: como se joga","Cerrar":"Fechar","Pantalla completa":"Ecrã inteiro","Siguiente":"Seguinte","Reiniciar":"Recomeçar","Participante":"Participante","Participante:":"Participante:","Cargando por Favor Espere...":"A carregar, aguarde...","Sitio Web diseñado por Henry Gutierrez":"Sítio web criado por Henry Gutierrez","Identifique los componentes":"Identifique os componentes","de 4 tarjetas madre Intel:":"de 4 placas-mãe Intel:","Promedio":"Média","Batería":"Bateria","Bocina":"Altifalante","Conector de CD-ROM":"Conector de CD-ROM","Conector de disquetera":"Conector da unidade de disquetes","Conector de voltaje":"Conector de alimentação","Conectores IDE":"Conectores IDE","Puerto Paralelo":"Porta paralela","Puerto Serie":"Porta série","Ranuras AGP":"Ranhuras AGP","Ranuras AMR":"Ranhuras AMR","Ranuras PCI":"Ranhuras PCI","Slot para Microprocesador":"Slot do processador","Sockets DIMM":"Sockets DIMM","Sonido Creative Labs* Soundblaster*":"Som Creative Labs* Soundblaster*","Teclado y Mouse":"Teclado e rato","USB panel Posterior":"USB do painel traseiro","Sockets RDRAM RIMM":"Sockets RDRAM RIMM","Conector ATX12V":"Conector ATX12V","Conector Panel Frontal":"Conector do painel frontal","Conector USB Frontal":"Conector USB frontal","Controlador I/O":"Controlador de E/S","Chip LAN":"Chip LAN","Jumper de conf. BIOS Setup":"Jumper de configuração da BIOS","Audio Codec":"Codec de áudio","Ranura CNR":"Ranhura CNR"},"r":[["Número (\\d+)","Número $1"],["¡Felicidades (.*?) ?!","Parabéns, $1!"],["Tarjeta Madre Intel® (.+)","Placa-mãe Intel® $1"]]},
      ro: {"t":{"Tiempo por etiqueta:":"Timp per etichetă:","Tiempo por elemento:":"Timp per element:","Tiempo por componente:":"Timp per componentă:","Tiempo:":"Timp:","Sin tiempo":"Fără limită","⏱ Sin tiempo":"⏱ Fără limită","⏱ ¡Tiempo agotado!":"⏱ Timpul a expirat!","▶ Cómo se juega":"▶ Cum se joacă","Tiempo restante para colocar la siguiente etiqueta":"Timp rămas pentru a plasa următoarea etichetă","Tiempo restante para localizar el elemento":"Timp rămas pentru a găsi elementul","Tiempo restante para localizar el componente":"Timp rămas pentru a găsi componenta","Nivel de tiempo":"Nivel de timp","Vídeo: cómo se juega":"Video: cum se joacă","Cerrar":"Închide","Pantalla completa":"Ecran complet","Siguiente":"Înainte","Reiniciar":"Începe din nou","Cargando por Favor Espere...":"Se încarcă, așteptați...","Sitio Web diseñado por Henry Gutierrez":"Site web realizat de Henry Gutierrez","Identifique los componentes":"Identifică componentele","de 4 tarjetas madre Intel:":"a 4 plăci de bază Intel:","Promedio":"Medie","Batería":"Baterie","Bocina":"Difuzor","Conector de CD-ROM":"Conector CD-ROM","Conector de disquetera":"Conector unitate dischete","Conector de voltaje":"Conector de alimentare","Conectores IDE":"Conectori IDE","Puerto Paralelo":"Port paralel","Puerto Serie":"Port serial","Ranuras AGP":"Sloturi AGP","Ranuras AMR":"Sloturi AMR","Ranuras PCI":"Sloturi PCI","Slot para Microprocesador":"Slot procesor","Sockets DIMM":"Socluri DIMM","Sonido Creative Labs* Soundblaster*":"Sunet Creative Labs* Soundblaster*","Teclado y Mouse":"Tastatură și mouse","USB panel Posterior":"USB panou spate","Sockets RDRAM RIMM":"Socluri RDRAM RIMM","Conector ATX12V":"Conector ATX12V","Conector Panel Frontal":"Conector panou frontal","Conector USB Frontal":"Conector USB frontal","Controlador I/O":"Controler I/O","Chip LAN":"Cip LAN","Jumper de conf. BIOS Setup":"Jumper de configurare BIOS","Audio Codec":"Codec audio","Ranura CNR":"Slot CNR"},"r":[["Número (\\d+)","Numărul $1"],["¡Felicidades (.*?) ?!","Felicitări, $1!"],["Tarjeta Madre Intel® (.+)","Placă de bază Intel® $1"]]},
      sk: {"t":{"Tiempo por etiqueta:":"Čas na štítok:","Tiempo por elemento:":"Čas na prvok:","Tiempo por componente:":"Čas na súčiastku:","Tiempo:":"Čas:","Sin tiempo":"Bez limitu","⏱ Sin tiempo":"⏱ Bez limitu","⏱ ¡Tiempo agotado!":"⏱ Čas vypršal!","▶ Cómo se juega":"▶ Ako hrať","Tiempo restante para colocar la siguiente etiqueta":"Zostávajúci čas na umiestnenie ďalšieho štítka","Tiempo restante para localizar el elemento":"Zostávajúci čas na nájdenie prvku","Tiempo restante para localizar el componente":"Zostávajúci čas na nájdenie súčiastky","Nivel de tiempo":"Úroveň času","Vídeo: cómo se juega":"Video: ako hrať","Cerrar":"Zavrieť","Pantalla completa":"Celá obrazovka","Siguiente":"Ďalej","Reiniciar":"Začať znova","Participante":"Účastník","Participante:":"Účastník:","Cargando por Favor Espere...":"Načítava sa, čakajte...","Sitio Web diseñado por Henry Gutierrez":"Web navrhol Henry Gutierrez","Identifique los componentes":"Rozpoznaj súčiastky","de 4 tarjetas madre Intel:":"4 základných dosiek Intel:","Promedio":"Priemer","Batería":"Batéria","Bocina":"Reproduktor","Conector de CD-ROM":"Konektor CD-ROM","Conector de disquetera":"Konektor disketovej mechaniky","Conector de voltaje":"Napájací konektor","Conectores IDE":"Konektory IDE","Puerto Paralelo":"Paralelný port","Puerto Serie":"Sériový port","Ranuras AGP":"Sloty AGP","Ranuras AMR":"Sloty AMR","Ranuras PCI":"Sloty PCI","Slot para Microprocesador":"Slot procesora","Sockets DIMM":"Pätice DIMM","Sonido Creative Labs* Soundblaster*":"Zvuk Creative Labs* Soundblaster*","Teclado y Mouse":"Klávesnica a myš","USB panel Posterior":"USB na zadnom paneli","Sockets RDRAM RIMM":"Pätice RDRAM RIMM","Conector ATX12V":"Konektor ATX12V","Conector Panel Frontal":"Konektor predného panela","Conector USB Frontal":"Predný konektor USB","Controlador I/O":"Radič V/V","Chip LAN":"Čip LAN","Jumper de conf. BIOS Setup":"Prepojka konfigurácie BIOS","Audio Codec":"Zvukový kodek","Ranura CNR":"Slot CNR"},"r":[["Número (\\d+)","Číslo $1"],["¡Felicidades (.*?) ?!","Gratulujeme, $1!"],["Tarjeta Madre Intel® (.+)","Základná doska Intel® $1"]]},
      sl: {"t":{"Tiempo por etiqueta:":"Čas na oznako:","Tiempo por elemento:":"Čas na element:","Tiempo por componente:":"Čas na komponento:","Tiempo:":"Čas:","Sin tiempo":"Brez omejitve","⏱ Sin tiempo":"⏱ Brez omejitve","⏱ ¡Tiempo agotado!":"⏱ Čas je potekel!","▶ Cómo se juega":"▶ Kako igrati","Tiempo restante para colocar la siguiente etiqueta":"Preostali čas za postavitev naslednje oznake","Tiempo restante para localizar el elemento":"Preostali čas za iskanje elementa","Tiempo restante para localizar el componente":"Preostali čas za iskanje komponente","Nivel de tiempo":"Raven časa","Vídeo: cómo se juega":"Video: kako igrati","Cerrar":"Zapri","Pantalla completa":"Celozaslonski način","Siguiente":"Naprej","Reiniciar":"Začni znova","Participante":"Udeleženec","Participante:":"Udeleženec:","Cargando por Favor Espere...":"Nalaganje, počakajte...","Sitio Web diseñado por Henry Gutierrez":"Spletno stran je oblikoval Henry Gutierrez","Identifique los componentes":"Prepoznaj komponente","de 4 tarjetas madre Intel:":"4 matičnih plošč Intel:","Promedio":"Povprečje","Batería":"Baterija","Bocina":"Zvočnik","Conector de CD-ROM":"Priključek CD-ROM","Conector de disquetera":"Priključek disketnega pogona","Conector de voltaje":"Napajalni priključek","Conectores IDE":"Priključki IDE","Puerto Paralelo":"Vzporedna vrata","Puerto Serie":"Serijska vrata","Ranuras AGP":"Reže AGP","Ranuras AMR":"Reže AMR","Ranuras PCI":"Reže PCI","Slot para Microprocesador":"Reža procesorja","Sockets DIMM":"Podnožja DIMM","Sonido Creative Labs* Soundblaster*":"Zvok Creative Labs* Soundblaster*","Teclado y Mouse":"Tipkovnica in miška","USB panel Posterior":"USB na zadnji plošči","Sockets RDRAM RIMM":"Podnožja RDRAM RIMM","Conector ATX12V":"Priključek ATX12V","Conector Panel Frontal":"Priključek sprednje plošče","Conector USB Frontal":"Sprednji priključek USB","Controlador I/O":"Krmilnik V/I","Chip LAN":"Čip LAN","Jumper de conf. BIOS Setup":"Mostiček za nastavitev BIOS","Audio Codec":"Zvočni kodek","Ranura CNR":"Reža CNR"},"r":[["Número (\\d+)","Številka $1"],["¡Felicidades (.*?) ?!","Čestitke, $1!"],["Tarjeta Madre Intel® (.+)","Matična plošča Intel® $1"]]},
      sv: {"t":{"Tiempo por etiqueta:":"Tid per etikett:","Tiempo por elemento:":"Tid per element:","Tiempo por componente:":"Tid per komponent:","Tiempo:":"Tid:","Sin tiempo":"Ingen gräns","⏱ Sin tiempo":"⏱ Ingen gräns","⏱ ¡Tiempo agotado!":"⏱ Tiden är ute!","▶ Cómo se juega":"▶ Så spelar du","Tiempo restante para colocar la siguiente etiqueta":"Tid kvar att placera nästa etikett","Tiempo restante para localizar el elemento":"Tid kvar att hitta elementet","Tiempo restante para localizar el componente":"Tid kvar att hitta komponenten","Nivel de tiempo":"Tidsnivå","Vídeo: cómo se juega":"Video: så spelar du","Cerrar":"Stäng","Pantalla completa":"Helskärm","Siguiente":"Nästa","Reiniciar":"Börja om","Participante":"Deltagare","Participante:":"Deltagare:","Cargando por Favor Espere...":"Laddar, vänta...","Sitio Web diseñado por Henry Gutierrez":"Webbplats skapad av Henry Gutierrez","Identifique los componentes":"Identifiera komponenterna","de 4 tarjetas madre Intel:":"på 4 Intel-moderkort:","Promedio":"Medel","Batería":"Batteri","Bocina":"Högtalare","Conector de CD-ROM":"CD-ROM-kontakt","Conector de disquetera":"Kontakt för diskettenhet","Conector de voltaje":"Strömkontakt","Conectores IDE":"IDE-kontakter","Puerto Paralelo":"Parallellport","Puerto Serie":"Serieport","Ranuras AGP":"AGP-platser","Ranuras AMR":"AMR-platser","Ranuras PCI":"PCI-platser","Slot para Microprocesador":"Processorplats","Sockets DIMM":"DIMM-socklar","Sonido Creative Labs* Soundblaster*":"Creative Labs* Soundblaster*-ljud","Teclado y Mouse":"Tangentbord och mus","USB panel Posterior":"USB på bakpanelen","Sockets RDRAM RIMM":"RDRAM RIMM-socklar","Conector ATX12V":"ATX12V-kontakt","Conector Panel Frontal":"Frontpanelskontakt","Conector USB Frontal":"Främre USB-kontakt","Controlador I/O":"I/O-styrenhet","Chip LAN":"LAN-krets","Jumper de conf. BIOS Setup":"BIOS-konfigurationsbygel","Audio Codec":"Ljudcodec","Ranura CNR":"CNR-plats"},"r":[["Número (\\d+)","Nummer $1"],["¡Felicidades (.*?) ?!","Grattis, $1!"],["Tarjeta Madre Intel® (.+)","Intel®-moderkort $1"]]}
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


  /* ------------------------------------------------------------------ datos */
  // Casillas (X, Y) y nombres de los fotogramas 3-6 del SWF (el número de cada bola es su posición + 1).
  const BOARDS = [
    { name: "CC820", svg: "board1.svg", total: 19,
      title: { t: "Tarjeta Madre Intel® CC820", x: 97.7, y: 17.6 },
      X: [326,185,282,432,350,432,607,432,274,498,405,318,352,217,460,432,150,608,576],
      Y: [380,372,406,230,101,385,276,315,331,76,76,192,148,192,170,351,285,76,76],
      T: ["Batería","BIOS","Bocina","Chipset","Conector de CD-ROM","Conector de disquetera","Conector de voltaje","Conectores IDE","ICH Intel® 82801AA","Puerto Paralelo","Puerto Serie","Ranuras AGP","Ranuras AMR","Ranuras PCI","Slot para Microprocesador","Sockets DIMM","Sonido Creative Labs* Soundblaster*","Teclado y Mouse","USB panel Posterior"] },
    { name: "VC820", svg: "board2.svg", total: 19,
      title: { t: "Tarjeta Madre Intel® VC820", x: 97.7, y: 17.6 },
      X: [326,185,282,432,350,432,540,432,274,498,405,318,352,217,460,432,150,608,576],
      Y: [380,372,406,230,101,385,354,315,331,76,76,192,148,192,170,351,285,76,76],
      T: ["Batería","BIOS","Bocina","Chipset","Conector de CD-ROM","Conector de disquetera","Conector de voltaje","Sockets RDRAM RIMM","ICH Intel® 82801AA","Puerto Paralelo","Puerto Serie","Ranuras AGP","Ranuras AMR","Ranuras PCI","Slot para Microprocesador","Conectores IDE","Sonido Creative Labs* Soundblaster*","Teclado y Mouse","USB panel Posterior"] },
    { name: "D845PESV", svg: "board3.svg", total: 20,
      title: { t: "Tarjeta Madre Intel® D845PESV/D845PECE", x: 76.7, y: 20.6 },
      X: [325,260,357,405,425,280,490,490,270,255,405,578,310,345,305,245,538,480,250,166],
      Y: [393,330,445,260,165,85,415,385,370,280,405,397,290,88,445,200,219,346,88,105],
      T: ["Batería","BIOS","Bocina","Chipset GMCH","Conector ATX12V","Conector de CD-ROM","Conector de disquetera","Conector de voltaje","Conector Panel Frontal","Conector USB Frontal","Conectores IDE","Controlador I/O","ICH4 Intel 82801DB","Chip LAN","Jumper  de conf. BIOS Setup","Ranuras PCI","Socket mPGA478","Sockets DIMM","Audio Codec","Ranura CNR"] },
    { name: "D845GLVA", svg: "board4.svg", total: 20,
      title: { t: "Tarjeta Madre Intel® D845GLVA", x: 132.15, y: 31.9 },
      X: [275,225,305,360,370,325,460,460,200,200,350,550,260,270,220,255,495,445,210,390],
      Y: [390,390,450,235,160,60,412,385,360,300,400,390,280,60,450,160,217,330,60,60],
      T: ["Batería","BIOS","Bocina","Chipset GMCH","Conector ATX12V","Conector de CD-ROM","Conector de disquetera","Conector de voltaje","Conector Panel Frontal","Conector USB Frontal","Conectores IDE","Controlador I/O","ICH4 Intel 82801DB","Chip LAN","Jumper  de conf. BIOS Setup","Ranuras PCI","Socket mPGA478","Sockets DIMM","Audio Codec","USB panel Posterior"] },
    ];

  // Orden en la pantalla de resultados del SWF (tm1…tm4): D845GLVA, D845PESV, CC820, VC820.
  const RESULT_ORDER = [3, 2, 0, 1];

  const BALL = { l: -0.5, r: 22, t: 2.5, b: 25 };         // límites del clip «boton» respecto a su origen
  const MK = { l: -1.8, r: 23.3, t: -1.85, b: 23.3, w: 25.1, h: 25.15 };   // clip «objeto»
  const MK_SY = 1.0021515;
  const SNAP_W = 70, SNAP_H = 20;                          // zona de imantado (px) de cada casilla
  const ROW_H = 22.5, LIST_X = 5, LIST_Y = 5;              // leyenda y pila inicial de bolas

  const ASSETS = ['bg.svg', 'logo.svg', 'btn.svg', 'intro-panel.svg', 'results-panel.svg',
                  ...BOARDS.map(b => b.svg)].map(f => 'assets/' + f);

  /* ------------------------------------------------------------------ utilidades */
  const $ = s => document.querySelector(s);
  const stage = $('#stage'), screen = $('#screen');
  const NS = 'http://www.w3.org/2000/svg';
  let k = 1;

  function el(tag, props = {}, ...kids) {
    const e = document.createElement(tag);
    for (const [a, v] of Object.entries(props)) {
      if (a === 'style') Object.assign(e.style, v);
      else if (a === 'class') e.className = v;
      else if (a.startsWith('on')) e.addEventListener(a.slice(2), v);
      else e.setAttribute(a, v);
    }
    e.append(...kids);
    return e;
  }
  const px = o => Object.fromEntries(Object.entries(o).map(([a, v]) => [a, typeof v === 'number' ? v + 'px' : v]));
  const img = (src, x, y, w, h) =>
    el('img', { src: 'assets/' + src, alt: '', draggable: 'false', style: px({ left: x, top: y, width: w, height: h }) });

  function textLayer(items) {
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'layer');
    svg.setAttribute('viewBox', '0 0 640 480');
    svg.style.pointerEvents = 'none';
    for (const it of items) {
      const t = document.createElementNS(NS, 'text');
      t.setAttribute('x', it.x); t.setAttribute('y', it.y);
      t.setAttribute('font-size', it.size); t.setAttribute('fill', it.fill);
      t.setAttribute('class', it.cls || 'sans');
      if (it.bold) t.setAttribute('font-weight', 'bold');
      if (it.anchor) t.setAttribute('text-anchor', it.anchor);
      t.textContent = it.t;
      svg.append(t);
    }
    return svg;
  }

  function nextButton(text, scale, cx, onClick) {
    const w = 205.9 * scale, h = 40 * scale;
    return el('button', { class: 'nbtn', type: 'button', style: px({ left: 485, top: 440, width: 200 * scale, height: h }), onclick: onClick },
      el('img', { src: 'assets/btn.svg', alt: '', draggable: 'false', style: px({ width: w, height: h }) }),
      el('span', { style: px({ left: cx - 485 - 60, width: 120, top: 3.5, lineHeight: '19px' }) }, text));
  }

  const ding = new Audio('assets/ding.mp3');
  ding.preload = 'auto';
  let flashTimer = 0;
  function acierto() {
    try { ding.currentTime = 0; const p = ding.play(); if (p) p.catch(() => {}); } catch (_) {}
    const f = $('#flash'); f.hidden = false;
    clearTimeout(flashTimer); flashTimer = setTimeout(() => { f.hidden = true; }, 333);
  }

  // marcador de casilla: anillo azul con tres puntos (verde, rojo, amarillo) que giran
  function markerSVG() {
    return `<svg class="mk" width="25.1" height="25.15" viewBox="0 0 25.1 25.15" aria-hidden="true">
      <circle cx="12.55" cy="12.6" r="10.75" fill="none" stroke="#000099" stroke-width="3"/>
      <g class="dots">
        <circle cx="12.5" cy="1.9" r="1.8" fill="#0f0"/>
        <circle cx="21.5" cy="18.55" r="1.8" fill="#f00"/>
        <circle cx="3.2" cy="17.95" r="1.8" fill="#ff0"/>
      </g></svg>`;
  }
  let gid = 0;
  function ballSVG() {
    const id = 'bg' + (gid++);
    return `<svg width="22.5" height="22.5" viewBox="0 0 22.5 22.5" aria-hidden="true">
      <defs><radialGradient id="${id}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ce6a06"/><stop offset="1" stop-color="#e28007"/></radialGradient></defs>
      <circle cx="11.25" cy="11.25" r="10.75" fill="url(#${id})" stroke="#00f" stroke-width="1"/></svg>`;
  }
  const rowSVG = () => `<svg width="22.5" height="22.5" viewBox="0 0 22.5 22.5" aria-hidden="true">
      <circle cx="11.25" cy="11.25" r="10.75" fill="#000066" stroke="#00f" stroke-width="1"/></svg>`;

  /* ------------------------------------------------------------------ estado */
  const state = { name: '', scores: [], boardIdx: 0 };

  function chrome(showLogo) {
    $('#logo').hidden = !showLogo;
    $('#logolink').hidden = !showLogo;
    $('#flash').hidden = true;
  }

  /* ------------------------------------------------------------------ pantallas */
  function showLoader(progress) {
    chrome(false);
    const bar = el('div', { class: 'bar' });
    const fill = Math.max(0, Math.min(1, progress ?? 0)) * 118;
    bar.innerHTML = `<svg width="121" height="17" viewBox="-.5 -.5 121 17" style="overflow:visible"><rect x="0" y="0" width="120" height="16" fill="#0066cc" stroke="#990000"/><rect x="1" y="1" width="${fill}" height="15" fill="#003366" stroke="#ffcc00"/></svg>`;
    screen.replaceChildren(
      textLayer([{ t: 'Cargando por Favor Espere...', x: 45.2, y: 82.8 + 21, size: 25, fill: '#000066', cls: 'verd' }]),
      bar);
  }

  // selector de nivel de tiempo y botón de vídeo en la pantalla inicial
  function tlIntro() {
    const box = el('div', { class: 'tl-intro', style: px({ left: 29, top: 336, width: 590 }) });
    box.append(TIEMPO.selector('', 'Tiempo por etiqueta:'), botonVideo(), IDIOMA.selector());
    return box;
  }

  function showIntro() {
    TIEMPO.parar();
    chrome(true);
    const lines = ['Identifique los componentes', 'de 4 tarjetas madre Intel:'];
    const pitch = 55.2, asc = 43.4;
    const items = [];
    lines.forEach((t, i) => items.push({ t, x: 15.55, y: 98.05 + asc + i * pitch, size: 48, fill: '#cccccc' }));
    lines.forEach((t, i) => items.push({ t, x: 13.55, y: 97.05 + asc + i * pitch, size: 48, fill: '#00006b' }));
    items.push({ t: 'Participante:', x: 29.05, y: 277.3 + 22.6, size: 25, fill: '#00006b' });

    const input = el('input', { id: 'pname', type: 'text', autocomplete: 'name', autocapitalize: 'words',
      spellcheck: 'false', 'aria-label': 'Participante', value: state.name });
    const go = () => { state.name = input.value; state.scores = []; showBoard(0); };
    input.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });

    screen.replaceChildren(
      img('intro-panel.svg', 0, 0, 640, 480),
      textLayer(items),
      input,
      tlIntro(),
      nextButton('Siguiente', 0.75, 562, go));
    setTimeout(() => input.focus({ preventScroll: true }), 0);
  }

  function showBoard(idx) {
    chrome(true);
    state.boardIdx = idx;
    const B = BOARDS[idx], n = B.total;

    const layer = el('div', { class: 'layer', style: { overflow: 'hidden' } });
    layer.append(img(B.svg, 0, 0, 640, 480));

    // casillas (clip «objeto»)
    const boxes = [];
    for (let i = 0; i < n; i++) {
      const X = B.X[i], Y = B.Y[i];
      boxes.push({ l: X + MK.l, r: X + MK.r, t: Y + MK.t * MK_SY, b: Y + MK.b * MK_SY });
      const m = el('div', { class: 'marker', style: px({ left: X + MK.l, top: Y + MK.t * MK_SY }) });
      m.innerHTML = markerSVG();
      layer.append(m);
    }

    // leyenda (clip «mvtexto»): número + nombre del componente
    for (let i = 0; i < n; i++) {
      const row = el('div', { class: 'row', style: px({ left: LIST_X - 0.5, top: LIST_Y + i * ROW_H + 2.5 }) });
      row.innerHTML = rowSVG();
      row.append(el('span', { class: 'n' }, String(i + 1)), el('span', { class: 't' }, B.T[i]));
      layer.append(row);
    }

    layer.append(textLayer([{ t: B.title.t, x: B.title.x, y: B.title.y, size: 20, bold: true, fill: '#000', cls: 'sans' }]));

    // bolas numeradas (clip «boton»)
    let zTop = 10;
    const pos = [], balls = [];
    for (let i = 0; i < n; i++) {
      pos[i] = { x: LIST_X, y: LIST_Y + i * ROW_H };
      const ball = el('div', { class: 'ball', 'data-i': i, role: 'button', 'aria-label': 'Número ' + (i + 1) });
      ball.innerHTML = ballSVG();
      ball.append(el('b', {}, String(i + 1)));
      balls.push(ball);
      layer.append(ball);
      place(i, pos[i].x, pos[i].y);
      attachDrag(ball, i);
    }

    function place(i, x, y) {                          // (x, y) = origen del clip; la caja visible empieza en (x-0.5, y+2.5)
      pos[i] = { x, y };
      balls[i].style.left = (x + BALL.l) + 'px';
      balls[i].style.top = (y + BALL.t) + 'px';
    }
    const ballBox = i => ({ l: pos[i].x + BALL.l, r: pos[i].x + BALL.r, t: pos[i].y + BALL.t, b: pos[i].y + BALL.b });
    const overlap = (a, b) => a.l < b.r && a.r > b.l && a.t < b.b && a.b > b.t;
    const acierta = i => overlap(ballBox(i), boxes[i]);

    function attachDrag(ball, i) {
      let drag = null;
      ball.addEventListener('pointerdown', e => {
        if (e.button > 0) return;
        if (sel >= 0 && sel !== i && colocadas.has(i)) return;   // con otra seleccionada, el clic atraviesa a la casilla
        e.preventDefault();
        ball.setPointerCapture(e.pointerId);
        const p = toStage(e);
        drag = { dx: p.x - pos[i].x, dy: p.y - pos[i].y, ox: pos[i].x, oy: pos[i].y, id: e.pointerId };
        ball.classList.add('drag');
        ball.style.zIndex = ++zTop;
      });
      ball.addEventListener('pointermove', e => {
        if (!drag || e.pointerId !== drag.id) return;
        const p = toStage(e);
        place(i, p.x - drag.dx, p.y - drag.dy);
      });
      const end = (e, cancel) => {
        if (!drag || e.pointerId !== drag.id) return;
        const d = drag; drag = null;
        ball.classList.remove('drag');
        if (cancel) { place(i, d.ox, d.oy); return; }
        const pf = toStage(e);
        if (Math.hypot(pf.x - (d.ox + d.dx), pf.y - (d.oy + d.dy)) < 4) {   // (2) un clic: selecciona; luego se pulsa la casilla
          place(i, d.ox, d.oy);
          seleccionar(sel === i ? -1 : i);
          return;
        }
        if (sel === i) seleccionar(-1);
        soltar(i, toStage(e), d.ox, d.oy);
      };
      ball.addEventListener('pointerup', e => end(e, false));
      ball.addEventListener('pointercancel', e => end(e, true));
    }

    // coloca la bola i en la casilla que hay bajo el punto p; si no hay casilla vuelve a (ox, oy)
    function soltar(i, p, ox, oy) {
      let hit = -1;
      for (let j = 0; j < n; j++) {
        if (p.x >= B.X[j] && p.x <= B.X[j] + SNAP_W && p.y >= B.Y[j] && p.y <= B.Y[j] + SNAP_H) { hit = j; break; }
      }
      if (hit >= 0) place(i, B.X[hit], B.Y[hit] - 3);
      else if (ox != null) place(i, ox, oy);
      else return false;                           // clic fuera de una casilla: no se mueve
      const antes = colocadas.size;
      if (hit >= 0) colocadas.add(i); else colocadas.delete(i);
      if (colocadas.size > antes) TIEMPO.reiniciar();
      if (acierta(i)) acierto();
      return true;
    }

    // selección con un clic
    let sel = -1;
    const colocadas = new Set();
    function seleccionar(i) {
      if (sel >= 0) balls[sel].classList.remove('dbl-sel');
      sel = i;
      if (sel >= 0) { balls[sel].classList.add('dbl-sel'); balls[sel].style.zIndex = ++zTop; }
    }
    layer.addEventListener('click', e => {
      const sobre = e.target.closest('.ball');
      if (sel < 0 || (sobre && (+sobre.dataset.i === sel || !colocadas.has(+sobre.dataset.i)))) return;
      const i = sel;
      if (soltar(i, toStage(e))) seleccionar(-1);
    });

    const isLast = idx === BOARDS.length - 1;
    let terminado = false;
    const terminar = () => {
      if (terminado) return;
      terminado = true;
      TIEMPO.parar();
      let conteo = 0;
      for (let i = 0; i < n; i++) if (acierta(i)) conteo++;
      state.scores[idx] = conteo * 100 / n;
      if (isLast) showResults(); else showBoard(idx + 1);
    };
    const next = nextButton('Siguiente', 0.7265, 562, terminar);
    // (4) cuenta atrás por etiqueta
    const hud = TIEMPO.crearHud();
    Object.assign(hud.style, px({ left: 300, top: 446, width: 150, height: 28 }));
    screen.replaceChildren(layer, hud, next);
    TIEMPO.iniciar(hud, () => { avisoTiempo(screen); setTimeout(terminar, 1300); });
    if (window.__app) window.__app.board = { B, pos, boxes, place, acierta };
  }

  function showResults() {
    TIEMPO.parar();
    chrome(true);
    const tm = RESULT_ORDER.map(i => state.scores[i]);          // tm1..tm4
    const r = tm.map(Math.round);
    const avg = Math.round(tm.reduce((a, b) => a + b, 0) / 4);
    // lista de nombres (texto estático del SWF: Verdana 35 px; CC820 y VC820 en Arial)
    const names = RESULT_ORDER.map(i => BOARDS[i].name).concat('Promedio');
    const cls = ['verd', 'verd', 'sans', 'sans', 'verd'];
    const base = [202.55, 247.55, 288.55, 332.55, 377.55];
    const items = names.map((t, i) => ({ t, x: 134.1, y: base[i], size: 35, fill: '#00ff00', cls: cls[i] }));
    // campos de nota (alineados a la derecha), posiciones de los campos de texto del SWF
    const right = [512.6, 511.6, 513.25, 513.25], ty = [171.9, 215.05, 260.65, 302.95];
    r.forEach((v, i) => items.push({ t: String(v), x: right[i], y: ty[i] + 31.2, size: 35, fill: '#00ff00', cls: 'serif', anchor: 'end' }));
    items.push({ t: String(avg), x: 425.55, y: 347.75 + 35.6, size: 40, fill: '#00ff00', cls: 'serif', anchor: 'middle' });

    const hello = el('div', { style: px({ left: 39.15, top: 19.2, width: 590, font: '25px/28.75px var(--sans)', color: '#000066' }) },
      '¡Felicidades ' + state.name + ' !');
    screen.replaceChildren(
      img('results-panel.svg', 0, 0, 640, 480),
      textLayer(items),
      hello,
      nextButton('Reiniciar', 0.7265, 559.6, () => { state.name = ''; showIntro(); }));
  }

  /* ------------------------------------------------------------------ escala y arranque */
  function toStage(e) {
    const r = stage.getBoundingClientRect();
    return { x: (e.clientX - r.left) * 640 / r.width, y: (e.clientY - r.top) * 480 / r.height };
  }

  function fit() {
    const vw = window.innerWidth, vh = window.innerHeight;
    k = Math.min(vw / 640, vh / 480);
    stage.style.transform = `translate(${(vw - 640 * k) / 2}px, ${(vh - 480 * k) / 2}px) scale(${k})`;
  }
  window.addEventListener('resize', fit);
  window.addEventListener('orientationchange', fit);
  fit();

  $('#fs').addEventListener('click', () => {
    const d = document.documentElement;
    if (document.fullscreenElement) document.exitFullscreen();
    else if (d.requestFullscreen) d.requestFullscreen().catch(() => {});
  });
  document.addEventListener('fullscreenchange', () => { document.body.classList.toggle('is-fs', !!document.fullscreenElement); fit(); });
  if (!document.documentElement.requestFullscreen) $('#fs').hidden = true;

  // el clic derecho se bloquea en toda la página (ver «AÑADIDOS 2026»)
  stage.addEventListener('dragstart', e => e.preventDefault());

  function preload() {
    let done = 0;
    showLoader(0);
    const tick = () => { done++; showLoader(done / ASSETS.length); };
    return Promise.all(ASSETS.map(src => new Promise(res => {
      const i = new Image();
      i.onload = i.onerror = () => { tick(); res(); };
      i.src = src;
    })));
  }

  window.__app = { state, BOARDS, showBoard, showIntro, showResults };
  preload().then(showIntro);
})();
