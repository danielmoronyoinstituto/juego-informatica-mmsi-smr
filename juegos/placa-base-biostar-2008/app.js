/* Identifique los componentes de 5 tarjetas madre BIOSTAR
 * Conversión a tecnologías web (HTML + CSS + SVG + JavaScript) de la aplicación Flash
 * "P2c_biostar.swf" (Repare su PC). La lógica reproduce el ActionScript original:
 *  - 5 pantallas de tarjeta madre con 17/18 etiquetas arrastrables cada una;
 *  - al soltar, la etiqueta se "imanta" a la casilla bajo el puntero (zona de 70 × 20 px);
 *  - al pulsar «Siguiente» se cuenta cuántas etiquetas solapan su casilla correcta;
 *  - nota por tarjeta = aciertos * 100 / nº de etiquetas; promedio de las cinco.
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
      va: {"t":{"Tiempo por etiqueta:":"Temps per etiqueta:","Tiempo por elemento:":"Temps per element:","Tiempo por componente:":"Temps per component:","Tiempo:":"Temps:","Sin tiempo":"Sense temps","⏱ Sin tiempo":"⏱ Sense temps","⏱ ¡Tiempo agotado!":"⏱ S'ha acabat el temps!","▶ Cómo se juega":"▶ Com es juga","Tiempo restante para colocar la siguiente etiqueta":"Temps restant per a col·locar la següent etiqueta","Tiempo restante para localizar el elemento":"Temps restant per a localitzar l'element","Tiempo restante para localizar el componente":"Temps restant per a localitzar el component","Nivel de tiempo":"Nivell de temps","Vídeo: cómo se juega":"Vídeo: com es juga","Cerrar":"Tanca","Pantalla completa":"Pantalla completa","Siguiente":"Següent","Reiniciar":"Reinicia","Participante":"Participant","Participante:":"Participant:","Cargando por Favor Espere...":"Carregant, espereu...","Sitio Web diseñado por Henry Gutierrez":"Lloc web dissenyat per Henry Gutierrez","Identifique los componentes":"Identifiqueu els components","de 5 tarjetas madre":"de 5 plaques base","BIOSTAR:":"BIOSTAR:","Promedio":"Mitjana","Voltaje ATX":"Voltatge ATX","Bateria":"Bateria","PS/2 y Teclado":"PS/2 i teclat","Sonido":"So","Conector Floppy":"Connector de disquetera","Conector Panel Frontal":"Connector del panell frontal","Conector IDE":"Connector IDE","Reg. De Voltaje":"Reg. de voltatge","Socket A o 462":"Sòcol A o 462","Socket 478":"Sòcol 478","Socket 370":"Sòcol 370","Socket 423":"Sòcol 423","Conector ATX":"Connector ATX","Con. ATX12V":"Con. ATX12V","Wireless LAN":"LAN sense fil"},"r":[["Número (\\d+)","Número $1"],["¡Felicidades (.*?) ?!","Enhorabona, $1!"],["Etiqueta (.+)","Etiqueta {1}"]]},
      en: {"t":{"Tiempo por etiqueta:":"Time per label:","Tiempo por elemento:":"Time per item:","Tiempo por componente:":"Time per component:","Tiempo:":"Time:","Sin tiempo":"No limit","⏱ Sin tiempo":"⏱ No limit","⏱ ¡Tiempo agotado!":"⏱ Time's up!","▶ Cómo se juega":"▶ How to play","Tiempo restante para colocar la siguiente etiqueta":"Time left to place the next label","Tiempo restante para localizar el elemento":"Time left to find the item","Tiempo restante para localizar el componente":"Time left to find the component","Nivel de tiempo":"Time level","Vídeo: cómo se juega":"Video: how to play","Cerrar":"Close","Pantalla completa":"Full screen","Siguiente":"Next","Reiniciar":"Restart","Participante":"Participant","Participante:":"Participant:","Cargando por Favor Espere...":"Loading, please wait...","Sitio Web diseñado por Henry Gutierrez":"Website designed by Henry Gutierrez","Identifique los componentes":"Identify the components","de 5 tarjetas madre":"of 5 motherboards","BIOSTAR:":"from BIOSTAR:","Promedio":"Average","Voltaje ATX":"ATX power","Bateria":"Battery","PS/2 y Teclado":"PS/2 and keyboard","Sonido":"Sound","Conector Floppy":"Floppy connector","Conector Panel Frontal":"Front panel connector","Conector IDE":"IDE connector","Reg. De Voltaje":"Voltage reg.","Socket A o 462":"Socket A or 462","Socket 478":"Socket 478","Socket 370":"Socket 370","Socket 423":"Socket 423","Conector ATX":"ATX connector","Con. ATX12V":"ATX12V conn.","Wireless LAN":"Wireless LAN"},"r":[["Número (\\d+)","Number $1"],["¡Felicidades (.*?) ?!","Congratulations, $1!"],["Etiqueta (.+)","Label {1}"]]},
      bg: {"t":{"Tiempo por etiqueta:":"Време за етикет:","Tiempo por elemento:":"Време за елемент:","Tiempo por componente:":"Време за компонент:","Tiempo:":"Време:","Sin tiempo":"Без ограничение","⏱ Sin tiempo":"⏱ Без ограничение","⏱ ¡Tiempo agotado!":"⏱ Времето изтече!","▶ Cómo se juega":"▶ Как се играе","Tiempo restante para colocar la siguiente etiqueta":"Оставащо време за поставяне на следващия етикет","Tiempo restante para localizar el elemento":"Оставащо време за намиране на елемента","Tiempo restante para localizar el componente":"Оставащо време за намиране на компонента","Nivel de tiempo":"Ниво на времето","Vídeo: cómo se juega":"Видео: как се играе","Cerrar":"Затвори","Pantalla completa":"Цял екран","Siguiente":"Напред","Reiniciar":"Започни отначало","Participante":"Участник","Participante:":"Участник:","Cargando por Favor Espere...":"Зарежда се, моля изчакайте...","Sitio Web diseñado por Henry Gutierrez":"Уебсайт, създаден от Henry Gutierrez","Identifique los componentes":"Разпознай компонентите","de 5 tarjetas madre":"на 5 дънни платки","BIOSTAR:":"BIOSTAR:","Promedio":"Средно","Voltaje ATX":"ATX захранване","Bateria":"Батерия","PS/2 y Teclado":"PS/2 и клавиатура","Sonido":"Звук","Conector Floppy":"Флопи конектор","Conector Panel Frontal":"Конектор на предния панел","Conector IDE":"IDE конектор","Reg. De Voltaje":"Рег. напрежение","Socket A o 462":"Socket A или 462","Conector ATX":"ATX конектор","Con. ATX12V":"Конектор ATX12V","Wireless LAN":"Безжичен LAN"},"r":[["Número (\\d+)","Номер $1"],["¡Felicidades (.*?) ?!","Поздравления, $1!"],["Etiqueta (.+)","Етикет {1}"]]},
      cs: {"t":{"Tiempo por etiqueta:":"Čas na štítek:","Tiempo por elemento:":"Čas na prvek:","Tiempo por componente:":"Čas na součástku:","Tiempo:":"Čas:","Sin tiempo":"Bez limitu","⏱ Sin tiempo":"⏱ Bez limitu","⏱ ¡Tiempo agotado!":"⏱ Čas vypršel!","▶ Cómo se juega":"▶ Jak hrát","Tiempo restante para colocar la siguiente etiqueta":"Zbývající čas na umístění dalšího štítku","Tiempo restante para localizar el elemento":"Zbývající čas na nalezení prvku","Tiempo restante para localizar el componente":"Zbývající čas na nalezení součástky","Nivel de tiempo":"Úroveň času","Vídeo: cómo se juega":"Video: jak hrát","Cerrar":"Zavřít","Pantalla completa":"Celá obrazovka","Siguiente":"Další","Reiniciar":"Začít znovu","Participante":"Účastník","Participante:":"Účastník:","Cargando por Favor Espere...":"Načítání, čekejte...","Sitio Web diseñado por Henry Gutierrez":"Web navrhl Henry Gutierrez","Identifique los componentes":"Rozpoznej součástky","de 5 tarjetas madre":"5 základních desek","BIOSTAR:":"BIOSTAR:","Promedio":"Průměr","Voltaje ATX":"Napájení ATX","Bateria":"Baterie","PS/2 y Teclado":"PS/2 a klávesnice","Sonido":"Zvuk","Conector Floppy":"Disketový konektor","Conector Panel Frontal":"Konektor předního panelu","Conector IDE":"Konektor IDE","Reg. De Voltaje":"Reg. napětí","Socket A o 462":"Socket A nebo 462","Conector ATX":"Konektor ATX","Con. ATX12V":"Konektor ATX12V","Wireless LAN":"Bezdrátová síť LAN"},"r":[["Número (\\d+)","Číslo $1"],["¡Felicidades (.*?) ?!","Gratulujeme, $1!"],["Etiqueta (.+)","Štítek {1}"]]},
      da: {"t":{"Tiempo por etiqueta:":"Tid pr. etiket:","Tiempo por elemento:":"Tid pr. element:","Tiempo por componente:":"Tid pr. komponent:","Tiempo:":"Tid:","Sin tiempo":"Ingen grænse","⏱ Sin tiempo":"⏱ Ingen grænse","⏱ ¡Tiempo agotado!":"⏱ Tiden er gået!","▶ Cómo se juega":"▶ Sådan spiller du","Tiempo restante para colocar la siguiente etiqueta":"Tid tilbage til at placere næste etiket","Tiempo restante para localizar el elemento":"Tid tilbage til at finde elementet","Tiempo restante para localizar el componente":"Tid tilbage til at finde komponenten","Nivel de tiempo":"Tidsniveau","Vídeo: cómo se juega":"Video: sådan spiller du","Cerrar":"Luk","Pantalla completa":"Fuld skærm","Siguiente":"Næste","Reiniciar":"Start forfra","Participante":"Deltager","Participante:":"Deltager:","Cargando por Favor Espere...":"Indlæser, vent venligst...","Sitio Web diseñado por Henry Gutierrez":"Hjemmeside designet af Henry Gutierrez","Identifique los componentes":"Identificér komponenterne","de 5 tarjetas madre":"på 5 bundkort","BIOSTAR:":"BIOSTAR:","Promedio":"Gennemsnit","Voltaje ATX":"ATX-strøm","Bateria":"Batteri","PS/2 y Teclado":"PS/2 og tastatur","Sonido":"Lyd","Conector Floppy":"Diskettestik","Conector Panel Frontal":"Frontpanelstik","Conector IDE":"IDE-stik","Reg. De Voltaje":"Spændingsreg.","Socket A o 462":"Socket A eller 462","Conector ATX":"ATX-stik","Con. ATX12V":"ATX12V-stik","Wireless LAN":"Trådløst LAN"},"r":[["Número (\\d+)","Nummer $1"],["¡Felicidades (.*?) ?!","Tillykke, $1!"],["Etiqueta (.+)","Etiket {1}"]]},
      de: {"t":{"Tiempo por etiqueta:":"Zeit pro Etikett:","Tiempo por elemento:":"Zeit pro Element:","Tiempo por componente:":"Zeit pro Bauteil:","Tiempo:":"Zeit:","Sin tiempo":"Ohne Zeitlimit","⏱ Sin tiempo":"⏱ Ohne Zeitlimit","⏱ ¡Tiempo agotado!":"⏱ Zeit abgelaufen!","▶ Cómo se juega":"▶ So wird gespielt","Tiempo restante para colocar la siguiente etiqueta":"Verbleibende Zeit für das nächste Etikett","Tiempo restante para localizar el elemento":"Verbleibende Zeit, um das Element zu finden","Tiempo restante para localizar el componente":"Verbleibende Zeit, um das Bauteil zu finden","Nivel de tiempo":"Zeitstufe","Vídeo: cómo se juega":"Video: So wird gespielt","Cerrar":"Schließen","Pantalla completa":"Vollbild","Siguiente":"Weiter","Reiniciar":"Neu starten","Participante":"Teilnehmer","Participante:":"Teilnehmer:","Cargando por Favor Espere...":"Wird geladen, bitte warten...","Sitio Web diseñado por Henry Gutierrez":"Website gestaltet von Henry Gutierrez","Identifique los componentes":"Bestimme die Bauteile","de 5 tarjetas madre":"von 5 Mainboards","BIOSTAR:":"von BIOSTAR:","Promedio":"Durchschnitt","Voltaje ATX":"ATX-Strom","Bateria":"Batterie","PS/2 y Teclado":"PS/2 und Tastatur","Conector Floppy":"Diskettenanschluss","Conector Panel Frontal":"Frontpanel-Anschluss","Conector IDE":"IDE-Anschluss","Reg. De Voltaje":"Spannungsregl.","Socket A o 462":"Sockel A oder 462","Socket 478":"Sockel 478","Socket 370":"Sockel 370","Socket 423":"Sockel 423","Conector ATX":"ATX-Anschluss","Con. ATX12V":"ATX12V-Anschl.","Wireless LAN":"WLAN"},"r":[["Número (\\d+)","Nummer $1"],["¡Felicidades (.*?) ?!","Glückwunsch, $1!"],["Etiqueta (.+)","Etikett {1}"]]},
      el: {"t":{"Tiempo por etiqueta:":"Χρόνος ανά ετικέτα:","Tiempo por elemento:":"Χρόνος ανά στοιχείο:","Tiempo por componente:":"Χρόνος ανά εξάρτημα:","Tiempo:":"Χρόνος:","Sin tiempo":"Χωρίς όριο","⏱ Sin tiempo":"⏱ Χωρίς όριο","⏱ ¡Tiempo agotado!":"⏱ Ο χρόνος τελείωσε!","▶ Cómo se juega":"▶ Πώς παίζεται","Tiempo restante para colocar la siguiente etiqueta":"Χρόνος που απομένει για την επόμενη ετικέτα","Tiempo restante para localizar el elemento":"Χρόνος που απομένει για να βρεις το στοιχείο","Tiempo restante para localizar el componente":"Χρόνος που απομένει για να βρεις το εξάρτημα","Nivel de tiempo":"Επίπεδο χρόνου","Vídeo: cómo se juega":"Βίντεο: πώς παίζεται","Cerrar":"Κλείσιμο","Pantalla completa":"Πλήρης οθόνη","Siguiente":"Επόμενο","Reiniciar":"Από την αρχή","Participante":"Συμμετέχων","Participante:":"Συμμετέχων:","Cargando por Favor Espere...":"Φόρτωση, περιμένετε...","Sitio Web diseñado por Henry Gutierrez":"Ιστότοπος σχεδιασμένος από τον Henry Gutierrez","Identifique los componentes":"Αναγνώρισε τα εξαρτήματα","de 5 tarjetas madre":"5 μητρικών","BIOSTAR:":"BIOSTAR:","Promedio":"Μέσος όρος","Voltaje ATX":"Τροφοδοσία ATX","Bateria":"Μπαταρία","PS/2 y Teclado":"PS/2 και πληκτρολόγιο","Sonido":"Ήχος","Conector Floppy":"Υποδοχή δισκέτας","Conector Panel Frontal":"Υποδοχή μπροστινού πάνελ","Conector IDE":"Υποδοχή IDE","Reg. De Voltaje":"Ρυθμ. τάσης","Socket A o 462":"Socket A ή 462","Conector ATX":"Υποδοχή ATX","Con. ATX12V":"Υποδ. ATX12V","Wireless LAN":"Ασύρματο LAN"},"r":[["Número (\\d+)","Αριθμός $1"],["¡Felicidades (.*?) ?!","Συγχαρητήρια, $1!"],["Etiqueta (.+)","Ετικέτα {1}"]]},
      et: {"t":{"Tiempo por etiqueta:":"Aeg sildi kohta:","Tiempo por elemento:":"Aeg elemendi kohta:","Tiempo por componente:":"Aeg komponendi kohta:","Tiempo:":"Aeg:","Sin tiempo":"Piiranguta","⏱ Sin tiempo":"⏱ Piiranguta","⏱ ¡Tiempo agotado!":"⏱ Aeg sai otsa!","▶ Cómo se juega":"▶ Kuidas mängida","Tiempo restante para colocar la siguiente etiqueta":"Järgmise sildi paigutamiseks jäänud aeg","Tiempo restante para localizar el elemento":"Elemendi leidmiseks jäänud aeg","Tiempo restante para localizar el componente":"Komponendi leidmiseks jäänud aeg","Nivel de tiempo":"Ajatase","Vídeo: cómo se juega":"Video: kuidas mängida","Cerrar":"Sulge","Pantalla completa":"Täisekraan","Siguiente":"Edasi","Reiniciar":"Alusta uuesti","Participante":"Osaleja","Participante:":"Osaleja:","Cargando por Favor Espere...":"Laadimine, palun oota...","Sitio Web diseñado por Henry Gutierrez":"Veebisaidi kujundas Henry Gutierrez","Identifique los componentes":"Tuvasta komponendid","de 5 tarjetas madre":"5 emaplaadil","BIOSTAR:":"BIOSTAR:","Promedio":"Keskmine","Voltaje ATX":"ATX-toide","Bateria":"Patarei","PS/2 y Teclado":"PS/2 ja klaviatuur","Sonido":"Heli","Conector Floppy":"Disketipistik","Conector Panel Frontal":"Esipaneeli pistik","Conector IDE":"IDE-pistik","Reg. De Voltaje":"Pingeregul.","Socket A o 462":"Socket A või 462","Conector ATX":"ATX-pistik","Con. ATX12V":"ATX12V-pistik","Wireless LAN":"Juhtmeta LAN"},"r":[["Número (\\d+)","Number $1"],["¡Felicidades (.*?) ?!","Palju õnne, $1!"],["Etiqueta (.+)","Silt {1}"]]},
      fi: {"t":{"Tiempo por etiqueta:":"Aika per tarra:","Tiempo por elemento:":"Aika per kohde:","Tiempo por componente:":"Aika per komponentti:","Tiempo:":"Aika:","Sin tiempo":"Ei rajaa","⏱ Sin tiempo":"⏱ Ei rajaa","⏱ ¡Tiempo agotado!":"⏱ Aika loppui!","▶ Cómo se juega":"▶ Näin pelaat","Tiempo restante para colocar la siguiente etiqueta":"Aikaa jäljellä seuraavan tarran sijoittamiseen","Tiempo restante para localizar el elemento":"Aikaa jäljellä kohteen löytämiseen","Tiempo restante para localizar el componente":"Aikaa jäljellä komponentin löytämiseen","Nivel de tiempo":"Aikataso","Vídeo: cómo se juega":"Video: näin pelaat","Cerrar":"Sulje","Pantalla completa":"Koko näyttö","Siguiente":"Seuraava","Reiniciar":"Aloita alusta","Participante":"Osallistuja","Participante:":"Osallistuja:","Cargando por Favor Espere...":"Ladataan, odota...","Sitio Web diseñado por Henry Gutierrez":"Verkkosivun suunnittelija Henry Gutierrez","Identifique los componentes":"Tunnista komponentit","de 5 tarjetas madre":"5 emolevyltä","BIOSTAR:":"BIOSTAR:","Promedio":"Keskiarvo","Voltaje ATX":"ATX-virta","Bateria":"Paristo","PS/2 y Teclado":"PS/2 ja näppäimistö","Sonido":"Ääni","Conector Floppy":"Levykeliitin","Conector Panel Frontal":"Etupaneelin liitin","Conector IDE":"IDE-liitin","Reg. De Voltaje":"Jännitesääd.","Socket A o 462":"Socket A tai 462","Conector ATX":"ATX-liitin","Con. ATX12V":"ATX12V-liitin","Wireless LAN":"Langaton LAN"},"r":[["Número (\\d+)","Numero $1"],["¡Felicidades (.*?) ?!","Onnittelut, $1!"],["Etiqueta (.+)","Tarra {1}"]]},
      fr: {"t":{"Tiempo por etiqueta:":"Temps par étiquette :","Tiempo por elemento:":"Temps par élément :","Tiempo por componente:":"Temps par composant :","Tiempo:":"Temps :","Sin tiempo":"Sans limite","⏱ Sin tiempo":"⏱ Sans limite","⏱ ¡Tiempo agotado!":"⏱ Temps écoulé !","▶ Cómo se juega":"▶ Comment jouer","Tiempo restante para colocar la siguiente etiqueta":"Temps restant pour placer l'étiquette suivante","Tiempo restante para localizar el elemento":"Temps restant pour trouver l'élément","Tiempo restante para localizar el componente":"Temps restant pour trouver le composant","Nivel de tiempo":"Niveau de temps","Vídeo: cómo se juega":"Vidéo : comment jouer","Cerrar":"Fermer","Pantalla completa":"Plein écran","Siguiente":"Suivant","Reiniciar":"Recommencer","Participante:":"Participant :","Cargando por Favor Espere...":"Chargement, veuillez patienter...","Sitio Web diseñado por Henry Gutierrez":"Site web conçu par Henry Gutierrez","Identifique los componentes":"Identifiez les composants","de 5 tarjetas madre":"de 5 cartes mères","BIOSTAR:":"BIOSTAR :","Promedio":"Moyenne","Voltaje ATX":"Alimentation ATX","Bateria":"Pile","PS/2 y Teclado":"PS/2 et clavier","Sonido":"Son","Conector Floppy":"Connecteur disquette","Conector Panel Frontal":"Connecteur du panneau avant","Conector IDE":"Connecteur IDE","Reg. De Voltaje":"Rég. de tension","Socket A o 462":"Socket A ou 462","Conector ATX":"Connecteur ATX","Con. ATX12V":"Conn. ATX12V","Wireless LAN":"LAN sans fil"},"r":[["Número (\\d+)","Numéro $1"],["¡Felicidades (.*?) ?!","Félicitations, $1 !"],["Etiqueta (.+)","Étiquette {1}"]]},
      ga: {"t":{"Tiempo por etiqueta:":"Am in aghaidh an lipéid:","Tiempo por elemento:":"Am in aghaidh na míre:","Tiempo por componente:":"Am in aghaidh na comhpháirte:","Tiempo:":"Am:","Sin tiempo":"Gan teorainn","⏱ Sin tiempo":"⏱ Gan teorainn","⏱ ¡Tiempo agotado!":"⏱ Tá an t-am istigh!","▶ Cómo se juega":"▶ Conas imirt","Tiempo restante para colocar la siguiente etiqueta":"An t-am atá fágtha chun an chéad lipéad eile a chur","Tiempo restante para localizar el elemento":"An t-am atá fágtha chun an mhír a aimsiú","Tiempo restante para localizar el componente":"An t-am atá fágtha chun an chomhpháirt a aimsiú","Nivel de tiempo":"Leibhéal ama","Vídeo: cómo se juega":"Físeán: conas imirt","Cerrar":"Dún","Pantalla completa":"Lánscáileán","Siguiente":"Ar aghaidh","Reiniciar":"Tosaigh arís","Participante":"Rannpháirtí","Participante:":"Rannpháirtí:","Cargando por Favor Espere...":"Á lódáil, fan go fóill...","Sitio Web diseñado por Henry Gutierrez":"Suíomh gréasáin deartha ag Henry Gutierrez","Identifique los componentes":"Aithin na comhpháirteanna","de 5 tarjetas madre":"ar 5 mháthairchlár","BIOSTAR:":"BIOSTAR:","Promedio":"Meán","Voltaje ATX":"Cumhacht ATX","Bateria":"Ceallra","PS/2 y Teclado":"PS/2 agus méarchlár","Sonido":"Fuaim","Conector Floppy":"Nascóir diosca flapach","Conector Panel Frontal":"Nascóir an phainéil tosaigh","Conector IDE":"Nascóir IDE","Reg. De Voltaje":"Rialtóir voltais","Socket A o 462":"Socket A nó 462","Conector ATX":"Nascóir ATX","Con. ATX12V":"Nasc. ATX12V","Wireless LAN":"LAN gan sreang"},"r":[["Número (\\d+)","Uimhir $1"],["¡Felicidades (.*?) ?!","Comhghairdeas, $1!"],["Etiqueta (.+)","Lipéad {1}"]]},
      hr: {"t":{"Tiempo por etiqueta:":"Vrijeme po oznaci:","Tiempo por elemento:":"Vrijeme po elementu:","Tiempo por componente:":"Vrijeme po komponenti:","Tiempo:":"Vrijeme:","Sin tiempo":"Bez ograničenja","⏱ Sin tiempo":"⏱ Bez ograničenja","⏱ ¡Tiempo agotado!":"⏱ Vrijeme je isteklo!","▶ Cómo se juega":"▶ Kako se igra","Tiempo restante para colocar la siguiente etiqueta":"Preostalo vrijeme za postavljanje sljedeće oznake","Tiempo restante para localizar el elemento":"Preostalo vrijeme za pronalazak elementa","Tiempo restante para localizar el componente":"Preostalo vrijeme za pronalazak komponente","Nivel de tiempo":"Razina vremena","Vídeo: cómo se juega":"Video: kako se igra","Cerrar":"Zatvori","Pantalla completa":"Cijeli zaslon","Siguiente":"Dalje","Reiniciar":"Počni ispočetka","Participante":"Sudionik","Participante:":"Sudionik:","Cargando por Favor Espere...":"Učitavanje, pričekajte...","Sitio Web diseñado por Henry Gutierrez":"Web-stranicu dizajnirao Henry Gutierrez","Identifique los componentes":"Prepoznaj komponente","de 5 tarjetas madre":"5 matičnih ploča","BIOSTAR:":"BIOSTAR:","Promedio":"Prosjek","Voltaje ATX":"ATX napajanje","Bateria":"Baterija","PS/2 y Teclado":"PS/2 i tipkovnica","Sonido":"Zvuk","Conector Floppy":"Disketni priključak","Conector Panel Frontal":"Priključak prednje ploče","Conector IDE":"IDE priključak","Reg. De Voltaje":"Reg. napona","Socket A o 462":"Socket A ili 462","Conector ATX":"ATX priključak","Con. ATX12V":"ATX12V prikl.","Wireless LAN":"Bežični LAN"},"r":[["Número (\\d+)","Broj $1"],["¡Felicidades (.*?) ?!","Čestitamo, $1!"],["Etiqueta (.+)","Oznaka {1}"]]},
      hu: {"t":{"Tiempo por etiqueta:":"Idő címkénként:","Tiempo por elemento:":"Idő elemenként:","Tiempo por componente:":"Idő alkatrészenként:","Tiempo:":"Idő:","Sin tiempo":"Nincs korlát","⏱ Sin tiempo":"⏱ Nincs korlát","⏱ ¡Tiempo agotado!":"⏱ Lejárt az idő!","▶ Cómo se juega":"▶ Így kell játszani","Tiempo restante para colocar la siguiente etiqueta":"Hátralévő idő a következő címke elhelyezésére","Tiempo restante para localizar el elemento":"Hátralévő idő az elem megtalálására","Tiempo restante para localizar el componente":"Hátralévő idő az alkatrész megtalálására","Nivel de tiempo":"Időszint","Vídeo: cómo se juega":"Videó: így kell játszani","Cerrar":"Bezárás","Pantalla completa":"Teljes képernyő","Siguiente":"Tovább","Reiniciar":"Újrakezdés","Participante":"Résztvevő","Participante:":"Résztvevő:","Cargando por Favor Espere...":"Betöltés, kérlek várj...","Sitio Web diseñado por Henry Gutierrez":"A weboldalt Henry Gutierrez tervezte","Identifique los componentes":"Ismerd fel az alkatrészeket","de 5 tarjetas madre":"5 alaplapon","BIOSTAR:":"BIOSTAR:","Promedio":"Átlag","Voltaje ATX":"ATX-táp","Bateria":"Elem","PS/2 y Teclado":"PS/2 és billentyűzet","Sonido":"Hang","Conector Floppy":"Hajlékonylemez-csatlakozó","Conector Panel Frontal":"Előlapi csatlakozó","Conector IDE":"IDE-csatlakozó","Reg. De Voltaje":"Feszültségszab.","Socket A o 462":"Socket A vagy 462","Conector ATX":"ATX-csatlakozó","Con. ATX12V":"ATX12V-csatl.","Wireless LAN":"Vezeték nélküli LAN"},"r":[["Número (\\d+)","$1. szám"],["¡Felicidades (.*?) ?!","Gratulálunk, $1!"],["Etiqueta (.+)","{1} címke"]]},
      it: {"t":{"Tiempo por etiqueta:":"Tempo per etichetta:","Tiempo por elemento:":"Tempo per elemento:","Tiempo por componente:":"Tempo per componente:","Tiempo:":"Tempo:","Sin tiempo":"Senza limite","⏱ Sin tiempo":"⏱ Senza limite","⏱ ¡Tiempo agotado!":"⏱ Tempo scaduto!","▶ Cómo se juega":"▶ Come si gioca","Tiempo restante para colocar la siguiente etiqueta":"Tempo rimasto per collocare la prossima etichetta","Tiempo restante para localizar el elemento":"Tempo rimasto per trovare l'elemento","Tiempo restante para localizar el componente":"Tempo rimasto per trovare il componente","Nivel de tiempo":"Livello di tempo","Vídeo: cómo se juega":"Video: come si gioca","Cerrar":"Chiudi","Pantalla completa":"Schermo intero","Siguiente":"Avanti","Reiniciar":"Ricomincia","Participante":"Partecipante","Participante:":"Partecipante:","Cargando por Favor Espere...":"Caricamento, attendere...","Sitio Web diseñado por Henry Gutierrez":"Sito web progettato da Henry Gutierrez","Identifique los componentes":"Identifica i componenti","de 5 tarjetas madre":"di 5 schede madri","BIOSTAR:":"BIOSTAR:","Promedio":"Media","Voltaje ATX":"Alimentazione ATX","Bateria":"Batteria","PS/2 y Teclado":"PS/2 e tastiera","Sonido":"Audio","Conector Floppy":"Connettore floppy","Conector Panel Frontal":"Connettore del pannello frontale","Conector IDE":"Connettore IDE","Reg. De Voltaje":"Reg. di tensione","Socket A o 462":"Socket A o 462","Conector ATX":"Connettore ATX","Con. ATX12V":"Conn. ATX12V","Wireless LAN":"LAN wireless"},"r":[["Número (\\d+)","Numero $1"],["¡Felicidades (.*?) ?!","Complimenti, $1!"],["Etiqueta (.+)","Etichetta {1}"]]},
      lt: {"t":{"Tiempo por etiqueta:":"Laikas vienai etiketei:","Tiempo por elemento:":"Laikas vienam elementui:","Tiempo por componente:":"Laikas vienam komponentui:","Tiempo:":"Laikas:","Sin tiempo":"Be apribojimo","⏱ Sin tiempo":"⏱ Be apribojimo","⏱ ¡Tiempo agotado!":"⏱ Laikas baigėsi!","▶ Cómo se juega":"▶ Kaip žaisti","Tiempo restante para colocar la siguiente etiqueta":"Likęs laikas kitai etiketei padėti","Tiempo restante para localizar el elemento":"Likęs laikas elementui rasti","Tiempo restante para localizar el componente":"Likęs laikas komponentui rasti","Nivel de tiempo":"Laiko lygis","Vídeo: cómo se juega":"Vaizdo įrašas: kaip žaisti","Cerrar":"Uždaryti","Pantalla completa":"Visas ekranas","Siguiente":"Toliau","Reiniciar":"Pradėti iš naujo","Participante":"Dalyvis","Participante:":"Dalyvis:","Cargando por Favor Espere...":"Įkeliama, palaukite...","Sitio Web diseñado por Henry Gutierrez":"Svetainę sukūrė Henry Gutierrez","Identifique los componentes":"Atpažink komponentus","de 5 tarjetas madre":"5 pagrindinėse plokštėse","BIOSTAR:":"BIOSTAR:","Promedio":"Vidurkis","Voltaje ATX":"ATX maitinimas","Bateria":"Baterija","PS/2 y Teclado":"PS/2 ir klaviatūra","Sonido":"Garsas","Conector Floppy":"Diskelių jungtis","Conector Panel Frontal":"Priekinio skydelio jungtis","Conector IDE":"IDE jungtis","Reg. De Voltaje":"Įtampos reg.","Socket A o 462":"Socket A arba 462","Conector ATX":"ATX jungtis","Con. ATX12V":"ATX12V jungtis","Wireless LAN":"Belaidis LAN"},"r":[["Número (\\d+)","Numeris $1"],["¡Felicidades (.*?) ?!","Sveikiname, $1!"],["Etiqueta (.+)","Etiketė {1}"]]},
      lv: {"t":{"Tiempo por etiqueta:":"Laiks uz etiķeti:","Tiempo por elemento:":"Laiks uz elementu:","Tiempo por componente:":"Laiks uz komponentu:","Tiempo:":"Laiks:","Sin tiempo":"Bez ierobežojuma","⏱ Sin tiempo":"⏱ Bez ierobežojuma","⏱ ¡Tiempo agotado!":"⏱ Laiks beidzies!","▶ Cómo se juega":"▶ Kā spēlēt","Tiempo restante para colocar la siguiente etiqueta":"Atlikušais laiks nākamās etiķetes novietošanai","Tiempo restante para localizar el elemento":"Atlikušais laiks elementa atrašanai","Tiempo restante para localizar el componente":"Atlikušais laiks komponenta atrašanai","Nivel de tiempo":"Laika līmenis","Vídeo: cómo se juega":"Video: kā spēlēt","Cerrar":"Aizvērt","Pantalla completa":"Pilnekrāns","Siguiente":"Tālāk","Reiniciar":"Sākt no jauna","Participante":"Dalībnieks","Participante:":"Dalībnieks:","Cargando por Favor Espere...":"Ielādē, lūdzu, uzgaidiet...","Sitio Web diseñado por Henry Gutierrez":"Vietni izstrādāja Henry Gutierrez","Identifique los componentes":"Atpazīsti komponentus","de 5 tarjetas madre":"5 mātesplatēs","BIOSTAR:":"BIOSTAR:","Promedio":"Vidēji","Voltaje ATX":"ATX barošana","Bateria":"Baterija","PS/2 y Teclado":"PS/2 un tastatūra","Sonido":"Skaņa","Conector Floppy":"Disketes savienotājs","Conector Panel Frontal":"Priekšējā paneļa savienotājs","Conector IDE":"IDE savienotājs","Reg. De Voltaje":"Sprieguma reg.","Socket A o 462":"Socket A vai 462","Conector ATX":"ATX savienotājs","Con. ATX12V":"ATX12V sav.","Wireless LAN":"Bezvadu LAN"},"r":[["Número (\\d+)","Numurs $1"],["¡Felicidades (.*?) ?!","Apsveicam, $1!"],["Etiqueta (.+)","Etiķete {1}"]]},
      mt: {"t":{"Tiempo por etiqueta:":"Ħin għal kull tikketta:","Tiempo por elemento:":"Ħin għal kull element:","Tiempo por componente:":"Ħin għal kull komponent:","Tiempo:":"Ħin:","Sin tiempo":"Bla limitu","⏱ Sin tiempo":"⏱ Bla limitu","⏱ ¡Tiempo agotado!":"⏱ Il-ħin spiċċa!","▶ Cómo se juega":"▶ Kif tilgħab","Tiempo restante para colocar la siguiente etiqueta":"Ħin li fadal biex tpoġġi t-tikketta li jmiss","Tiempo restante para localizar el elemento":"Ħin li fadal biex issib l-element","Tiempo restante para localizar el componente":"Ħin li fadal biex issib il-komponent","Nivel de tiempo":"Livell tal-ħin","Vídeo: cómo se juega":"Vidjo: kif tilgħab","Cerrar":"Agħlaq","Pantalla completa":"Skrin sħiħ","Siguiente":"Li jmiss","Reiniciar":"Erġa' ibda","Participante":"Parteċipant","Participante:":"Parteċipant:","Cargando por Favor Espere...":"Qed jillowdja, stenna...","Sitio Web diseñado por Henry Gutierrez":"Sit web iddisinjat minn Henry Gutierrez","Identifique los componentes":"Identifika l-komponenti","de 5 tarjetas madre":"ta' 5 motherboards","BIOSTAR:":"BIOSTAR:","Promedio":"Medja","Voltaje ATX":"Enerġija ATX","Bateria":"Batterija","PS/2 y Teclado":"PS/2 u tastiera","Sonido":"Ħoss","Conector Floppy":"Konnettur tad-diskett","Conector Panel Frontal":"Konnettur tal-pannell ta' quddiem","Conector IDE":"Konnettur IDE","Reg. De Voltaje":"Reg. tal-vultaġġ","Socket A o 462":"Socket A jew 462","Conector ATX":"Konnettur ATX","Con. ATX12V":"Konn. ATX12V","Wireless LAN":"LAN mingħajr fili"},"r":[["Número (\\d+)","Numru $1"],["¡Felicidades (.*?) ?!","Prosit, $1!"],["Etiqueta (.+)","Tikketta {1}"]]},
      nl: {"t":{"Tiempo por etiqueta:":"Tijd per label:","Tiempo por elemento:":"Tijd per element:","Tiempo por componente:":"Tijd per component:","Tiempo:":"Tijd:","Sin tiempo":"Geen limiet","⏱ Sin tiempo":"⏱ Geen limiet","⏱ ¡Tiempo agotado!":"⏱ De tijd is om!","▶ Cómo se juega":"▶ Zo speel je","Tiempo restante para colocar la siguiente etiqueta":"Resterende tijd om het volgende label te plaatsen","Tiempo restante para localizar el elemento":"Resterende tijd om het element te vinden","Tiempo restante para localizar el componente":"Resterende tijd om het component te vinden","Nivel de tiempo":"Tijdsniveau","Vídeo: cómo se juega":"Video: zo speel je","Cerrar":"Sluiten","Pantalla completa":"Volledig scherm","Siguiente":"Volgende","Reiniciar":"Opnieuw beginnen","Participante":"Deelnemer","Participante:":"Deelnemer:","Cargando por Favor Espere...":"Laden, even geduld...","Sitio Web diseñado por Henry Gutierrez":"Website ontworpen door Henry Gutierrez","Identifique los componentes":"Herken de componenten","de 5 tarjetas madre":"van 5 moederborden","BIOSTAR:":"BIOSTAR:","Promedio":"Gemiddelde","Voltaje ATX":"ATX-voeding","Bateria":"Batterij","PS/2 y Teclado":"PS/2 en toetsenbord","Sonido":"Geluid","Conector Floppy":"Diskette-aansluiting","Conector Panel Frontal":"Aansluiting voorpaneel","Conector IDE":"IDE-aansluiting","Reg. De Voltaje":"Spanningsreg.","Socket A o 462":"Socket A of 462","Conector ATX":"ATX-aansluiting","Con. ATX12V":"ATX12V-aansl.","Wireless LAN":"Draadloos LAN"},"r":[["Número (\\d+)","Nummer $1"],["¡Felicidades (.*?) ?!","Gefeliciteerd, $1!"],["Etiqueta (.+)","Label {1}"]]},
      pl: {"t":{"Tiempo por etiqueta:":"Czas na etykietę:","Tiempo por elemento:":"Czas na element:","Tiempo por componente:":"Czas na podzespół:","Tiempo:":"Czas:","Sin tiempo":"Bez limitu","⏱ Sin tiempo":"⏱ Bez limitu","⏱ ¡Tiempo agotado!":"⏱ Koniec czasu!","▶ Cómo se juega":"▶ Jak grać","Tiempo restante para colocar la siguiente etiqueta":"Czas pozostały na umieszczenie następnej etykiety","Tiempo restante para localizar el elemento":"Czas pozostały na znalezienie elementu","Tiempo restante para localizar el componente":"Czas pozostały na znalezienie podzespołu","Nivel de tiempo":"Poziom czasu","Vídeo: cómo se juega":"Wideo: jak grać","Cerrar":"Zamknij","Pantalla completa":"Pełny ekran","Siguiente":"Dalej","Reiniciar":"Zacznij od nowa","Participante":"Uczestnik","Participante:":"Uczestnik:","Cargando por Favor Espere...":"Ładowanie, proszę czekać...","Sitio Web diseñado por Henry Gutierrez":"Strona zaprojektowana przez Henry'ego Gutierreza","Identifique los componentes":"Rozpoznaj podzespoły","de 5 tarjetas madre":"5 płyt głównych","BIOSTAR:":"BIOSTAR:","Promedio":"Średnia","Voltaje ATX":"Zasilanie ATX","Bateria":"Bateria","PS/2 y Teclado":"PS/2 i klawiatura","Sonido":"Dźwięk","Conector Floppy":"Złącze dyskietek","Conector Panel Frontal":"Złącze panelu przedniego","Conector IDE":"Złącze IDE","Reg. De Voltaje":"Reg. napięcia","Socket A o 462":"Socket A lub 462","Conector ATX":"Złącze ATX","Con. ATX12V":"Złącze ATX12V","Wireless LAN":"Bezprzewodowa sieć LAN"},"r":[["Número (\\d+)","Numer $1"],["¡Felicidades (.*?) ?!","Gratulacje, $1!"],["Etiqueta (.+)","Etykieta {1}"]]},
      pt: {"t":{"Tiempo por etiqueta:":"Tempo por etiqueta:","Tiempo por elemento:":"Tempo por elemento:","Tiempo por componente:":"Tempo por componente:","Tiempo:":"Tempo:","Sin tiempo":"Sem limite","⏱ Sin tiempo":"⏱ Sem limite","⏱ ¡Tiempo agotado!":"⏱ O tempo acabou!","▶ Cómo se juega":"▶ Como se joga","Tiempo restante para colocar la siguiente etiqueta":"Tempo restante para colocar a etiqueta seguinte","Tiempo restante para localizar el elemento":"Tempo restante para encontrar o elemento","Tiempo restante para localizar el componente":"Tempo restante para encontrar o componente","Nivel de tiempo":"Nível de tempo","Vídeo: cómo se juega":"Vídeo: como se joga","Cerrar":"Fechar","Pantalla completa":"Ecrã inteiro","Siguiente":"Seguinte","Reiniciar":"Recomeçar","Participante":"Participante","Participante:":"Participante:","Cargando por Favor Espere...":"A carregar, aguarde...","Sitio Web diseñado por Henry Gutierrez":"Sítio web criado por Henry Gutierrez","Identifique los componentes":"Identifique os componentes","de 5 tarjetas madre":"de 5 placas-mãe","BIOSTAR:":"BIOSTAR:","Promedio":"Média","Voltaje ATX":"Alimentação ATX","Bateria":"Bateria","PS/2 y Teclado":"PS/2 e teclado","Sonido":"Som","Conector Floppy":"Conector de disquetes","Conector Panel Frontal":"Conector do painel frontal","Conector IDE":"Conector IDE","Reg. De Voltaje":"Reg. de tensão","Socket A o 462":"Socket A ou 462","Conector ATX":"Conector ATX","Con. ATX12V":"Con. ATX12V","Wireless LAN":"LAN sem fios"},"r":[["Número (\\d+)","Número $1"],["¡Felicidades (.*?) ?!","Parabéns, $1!"],["Etiqueta (.+)","Etiqueta {1}"]]},
      ro: {"t":{"Tiempo por etiqueta:":"Timp per etichetă:","Tiempo por elemento:":"Timp per element:","Tiempo por componente:":"Timp per componentă:","Tiempo:":"Timp:","Sin tiempo":"Fără limită","⏱ Sin tiempo":"⏱ Fără limită","⏱ ¡Tiempo agotado!":"⏱ Timpul a expirat!","▶ Cómo se juega":"▶ Cum se joacă","Tiempo restante para colocar la siguiente etiqueta":"Timp rămas pentru a plasa următoarea etichetă","Tiempo restante para localizar el elemento":"Timp rămas pentru a găsi elementul","Tiempo restante para localizar el componente":"Timp rămas pentru a găsi componenta","Nivel de tiempo":"Nivel de timp","Vídeo: cómo se juega":"Video: cum se joacă","Cerrar":"Închide","Pantalla completa":"Ecran complet","Siguiente":"Înainte","Reiniciar":"Începe din nou","Cargando por Favor Espere...":"Se încarcă, așteptați...","Sitio Web diseñado por Henry Gutierrez":"Site web realizat de Henry Gutierrez","Identifique los componentes":"Identifică componentele","de 5 tarjetas madre":"a 5 plăci de bază","BIOSTAR:":"BIOSTAR:","Promedio":"Medie","Voltaje ATX":"Alimentare ATX","Bateria":"Baterie","PS/2 y Teclado":"PS/2 și tastatură","Sonido":"Sunet","Conector Floppy":"Conector dischetă","Conector Panel Frontal":"Conector panou frontal","Conector IDE":"Conector IDE","Reg. De Voltaje":"Reg. tensiune","Socket A o 462":"Socket A sau 462","Conector ATX":"Conector ATX","Con. ATX12V":"Con. ATX12V","Wireless LAN":"LAN wireless"},"r":[["Número (\\d+)","Numărul $1"],["¡Felicidades (.*?) ?!","Felicitări, $1!"],["Etiqueta (.+)","Eticheta {1}"]]},
      sk: {"t":{"Tiempo por etiqueta:":"Čas na štítok:","Tiempo por elemento:":"Čas na prvok:","Tiempo por componente:":"Čas na súčiastku:","Tiempo:":"Čas:","Sin tiempo":"Bez limitu","⏱ Sin tiempo":"⏱ Bez limitu","⏱ ¡Tiempo agotado!":"⏱ Čas vypršal!","▶ Cómo se juega":"▶ Ako hrať","Tiempo restante para colocar la siguiente etiqueta":"Zostávajúci čas na umiestnenie ďalšieho štítka","Tiempo restante para localizar el elemento":"Zostávajúci čas na nájdenie prvku","Tiempo restante para localizar el componente":"Zostávajúci čas na nájdenie súčiastky","Nivel de tiempo":"Úroveň času","Vídeo: cómo se juega":"Video: ako hrať","Cerrar":"Zavrieť","Pantalla completa":"Celá obrazovka","Siguiente":"Ďalej","Reiniciar":"Začať znova","Participante":"Účastník","Participante:":"Účastník:","Cargando por Favor Espere...":"Načítava sa, čakajte...","Sitio Web diseñado por Henry Gutierrez":"Web navrhol Henry Gutierrez","Identifique los componentes":"Rozpoznaj súčiastky","de 5 tarjetas madre":"5 základných dosiek","BIOSTAR:":"BIOSTAR:","Promedio":"Priemer","Voltaje ATX":"Napájanie ATX","Bateria":"Batéria","PS/2 y Teclado":"PS/2 a klávesnica","Sonido":"Zvuk","Conector Floppy":"Disketový konektor","Conector Panel Frontal":"Konektor predného panela","Conector IDE":"Konektor IDE","Reg. De Voltaje":"Reg. napätia","Socket A o 462":"Socket A alebo 462","Conector ATX":"Konektor ATX","Con. ATX12V":"Konektor ATX12V","Wireless LAN":"Bezdrôtová sieť LAN"},"r":[["Número (\\d+)","Číslo $1"],["¡Felicidades (.*?) ?!","Gratulujeme, $1!"],["Etiqueta (.+)","Štítok {1}"]]},
      sl: {"t":{"Tiempo por etiqueta:":"Čas na oznako:","Tiempo por elemento:":"Čas na element:","Tiempo por componente:":"Čas na komponento:","Tiempo:":"Čas:","Sin tiempo":"Brez omejitve","⏱ Sin tiempo":"⏱ Brez omejitve","⏱ ¡Tiempo agotado!":"⏱ Čas je potekel!","▶ Cómo se juega":"▶ Kako igrati","Tiempo restante para colocar la siguiente etiqueta":"Preostali čas za postavitev naslednje oznake","Tiempo restante para localizar el elemento":"Preostali čas za iskanje elementa","Tiempo restante para localizar el componente":"Preostali čas za iskanje komponente","Nivel de tiempo":"Raven časa","Vídeo: cómo se juega":"Video: kako igrati","Cerrar":"Zapri","Pantalla completa":"Celozaslonski način","Siguiente":"Naprej","Reiniciar":"Začni znova","Participante":"Udeleženec","Participante:":"Udeleženec:","Cargando por Favor Espere...":"Nalaganje, počakajte...","Sitio Web diseñado por Henry Gutierrez":"Spletno stran je oblikoval Henry Gutierrez","Identifique los componentes":"Prepoznaj komponente","de 5 tarjetas madre":"5 matičnih plošč","BIOSTAR:":"BIOSTAR:","Promedio":"Povprečje","Voltaje ATX":"Napajanje ATX","Bateria":"Baterija","PS/2 y Teclado":"PS/2 in tipkovnica","Sonido":"Zvok","Conector Floppy":"Disketni priključek","Conector Panel Frontal":"Priključek sprednje plošče","Conector IDE":"Priključek IDE","Reg. De Voltaje":"Reg. napetosti","Socket A o 462":"Socket A ali 462","Conector ATX":"Priključek ATX","Con. ATX12V":"Prikl. ATX12V","Wireless LAN":"Brezžični LAN"},"r":[["Número (\\d+)","Številka $1"],["¡Felicidades (.*?) ?!","Čestitke, $1!"],["Etiqueta (.+)","Oznaka {1}"]]},
      sv: {"t":{"Tiempo por etiqueta:":"Tid per etikett:","Tiempo por elemento:":"Tid per element:","Tiempo por componente:":"Tid per komponent:","Tiempo:":"Tid:","Sin tiempo":"Ingen gräns","⏱ Sin tiempo":"⏱ Ingen gräns","⏱ ¡Tiempo agotado!":"⏱ Tiden är ute!","▶ Cómo se juega":"▶ Så spelar du","Tiempo restante para colocar la siguiente etiqueta":"Tid kvar att placera nästa etikett","Tiempo restante para localizar el elemento":"Tid kvar att hitta elementet","Tiempo restante para localizar el componente":"Tid kvar att hitta komponenten","Nivel de tiempo":"Tidsnivå","Vídeo: cómo se juega":"Video: så spelar du","Cerrar":"Stäng","Pantalla completa":"Helskärm","Siguiente":"Nästa","Reiniciar":"Börja om","Participante":"Deltagare","Participante:":"Deltagare:","Cargando por Favor Espere...":"Laddar, vänta...","Sitio Web diseñado por Henry Gutierrez":"Webbplats skapad av Henry Gutierrez","Identifique los componentes":"Identifiera komponenterna","de 5 tarjetas madre":"på 5 moderkort","BIOSTAR:":"BIOSTAR:","Promedio":"Medel","Voltaje ATX":"ATX-ström","Bateria":"Batteri","PS/2 y Teclado":"PS/2 och tangentbord","Sonido":"Ljud","Conector Floppy":"Diskettkontakt","Conector Panel Frontal":"Frontpanelskontakt","Conector IDE":"IDE-kontakt","Reg. De Voltaje":"Spänningsreg.","Socket A o 462":"Socket A eller 462","Conector ATX":"ATX-kontakt","Con. ATX12V":"ATX12V-kont.","Wireless LAN":"Trådlöst LAN"},"r":[["Número (\\d+)","Nummer $1"],["¡Felicidades (.*?) ?!","Grattis, $1!"],["Etiqueta (.+)","Etikett {1}"]]}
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
  // Cada tarjeta: casillas (X, Y, texto) tal y como están en los fotogramas 3-7 del SWF.
  // sx/sy = escala de las casillas en ese fotograma; listX = columna donde se apilan las etiquetas.
  const BOARDS = [
    { name: 'P4TSG PRO', svg: 'board1.svg', sx: 1.1592407, sy: 0.7371216, listX: 10, total: 18,
      title: { t: 'BIOSTAR P4TSG PRO', x: 101.95, y: 36.6, size: 28, cls: 'sans' },
      X: [105,190,305,420,370,340,170,385,250,270,225,466,400,580,330,530,510,110],
      Y: [130,160,175,340,125,410,375,195,345,280,260,68,80,65,65,410,170,420],
      T: ['CNR','PCI','AGP','DDRAM','Voltaje ATX','IDE','RAID','Chipset-MCH','Chipset-ICH','Bateria','BIOS','LPT1','USB','PS/2 y Teclado','Sonido','Conector Floppy','Socket 478','Conector Panel Frontal'] },
    { name: 'M7VKF', svg: 'board2.svg', sx: 1.1592407, sy: 0.7371216, listX: 10, total: 18,
      title: { t: 'BIOSTAR M7VKF', x: 101.95, y: 42.5, size: 35, cls: 'serif' },
      X: [350,565,250,400,165,330,430,175,130,470,280,385,250,450,410,510,585,585],
      Y: [180,400,380,205,100,425,385,350,230,75,315,75,180,130,315,235,75,110],
      T: ['AGP','Bateria','BIOS','Chipset','CNR','Conector Floppy','Conector IDE','Conector Panel Frontal','ISA','LPT1','ICH','MIDI','PCI','Reg. De Voltaje','SDRAM','Socket A o 462','PS/2 y Teclado','Voltaje ATX'] },
    { name: 'M6TSU', svg: 'board3.svg', sx: 1.2999878, sy: 0.8226776, listX: 5, total: 18,
      title: { t: 'BIOSTAR M6TSU', x: 102.1, y: 43.45, size: 36, cls: 'serif' },
      X: [85,165,320,370,470,579,395,395,520,435,579,300,425,155,110,85,235,475],
      Y: [130,200,220,80,80,80,175,245,220,315,385,395,360,370,415,305,365,400],
      T: ['AMR','PCI','AGP','MIDI','LPT1','PS/2 y Teclado','BIOS','Chipset','Socket 370','SDRAM','Conector ATX','IDE','Conector Floppy','RAID','Bateria','Conector Panel Frontal','ICH','Clear CMOS'] },
    // En el SWF esta tarjeta usa total = 17: la 18.ª casilla definida (PS/2 y Teclado) nunca se crea.
    { name: 'M7TDR', svg: 'board4.svg', sx: 1.3688965, sy: 0.86634827, listX: 10, total: 17,
      title: { t: 'BIOSTAR M7TDR', x: 101.95, y: 42.5, size: 35, cls: 'serif' },
      X: [340,100,525,110,395,400,355,190,115,275,275,465,380,225,500,455,505,580],
      Y: [185,110,415,270,225,410,130,340,345,290,345,65,65,170,115,345,210,80],
      T: ['AGP','AMR','Bateria','BIOS','Chipset','Conector ATX','Con. ATX12V','Conector Floppy','Conector Panel Frontal','ICH','IDE','LPT1','MIDI','PCI','Reg. De Voltaje','SDRAM','Socket 423','PS/2 y Teclado'] },
    { name: 'P4TSE PRO', svg: 'board5.svg', sx: 1.3570862, sy: 0.85816956, listX: 10, total: 18,
      title: { t: 'BIOSTAR P4TSE PRO', x: 101.95, y: 42, size: 35, cls: 'serif' },
      X: [105,190,305,420,370,340,110,385,250,270,225,466,400,580,330,530,510,110],
      Y: [130,160,175,340,125,410,60,195,345,280,260,68,80,65,65,410,170,420],
      T: ['CNR','PCI','AGP','DDRAM','Voltaje ATX','IDE','Wireless LAN','Chipset-MCH','Chipset-ICH','Bateria','BIOS','LPT1','USB','PS/2 y Teclado','Sonido','Conector Floppy','Socket 478','Conector Panel Frontal'] },
  ];

  const LABEL_W = 79.45, LABEL_H = 23.15;          // tamaño del clip «boton»
  const SNAP_W = 70, SNAP_H = 20;                  // zona de imantado (px) de cada casilla
  const LIST_Y = 20;                               // y de la primera etiqueta
  // límites del clip «objeto» respecto a su origen (antes de escalar)
  const MK = { l: -2.35, r: 46.8, t: -2.7, b: 25.45, w: 49.15, h: 28.15 };

  const ASSETS = ['bg.svg','logo.svg','btn.svg','marker.svg','intro-panel.svg','results-panel.svg',
                  ...BOARDS.map(b => b.svg)].map(f => 'assets/' + f);

  /* ------------------------------------------------------------------ utilidades */
  const $ = s => document.querySelector(s);
  const stage = $('#stage'), screen = $('#screen');
  const NS = 'http://www.w3.org/2000/svg';
  let k = 1;                                       // escala escenario → pantalla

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

  function img(src, x, y, w, h) {
    return el('img', { src: 'assets/' + src, alt: '', draggable: 'false', style: px({ left: x, top: y, width: w, height: h }) });
  }

  // capa SVG a pantalla completa con textos posicionados por línea base
  function textLayer(items) {
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'layer');
    svg.setAttribute('viewBox', '0 0 640 480');
    svg.setAttribute('aria-hidden', 'false');
    svg.style.pointerEvents = 'none';
    for (const it of items) {
      const t = document.createElementNS(NS, 'text');
      t.setAttribute('x', it.x); t.setAttribute('y', it.y);
      t.setAttribute('font-size', it.size); t.setAttribute('fill', it.fill);
      t.setAttribute('class', it.cls || 'sans');
      if (it.anchor) t.setAttribute('text-anchor', it.anchor);
      t.textContent = it.t;
      svg.append(t);
    }
    return svg;
  }

  function nextButton(text, scale, cx, onClick) {
    const w = 205.9 * scale, h = 40 * scale;
    const b = el('button', { class: 'nbtn', type: 'button', style: px({ left: 485, top: 440, width: 200 * scale, height: h }), onclick: onClick },
      el('img', { src: 'assets/btn.svg', alt: '', draggable: 'false', style: px({ width: w, height: h }) }),
      el('span', { style: px({ left: cx - 485 - 60, width: 120, top: 3.5, lineHeight: '19px' }) }, text));
    return b;
  }

  const ding = new Audio('assets/ding.mp3');
  ding.preload = 'auto';
  let flashTimer = 0;
  function acierto() {
    try { ding.currentTime = 0; const p = ding.play(); if (p) p.catch(() => {}); } catch (_) {}
    const f = $('#flash'); f.hidden = false;
    clearTimeout(flashTimer); flashTimer = setTimeout(() => { f.hidden = true; }, 333);
  }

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
    const done = progress ?? 0;
    const bar = el('div', { class: 'bar' });
    const fill = Math.max(0, Math.min(1, done)) * 118;
    bar.innerHTML = `<svg width="121" height="17" viewBox="-.5 -.5 121 17"><rect x="0" y="0" width="120" height="16" fill="#0066cc" stroke="#990000"/><rect x="1" y="1" width="${fill}" height="15" fill="#003366" stroke="#ffcc00"/></svg>`;
    screen.replaceChildren(
      textLayer([{ t: 'Cargando por Favor Espere...', x: 45.2, y: 82.8 + 21, size: 25, fill: '#000066', cls: 'verd' }]),
      bar);
    bar.firstChild.style.overflow = 'visible';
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
    const lines = ['Identifique los componentes', 'de 5 tarjetas madre', 'BIOSTAR:'];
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
    // enfocar sin provocar saltos de escala en móviles
    setTimeout(() => input.focus({ preventScroll: true }), 0);
  }

  function showBoard(idx) {
    chrome(true);
    state.boardIdx = idx;
    const B = BOARDS[idx], n = B.total;
    const sx = B.sx, sy = B.sy;

    const layer = el('div', { class: 'layer', style: { overflow: 'hidden' } });
    layer.append(img(B.svg, 0, 0, 640, 480));

    // casillas (clip «objeto» duplicado n veces)
    const boxes = [];
    for (let i = 0; i < n; i++) {
      const X = B.X[i], Y = B.Y[i];
      boxes.push({ l: X + MK.l * sx, r: X + MK.r * sx, t: Y + MK.t * sy, b: Y + MK.b * sy });
      const m = img('marker.svg', X + MK.l * sx, Y + MK.t * sy, MK.w * sx, MK.h * sy);
      m.className = 'marker';
      layer.append(m);
    }

    layer.append(textLayer([{ t: B.title.t, x: B.title.x, y: B.title.y, size: B.title.size, fill: '#00006b', cls: B.title.cls }]));

    // etiquetas (clip «boton» duplicado n veces)
    let zTop = 10;
    const pos = [];                                  // posición actual de cada etiqueta
    const labels = [];
    for (let i = 0; i < n; i++) {
      pos[i] = { x: B.listX, y: LIST_Y + i * LABEL_H };
      const lab = el('div', { class: 'label', 'data-i': i, role: 'button', 'aria-label': 'Etiqueta ' + B.T[i], style: px({ left: pos[i].x, top: pos[i].y }) },
        el('img', { src: 'assets/btn.svg', alt: '', draggable: 'false' }),
        el('b', {}, B.T[i].replace(/\s+/g, ' ')));
      labels.push(lab);
      layer.append(lab);
      attachDrag(lab, i);
    }

    const labelBox = i => ({ l: pos[i].x, r: pos[i].x + LABEL_W, t: pos[i].y, b: pos[i].y + LABEL_H });
    const overlap = (a, b) => a.l < b.r && a.r > b.l && a.t < b.b && a.b > b.t;
    const acierta = i => overlap(labelBox(i), boxes[i]);
    const setPos = (i, x, y) => { pos[i] = { x, y }; labels[i].style.left = x + 'px'; labels[i].style.top = y + 'px'; };

    function attachDrag(lab, i) {
      let drag = null;
      lab.addEventListener('pointerdown', e => {
        if (e.button > 0) return;
        if (sel >= 0 && sel !== i && colocadas.has(i)) return;   // con otra seleccionada, el clic atraviesa a la casilla
        e.preventDefault();
        lab.setPointerCapture(e.pointerId);
        const p = toStage(e);
        drag = { dx: p.x - pos[i].x, dy: p.y - pos[i].y, ox: pos[i].x, oy: pos[i].y, id: e.pointerId };
        lab.classList.add('drag');
        lab.style.zIndex = ++zTop;                   // traer al frente (sin mover el nodo: perdería la captura)
      });
      lab.addEventListener('pointermove', e => {
        if (!drag || e.pointerId !== drag.id) return;
        const p = toStage(e);
        setPos(i, p.x - drag.dx, p.y - drag.dy);
      });
      const end = (e, cancel) => {
        if (!drag || e.pointerId !== drag.id) return;
        const d = drag; drag = null;
        lab.classList.remove('drag');
        if (cancel) { setPos(i, d.ox, d.oy); return; }
        const pf = toStage(e);
        if (Math.hypot(pf.x - (d.ox + d.dx), pf.y - (d.oy + d.dy)) < 4) {   // (2) un clic: selecciona; luego se pulsa la casilla
          setPos(i, d.ox, d.oy);
          seleccionar(sel === i ? -1 : i);
          return;
        }
        if (sel === i) seleccionar(-1);
        soltar(i, toStage(e), d.ox, d.oy);
      };
      lab.addEventListener('pointerup', e => end(e, false));
      lab.addEventListener('pointercancel', e => end(e, true));
    }

    // coloca la etiqueta i en la casilla que hay bajo el punto p; si no hay casilla vuelve a (ox, oy)
    function soltar(i, p, ox, oy) {
      let hit = -1;
      for (let j = 0; j < n; j++) {
        if (p.x >= B.X[j] && p.x <= B.X[j] + SNAP_W && p.y >= B.Y[j] && p.y <= B.Y[j] + SNAP_H) { hit = j; break; }
      }
      if (hit >= 0) setPos(i, B.X[hit], B.Y[hit] - 3);
      else if (ox != null) setPos(i, ox, oy);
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
      if (sel >= 0) labels[sel].classList.remove('dbl-sel');
      sel = i;
      if (sel >= 0) { labels[sel].classList.add('dbl-sel'); labels[sel].style.zIndex = ++zTop; }
    }
    layer.addEventListener('click', e => {
      const sobre = e.target.closest('.label');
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
    if (window.__biostar) window.__biostar.board = { B, pos, boxes, setPos, acierta };
  }

  function showResults() {
    TIEMPO.parar();
    chrome(true);
    const r = state.scores.map(Math.round);
    const avg = Math.round(state.scores.reduce((a, b) => a + b, 0) / 5);
    const names = BOARDS.map(b => b.name).concat('Promedio');
    const base = [136.55, 177.55, 218.55, 258.55, 299.55, 381.55];
    const items = names.map((t, i) => ({ t, x: 134.1, y: base[i], size: 35, fill: '#00ff00', cls: 'serif' }));
    // campos de nota (alineados a la derecha), posiciones de los campos de texto del SWF
    const right = [496.6, 495.65, 495.6, 493.6, 492.6], ty = [99.9, 144.05, 184.05, 225.05, 268.05];
    r.forEach((v, i) => items.push({ t: String(v), x: right[i], y: ty[i] + 31.2, size: 35, fill: '#00ff00', cls: 'serif', anchor: 'end' }));
    items.push({ t: String(avg), x: 411.55, y: 341.75 + 35.6, size: 40, fill: '#00ff00', cls: 'serif', anchor: 'middle' });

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

  // evitar el menú contextual / gestos de arrastre del navegador sobre el escenario
  // el clic derecho se bloquea en toda la página (ver «AÑADIDOS 2026»)
  stage.addEventListener('dragstart', e => e.preventDefault());

  // precarga (equivale al «preloader» del fotograma 1)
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

  window.__biostar = { state, BOARDS, showBoard, showIntro, showResults };
  preload().then(showIntro);
})();
