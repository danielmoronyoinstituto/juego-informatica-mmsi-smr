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

  const $ = s => document.querySelector(s);
  const stage = $('#stage'), screen = $('#screen');

  /* ---------- Idiomas (ES / VA / EN) ---------- */
  const I18N = {
    es: {
      title: 'Tarjetas SD', tag: 'Test Interactivo',
      h2: 'Identificación de las partes de una tarjeta SD',
      desc: 'La tarjeta 1 es un ejemplo resuelto: estúdialo y practica con él. Después arrastra cada etiqueta a su sitio en las tarjetas 2, 3 y 4, que son las que puntúan.',
      example: 'Ejemplo resuelto', toSolve: 'Para resolver',
      pname: 'Nombre del participante', ph: 'Escribe tu nombre...',
      start: 'Comenzar', next: 'Siguiente', results: 'Ver resultados', restart: 'Reinicia',
      practice: 'Practicar ejemplo', solution: 'Ver solución', card: 'Tarjeta',
      exBadge: 'Ejemplo', resTitle: 'Resultados finales', resOf: 'Resultados de ', resTest: 'Resultados de la prueba',
      avg: 'Promedio global', eval: 'Evaluación',
      tiers: ['Excelente · Experto en tarjetas SD', 'Notable · Buen conocimiento', 'Aprobado · Requiere práctica', 'Repaso recomendado'],
      practiceNote: 'Modo práctica: no puntúa',
      names: {
        model: 'Marca y modelo', bus: 'Interfaz del bus', cls: 'Clase de velocidad', uhs: 'Clase de velocidad UHS',
        lock: 'Pestaña de bloqueo', max: 'Velocidad máxima', cap: 'Capacidad', code: 'Código de capacidad'
      },
      bus: { I: 'UHS-I: bus de hasta 104 MB/s', II: 'UHS-II: bus de hasta 312 MB/s' },
      cls: '10 MB/s mínimos: graba vídeo Full HD (1080p) o inferior',
      uhs: 'Escritura secuencial mínima de 30 MB/s (vídeo 4K)',
      lock: 'Protege los datos contra la escritura y el borrado',
      max: v => `Velocidad máxima de lectura: ${v}`,
      cap: v => `Memoria máxima de almacenamiento: ${v}`,
      code: 'SDXC: siglas de capacidad entre 32 GB y 2 TB (SDHC ≤ 32 GB, SDUC ≤ 128 TB)'
    },
    va: {
      title: 'Targetes SD', tag: 'Test Interactiu',
      h2: 'Identificació de les parts d\'una targeta SD',
      desc: 'La targeta 1 és un exemple resolt: estudia\'l i practica amb ell. Després arrossega cada etiqueta al seu lloc en les targetes 2, 3 i 4, que són les que puntuen.',
      example: 'Exemple resolt', toSolve: 'Per resoldre',
      pname: 'Nom del participant', ph: 'Escriu el teu nom...',
      start: 'Comença', next: 'Següent', results: 'Mostra els resultats', restart: 'Reinicia',
      practice: 'Practica amb l\'exemple', solution: 'Mostra la solució', card: 'Targeta',
      exBadge: 'Exemple', resTitle: 'Resultats finals', resOf: 'Resultats de ', resTest: 'Resultats de la prova',
      avg: 'Mitjana global', eval: 'Avaluació',
      tiers: ['Excel·lent · Expert en targetes SD', 'Notable · Bon coneixement', 'Aprovat · Cal practicar', 'Repàs recomanat'],
      practiceNote: 'Mode pràctica: no puntua',
      names: {
        model: 'Marca i model', bus: 'Interfície del bus', cls: 'Classe de velocitat', uhs: 'Classe de velocitat UHS',
        lock: 'Pestanya de bloqueig', max: 'Velocitat màxima', cap: 'Capacitat', code: 'Codi de capacitat'
      },
      bus: { I: 'UHS-I: bus de fins a 104 MB/s', II: 'UHS-II: bus de fins a 312 MB/s' },
      cls: '10 MB/s mínims: grava vídeo Full HD (1080p) o inferior',
      uhs: 'Escriptura seqüencial mínima de 30 MB/s (vídeo 4K)',
      lock: 'Protegix les dades contra l\'escriptura i l\'esborrat',
      max: v => `Velocitat màxima de lectura: ${v}`,
      cap: v => `Memòria màxima d'emmagatzematge: ${v}`,
      code: 'SDXC: sigles de capacitat entre 32 GB i 2 TB (SDHC ≤ 32 GB, SDUC ≤ 128 TB)'
    },
    en: {
      title: 'SD Cards', tag: 'Interactive Test',
      h2: 'Identify the parts of an SD card',
      desc: 'Card 1 is a solved example: study it and practise with it. Then drag each label to its place on cards 2, 3 and 4, which are the ones that count.',
      example: 'Solved example', toSolve: 'To solve',
      pname: 'Participant name', ph: 'Type your name...',
      start: 'Start', next: 'Next', results: 'See results', restart: 'Restart',
      practice: 'Practise example', solution: 'Show solution', card: 'Card',
      exBadge: 'Example', resTitle: 'Final results', resOf: 'Results for ', resTest: 'Test results',
      avg: 'Overall average', eval: 'Assessment',
      tiers: ['Excellent · SD card expert', 'Very good · Solid knowledge', 'Pass · Needs practice', 'Review recommended'],
      practiceNote: 'Practice mode: not scored',
      names: {
        model: 'Brand and model', bus: 'Bus interface', cls: 'Speed class', uhs: 'UHS speed class',
        lock: 'Lock switch', max: 'Maximum speed', cap: 'Capacity', code: 'Capacity code'
      },
      bus: { I: 'UHS-I: bus up to 104 MB/s', II: 'UHS-II: bus up to 312 MB/s' },
      cls: '10 MB/s minimum: records Full HD (1080p) video or lower',
      uhs: 'Minimum sequential write of 30 MB/s (4K video)',
      lock: 'Protects the data from being written or erased',
      max: v => `Maximum read speed: ${v}`,
      cap: v => `Maximum storage capacity: ${v}`,
      code: 'SDXC: capacity code for 32 GB to 2 TB (SDHC ≤ 32 GB, SDUC ≤ 128 TB)'
    },
    bg: {"title":"SD карти","tag":"Интерактивен тест","h2":"Разпознай частите на SD карта","desc":"Карта 1 е решен пример: проучи я и се упражнявай с нея. След това плъзни всеки етикет на мястото му върху карти 2, 3 и 4, които се оценяват.","example":"Решен пример","toSolve":"За решаване","pname":"Име на участника","ph":"Напиши името си...","start":"Започни","next":"Напред","results":"Виж резултатите","restart":"Започни отначало","practice":"Упражнявай се с примера","solution":"Покажи решението","card":"Карта","exBadge":"Пример","resTitle":"Крайни резултати","resOf":"Резултати на ","resTest":"Резултати от теста","avg":"Обща средна оценка","eval":"Оценка","tiers":["Отличен · Експерт по SD карти","Много добър · Добри знания","Среден · Нужна е практика","Препоръчва се преговор"],"practiceNote":"Режим упражнение: не се оценява","names":{"model":"Марка и модел","bus":"Интерфейс на шината","cls":"Клас на скорост","uhs":"Клас на скорост UHS","lock":"Превключвател за защита от запис","max":"Максимална скорост","cap":"Капацитет","code":"Код на капацитета"},"bus":{"I":"UHS-I: шина до 104 MB/s","II":"UHS-II: шина до 312 MB/s"},"cls":"Минимум 10 MB/s: записва Full HD видео (1080p) или по-ниско","uhs":"Минимален последователен запис 30 MB/s (4K видео)","lock":"Пази данните от запис и изтриване","code":"SDXC: код на капацитет от 32 GB до 2 TB (SDHC ≤ 32 GB, SDUC ≤ 128 TB)","max":v => "Максимална скорост на четене: " + v,"cap":v => "Максимален капацитет: " + v},
    cs: {"title":"Karty SD","tag":"Interaktivní test","h2":"Rozpoznej části karty SD","desc":"Karta 1 je vyřešený příklad: prostuduj ji a procvič si ji. Pak přetáhni každý štítek na jeho místo na kartách 2, 3 a 4, které se hodnotí.","example":"Vyřešený příklad","toSolve":"K vyřešení","pname":"Jméno účastníka","ph":"Napiš své jméno...","start":"Začít","next":"Další","results":"Zobrazit výsledky","restart":"Začít znovu","practice":"Procvičit na příkladu","solution":"Zobrazit řešení","card":"Karta","exBadge":"Příklad","resTitle":"Konečné výsledky","resOf":"Výsledky: ","resTest":"Výsledky testu","avg":"Celkový průměr","eval":"Hodnocení","tiers":["Výborně · Expert na karty SD","Velmi dobře · Dobré znalosti","Dostatečně · Potřebuješ procvičit","Doporučeno zopakovat"],"practiceNote":"Režim procvičování: nehodnotí se","names":{"model":"Značka a model","bus":"Rozhraní sběrnice","cls":"Rychlostní třída","uhs":"Rychlostní třída UHS","lock":"Přepínač ochrany proti zápisu","max":"Maximální rychlost","cap":"Kapacita","code":"Kód kapacity"},"bus":{"I":"UHS-I: sběrnice až 104 MB/s","II":"UHS-II: sběrnice až 312 MB/s"},"cls":"Minimum 10 MB/s: nahrává video Full HD (1080p) nebo nižší","uhs":"Minimální sekvenční zápis 30 MB/s (video 4K)","lock":"Chrání data před zápisem a smazáním","code":"SDXC: kód kapacity od 32 GB do 2 TB (SDHC ≤ 32 GB, SDUC ≤ 128 TB)","max":v => "Maximální rychlost čtení: " + v,"cap":v => "Maximální kapacita úložiště: " + v},
    da: {"title":"SD-kort","tag":"Interaktiv test","h2":"Identificér delene på et SD-kort","desc":"Kort 1 er et løst eksempel: studér det og øv dig. Træk derefter hver etiket til sin plads på kort 2, 3 og 4, som tæller.","example":"Løst eksempel","toSolve":"Skal løses","pname":"Deltagerens navn","ph":"Skriv dit navn...","start":"Start","next":"Næste","results":"Se resultater","restart":"Start forfra","practice":"Øv med eksemplet","solution":"Vis løsning","card":"Kort","exBadge":"Eksempel","resTitle":"Endelige resultater","resOf":"Resultater for ","resTest":"Testresultater","avg":"Samlet gennemsnit","eval":"Vurdering","tiers":["Fremragende · SD-kortekspert","Meget godt · Gode kundskaber","Bestået · Mere øvelse nødvendig","Repetition anbefales"],"practiceNote":"Øvetilstand: tæller ikke","names":{"model":"Mærke og model","bus":"Busgrænseflade","cls":"Hastighedsklasse","uhs":"UHS-hastighedsklasse","lock":"Skrivebeskyttelsestap","max":"Maks. hastighed","cap":"Kapacitet","code":"Kapacitetskode"},"bus":{"I":"UHS-I: bus op til 104 MB/s","II":"UHS-II: bus op til 312 MB/s"},"cls":"Mindst 10 MB/s: optager Full HD-video (1080p) eller lavere","uhs":"Mindste sekventielle skrivehastighed 30 MB/s (4K-video)","lock":"Beskytter data mod skrivning og sletning","code":"SDXC: kapacitetskode fra 32 GB til 2 TB (SDHC ≤ 32 GB, SDUC ≤ 128 TB)","max":v => "Maks. læsehastighed: " + v,"cap":v => "Maks. lagerkapacitet: " + v},
    de: {"title":"SD-Karten","tag":"Interaktiver Test","h2":"Bestimme die Teile einer SD-Karte","desc":"Karte 1 ist ein gelöstes Beispiel: Sieh es dir an und übe damit. Ziehe dann jedes Etikett an seinen Platz auf den Karten 2, 3 und 4 – sie werden bewertet.","example":"Gelöstes Beispiel","toSolve":"Zu lösen","pname":"Name des Teilnehmers","ph":"Gib deinen Namen ein...","start":"Starten","next":"Weiter","results":"Ergebnisse anzeigen","restart":"Neu starten","practice":"Mit dem Beispiel üben","solution":"Lösung zeigen","card":"Karte","exBadge":"Beispiel","resTitle":"Endergebnisse","resOf":"Ergebnisse von ","resTest":"Testergebnisse","avg":"Gesamtdurchschnitt","eval":"Bewertung","tiers":["Ausgezeichnet · SD-Karten-Experte","Sehr gut · Solides Wissen","Bestanden · Mehr üben","Wiederholung empfohlen"],"practiceNote":"Übungsmodus: wird nicht bewertet","names":{"model":"Marke und Modell","bus":"Bus-Schnittstelle","cls":"Geschwindigkeitsklasse","uhs":"UHS-Geschwindigkeitsklasse","lock":"Schreibschutzschalter","max":"Höchstgeschwindigkeit","cap":"Kapazität","code":"Kapazitätskennung"},"bus":{"I":"UHS-I: Bus bis 104 MB/s","II":"UHS-II: Bus bis 312 MB/s"},"cls":"Mindestens 10 MB/s: nimmt Full-HD-Video (1080p) oder weniger auf","uhs":"Minimale sequenzielle Schreibrate 30 MB/s (4K-Video)","lock":"Schützt die Daten vor Schreiben und Löschen","code":"SDXC: Kapazitätskennung für 32 GB bis 2 TB (SDHC ≤ 32 GB, SDUC ≤ 128 TB)","max":v => "Maximale Lesegeschwindigkeit: " + v,"cap":v => "Maximale Speicherkapazität: " + v},
    el: {"title":"Κάρτες SD","tag":"Διαδραστικό τεστ","h2":"Αναγνώρισε τα μέρη μιας κάρτας SD","desc":"Η κάρτα 1 είναι λυμένο παράδειγμα: μελέτησέ την και εξασκήσου. Μετά σύρε κάθε ετικέτα στη θέση της στις κάρτες 2, 3 και 4, που βαθμολογούνται.","example":"Λυμένο παράδειγμα","toSolve":"Προς επίλυση","pname":"Όνομα συμμετέχοντα","ph":"Γράψε το όνομά σου...","start":"Έναρξη","next":"Επόμενο","results":"Δες τα αποτελέσματα","restart":"Από την αρχή","practice":"Εξάσκηση με το παράδειγμα","solution":"Δες τη λύση","card":"Κάρτα","exBadge":"Παράδειγμα","resTitle":"Τελικά αποτελέσματα","resOf":"Αποτελέσματα του ","resTest":"Αποτελέσματα τεστ","avg":"Συνολικός μέσος όρος","eval":"Αξιολόγηση","tiers":["Άριστα · Ειδικός σε κάρτες SD","Πολύ καλά · Καλές γνώσεις","Επαρκώς · Χρειάζεται εξάσκηση","Συνιστάται επανάληψη"],"practiceNote":"Λειτουργία εξάσκησης: δεν βαθμολογείται","names":{"model":"Μάρκα και μοντέλο","bus":"Διεπαφή διαύλου","cls":"Κλάση ταχύτητας","uhs":"Κλάση ταχύτητας UHS","lock":"Διακόπτης κλειδώματος","max":"Μέγιστη ταχύτητα","cap":"Χωρητικότητα","code":"Κωδικός χωρητικότητας"},"bus":{"I":"UHS-I: δίαυλος έως 104 MB/s","II":"UHS-II: δίαυλος έως 312 MB/s"},"cls":"Ελάχιστο 10 MB/s: καταγράφει βίντεο Full HD (1080p) ή χαμηλότερο","uhs":"Ελάχιστη διαδοχική εγγραφή 30 MB/s (βίντεο 4K)","lock":"Προστατεύει τα δεδομένα από εγγραφή και διαγραφή","code":"SDXC: κωδικός χωρητικότητας από 32 GB έως 2 TB (SDHC ≤ 32 GB, SDUC ≤ 128 TB)","max":v => "Μέγιστη ταχύτητα ανάγνωσης: " + v,"cap":v => "Μέγιστη χωρητικότητα αποθήκευσης: " + v},
    et: {"title":"SD-kaardid","tag":"Interaktiivne test","h2":"Tuvasta SD-kaardi osad","desc":"Kaart 1 on lahendatud näide: uuri seda ja harjuta. Seejärel lohista iga silt oma kohale kaartidel 2, 3 ja 4, mida hinnatakse.","example":"Lahendatud näide","toSolve":"Lahendada","pname":"Osaleja nimi","ph":"Kirjuta oma nimi...","start":"Alusta","next":"Edasi","results":"Vaata tulemusi","restart":"Alusta uuesti","practice":"Harjuta näitega","solution":"Näita lahendust","card":"Kaart","exBadge":"Näide","resTitle":"Lõpptulemused","resOf":"Tulemused: ","resTest":"Testi tulemused","avg":"Üldkeskmine","eval":"Hinnang","tiers":["Suurepärane · SD-kaartide ekspert","Väga hea · Head teadmised","Rahuldav · Vaja harjutada","Kordamine soovitatav"],"practiceNote":"Harjutusrežiim: ei hinnata","names":{"model":"Kaubamärk ja mudel","bus":"Siiniliides","cls":"Kiirusklass","uhs":"UHS kiirusklass","lock":"Kirjutuskaitse lüliti","max":"Maksimaalne kiirus","cap":"Mahutavus","code":"Mahutavuse kood"},"bus":{"I":"UHS-I: siin kuni 104 MB/s","II":"UHS-II: siin kuni 312 MB/s"},"cls":"Vähemalt 10 MB/s: salvestab Full HD (1080p) või madalamat videot","uhs":"Vähemalt 30 MB/s järjestikune kirjutamine (4K video)","lock":"Kaitseb andmeid kirjutamise ja kustutamise eest","code":"SDXC: mahutavuse kood 32 GB kuni 2 TB (SDHC ≤ 32 GB, SDUC ≤ 128 TB)","max":v => "Maksimaalne lugemiskiirus: " + v,"cap":v => "Maksimaalne salvestusmaht: " + v},
    fi: {"title":"SD-kortit","tag":"Interaktiivinen testi","h2":"Tunnista SD-kortin osat","desc":"Kortti 1 on ratkaistu esimerkki: tutki sitä ja harjoittele. Vedä sitten jokainen tarra paikalleen korteissa 2, 3 ja 4, jotka arvioidaan.","example":"Ratkaistu esimerkki","toSolve":"Ratkaistava","pname":"Osallistujan nimi","ph":"Kirjoita nimesi...","start":"Aloita","next":"Seuraava","results":"Näytä tulokset","restart":"Aloita alusta","practice":"Harjoittele esimerkillä","solution":"Näytä ratkaisu","card":"Kortti","exBadge":"Esimerkki","resTitle":"Lopputulokset","resOf":"Tulokset: ","resTest":"Testin tulokset","avg":"Kokonaiskeskiarvo","eval":"Arvio","tiers":["Erinomainen · SD-korttien asiantuntija","Erittäin hyvä · Hyvät tiedot","Hyväksytty · Tarvitsee harjoitusta","Kertausta suositellaan"],"practiceNote":"Harjoitustila: ei arvioida","names":{"model":"Merkki ja malli","bus":"Väyläliitäntä","cls":"Nopeusluokka","uhs":"UHS-nopeusluokka","lock":"Kirjoitussuojakytkin","max":"Enimmäisnopeus","cap":"Kapasiteetti","code":"Kapasiteettikoodi"},"bus":{"I":"UHS-I: väylä enintään 104 MB/s","II":"UHS-II: väylä enintään 312 MB/s"},"cls":"Vähintään 10 MB/s: tallentaa Full HD -videota (1080p) tai pienempää","uhs":"Pienin peräkkäinen kirjoitusnopeus 30 MB/s (4K-video)","lock":"Suojaa tiedot kirjoittamiselta ja poistamiselta","code":"SDXC: kapasiteettikoodi 32 Gt – 2 Tt (SDHC ≤ 32 Gt, SDUC ≤ 128 Tt)","max":v => "Suurin lukunopeus: " + v,"cap":v => "Suurin tallennuskapasiteetti: " + v},
    fr: {"title":"Cartes SD","tag":"Test interactif","h2":"Identifie les parties d'une carte SD","desc":"La carte 1 est un exemple résolu : étudie-la et entraîne-toi avec. Puis fais glisser chaque étiquette à sa place sur les cartes 2, 3 et 4, qui comptent pour la note.","example":"Exemple résolu","toSolve":"À résoudre","pname":"Nom du participant","ph":"Écris ton nom...","start":"Commencer","next":"Suivant","results":"Voir les résultats","restart":"Recommencer","practice":"S'entraîner avec l'exemple","solution":"Voir la solution","card":"Carte","exBadge":"Exemple","resTitle":"Résultats finaux","resOf":"Résultats de ","resTest":"Résultats du test","avg":"Moyenne générale","eval":"Évaluation","tiers":["Excellent · Expert des cartes SD","Très bien · Bonnes connaissances","Réussi · Doit s'entraîner","Révision recommandée"],"practiceNote":"Mode entraînement : non noté","names":{"model":"Marque et modèle","bus":"Interface de bus","cls":"Classe de vitesse","uhs":"Classe de vitesse UHS","lock":"Verrou de protection","max":"Vitesse maximale","cap":"Capacité","code":"Code de capacité"},"bus":{"I":"UHS-I : bus jusqu'à 104 Mo/s","II":"UHS-II : bus jusqu'à 312 Mo/s"},"cls":"10 Mo/s minimum : enregistre la vidéo Full HD (1080p) ou inférieure","uhs":"Écriture séquentielle minimale de 30 Mo/s (vidéo 4K)","lock":"Protège les données contre l'écriture et l'effacement","code":"SDXC : code de capacité de 32 Go à 2 To (SDHC ≤ 32 Go, SDUC ≤ 128 To)","max":v => "Vitesse de lecture maximale : " + v,"cap":v => "Capacité de stockage maximale : " + v},
    ga: {"title":"Cártaí SD","tag":"Triail idirghníomhach","h2":"Aithin codanna cárta SD","desc":"Is sampla réitithe é cárta 1: déan staidéar air agus cleacht leis. Ansin tarraing gach lipéad go dtí a áit ar chártaí 2, 3 agus 4, a gcomhairtear iad.","example":"Sampla réitithe","toSolve":"Le réiteach","pname":"Ainm an rannpháirtí","ph":"Scríobh d'ainm...","start":"Tosaigh","next":"Ar aghaidh","results":"Féach ar na torthaí","restart":"Tosaigh arís","practice":"Cleacht leis an sampla","solution":"Taispeáin an réiteach","card":"Cárta","exBadge":"Sampla","resTitle":"Torthaí deiridh","resOf":"Torthaí ","resTest":"Torthaí na trialach","avg":"Meán iomlán","eval":"Measúnú","tiers":["Ar fheabhas · Saineolaí cártaí SD","An-mhaith · Eolas maith","Sásúil · Tuilleadh cleachtaidh ag teastáil","Athbhreithniú molta"],"practiceNote":"Mód cleachtaidh: ní chomhairtear é","names":{"model":"Branda agus múnla","bus":"Comhéadan an bhus","cls":"Aicme luais","uhs":"Aicme luais UHS","lock":"Lasc chosanta scríbhneoireachta","max":"Uasluas","cap":"Toilleadh","code":"Cód toillte"},"bus":{"I":"UHS-I: bus suas le 104 MB/s","II":"UHS-II: bus suas le 312 MB/s"},"cls":"10 MB/s ar a laghad: taifeadann sé físeán Full HD (1080p) nó níos ísle","uhs":"Scríobh seicheamhach íosta 30 MB/s (físeán 4K)","lock":"Cosnaíonn sé na sonraí ar scríobh agus ar scriosadh","code":"SDXC: cód toillte ó 32 GB go 2 TB (SDHC ≤ 32 GB, SDUC ≤ 128 TB)","max":v => "Uasluas léite: " + v,"cap":v => "Uastoilleadh stórála: " + v},
    hr: {"title":"SD kartice","tag":"Interaktivni test","h2":"Prepoznaj dijelove SD kartice","desc":"Kartica 1 je riješen primjer: prouči je i vježbaj. Zatim povuci svaku oznaku na njezino mjesto na karticama 2, 3 i 4, koje se ocjenjuju.","example":"Riješen primjer","toSolve":"Za riješiti","pname":"Ime sudionika","ph":"Upiši svoje ime...","start":"Započni","next":"Dalje","results":"Pogledaj rezultate","restart":"Počni ispočetka","practice":"Vježbaj s primjerom","solution":"Prikaži rješenje","card":"Kartica","exBadge":"Primjer","resTitle":"Konačni rezultati","resOf":"Rezultati: ","resTest":"Rezultati testa","avg":"Ukupni prosjek","eval":"Ocjena","tiers":["Izvrsno · Stručnjak za SD kartice","Vrlo dobro · Dobro znanje","Dovoljno · Potrebna vježba","Preporučuje se ponavljanje"],"practiceNote":"Način vježbe: ne ocjenjuje se","names":{"model":"Marka i model","bus":"Sučelje sabirnice","cls":"Klasa brzine","uhs":"UHS klasa brzine","lock":"Prekidač zaštite od pisanja","max":"Najveća brzina","cap":"Kapacitet","code":"Oznaka kapaciteta"},"bus":{"I":"UHS-I: sabirnica do 104 MB/s","II":"UHS-II: sabirnica do 312 MB/s"},"cls":"Najmanje 10 MB/s: snima Full HD video (1080p) ili niži","uhs":"Najmanje sekvencijalno pisanje 30 MB/s (4K video)","lock":"Štiti podatke od pisanja i brisanja","code":"SDXC: oznaka kapaciteta od 32 GB do 2 TB (SDHC ≤ 32 GB, SDUC ≤ 128 TB)","max":v => "Najveća brzina čitanja: " + v,"cap":v => "Najveći kapacitet pohrane: " + v},
    hu: {"title":"SD-kártyák","tag":"Interaktív teszt","h2":"Ismerd fel egy SD-kártya részeit","desc":"Az 1. kártya megoldott példa: tanulmányozd és gyakorolj vele. Utána húzd minden címkét a helyére a 2., 3. és 4. kártyán, ezek számítanak.","example":"Megoldott példa","toSolve":"Megoldandó","pname":"A résztvevő neve","ph":"Írd be a neved...","start":"Kezdés","next":"Tovább","results":"Eredmények megtekintése","restart":"Újrakezdés","practice":"Gyakorlás a példán","solution":"Megoldás mutatása","card":"Kártya","exBadge":"Példa","resTitle":"Végeredmény","resOf":"Eredmények: ","resTest":"A teszt eredményei","avg":"Összesített átlag","eval":"Értékelés","tiers":["Kiváló · SD-kártya-szakértő","Nagyon jó · Jó tudás","Elégséges · Gyakorlás kell","Ismétlés ajánlott"],"practiceNote":"Gyakorló mód: nem számít bele","names":{"model":"Márka és típus","bus":"Buszinterfész","cls":"Sebességosztály","uhs":"UHS sebességosztály","lock":"Írásvédő kapcsoló","max":"Maximális sebesség","cap":"Kapacitás","code":"Kapacitáskód"},"bus":{"I":"UHS-I: busz legfeljebb 104 MB/s","II":"UHS-II: busz legfeljebb 312 MB/s"},"cls":"Legalább 10 MB/s: Full HD (1080p) vagy kisebb videót rögzít","uhs":"Legalább 30 MB/s szekvenciális írás (4K videó)","lock":"Védi az adatokat az írástól és törléstől","code":"SDXC: kapacitáskód 32 GB-tól 2 TB-ig (SDHC ≤ 32 GB, SDUC ≤ 128 TB)","max":v => "Maximális olvasási sebesség: " + v,"cap":v => "Maximális tárolókapacitás: " + v},
    it: {"title":"Schede SD","tag":"Test interattivo","h2":"Identifica le parti di una scheda SD","desc":"La scheda 1 è un esempio risolto: studialo ed esercitati. Poi trascina ogni etichetta al suo posto sulle schede 2, 3 e 4, che sono quelle che contano.","example":"Esempio risolto","toSolve":"Da risolvere","pname":"Nome del partecipante","ph":"Scrivi il tuo nome...","start":"Inizia","next":"Avanti","results":"Vedi i risultati","restart":"Ricomincia","practice":"Esercitati con l'esempio","solution":"Mostra la soluzione","card":"Scheda","exBadge":"Esempio","resTitle":"Risultati finali","resOf":"Risultati di ","resTest":"Risultati del test","avg":"Media generale","eval":"Valutazione","tiers":["Eccellente · Esperto di schede SD","Molto buono · Buona conoscenza","Sufficiente · Serve pratica","Ripasso consigliato"],"practiceNote":"Modalità esercizio: non valutata","names":{"model":"Marca e modello","bus":"Interfaccia del bus","cls":"Classe di velocità","uhs":"Classe di velocità UHS","lock":"Levetta di blocco","max":"Velocità massima","cap":"Capacità","code":"Codice di capacità"},"bus":{"I":"UHS-I: bus fino a 104 MB/s","II":"UHS-II: bus fino a 312 MB/s"},"cls":"Minimo 10 MB/s: registra video Full HD (1080p) o inferiore","uhs":"Scrittura sequenziale minima di 30 MB/s (video 4K)","lock":"Protegge i dati da scrittura e cancellazione","code":"SDXC: codice di capacità da 32 GB a 2 TB (SDHC ≤ 32 GB, SDUC ≤ 128 TB)","max":v => "Velocità massima di lettura: " + v,"cap":v => "Capacità massima di archiviazione: " + v},
    lt: {"title":"SD kortelės","tag":"Interaktyvus testas","h2":"Atpažink SD kortelės dalis","desc":"1 kortelė yra išspręstas pavyzdys: išnagrinėk jį ir pasipraktikuok. Tada nutempk kiekvieną etiketę į jos vietą 2, 3 ir 4 kortelėse, kurios vertinamos.","example":"Išspręstas pavyzdys","toSolve":"Spręsti","pname":"Dalyvio vardas","ph":"Įrašyk savo vardą...","start":"Pradėti","next":"Toliau","results":"Žiūrėti rezultatus","restart":"Pradėti iš naujo","practice":"Praktikuotis su pavyzdžiu","solution":"Rodyti sprendimą","card":"Kortelė","exBadge":"Pavyzdys","resTitle":"Galutiniai rezultatai","resOf":"Rezultatai: ","resTest":"Testo rezultatai","avg":"Bendras vidurkis","eval":"Įvertinimas","tiers":["Puikiai · SD kortelių ekspertas","Labai gerai · Geros žinios","Patenkinamai · Reikia pasipraktikuoti","Rekomenduojama pakartoti"],"practiceNote":"Praktikos režimas: nevertinama","names":{"model":"Prekės ženklas ir modelis","bus":"Magistralės sąsaja","cls":"Spartos klasė","uhs":"UHS spartos klasė","lock":"Apsaugos nuo rašymo jungiklis","max":"Didžiausia sparta","cap":"Talpa","code":"Talpos kodas"},"bus":{"I":"UHS-I: magistralė iki 104 MB/s","II":"UHS-II: magistralė iki 312 MB/s"},"cls":"Mažiausiai 10 MB/s: įrašo Full HD (1080p) ar žemesnės raiškos vaizdą","uhs":"Mažiausias nuoseklusis rašymas 30 MB/s (4K vaizdas)","lock":"Apsaugo duomenis nuo rašymo ir trynimo","code":"SDXC: talpos kodas nuo 32 GB iki 2 TB (SDHC ≤ 32 GB, SDUC ≤ 128 TB)","max":v => "Didžiausia skaitymo sparta: " + v,"cap":v => "Didžiausia saugojimo talpa: " + v},
    lv: {"title":"SD kartes","tag":"Interaktīvs tests","h2":"Atpazīsti SD kartes daļas","desc":"1. karte ir atrisināts piemērs: izpēti to un vingrinies. Pēc tam ievelc katru etiķeti tās vietā uz 2., 3. un 4. kartes, kuras tiek vērtētas.","example":"Atrisināts piemērs","toSolve":"Jāatrisina","pname":"Dalībnieka vārds","ph":"Ieraksti savu vārdu...","start":"Sākt","next":"Tālāk","results":"Skatīt rezultātus","restart":"Sākt no jauna","practice":"Vingrināties ar piemēru","solution":"Rādīt risinājumu","card":"Karte","exBadge":"Piemērs","resTitle":"Galīgie rezultāti","resOf":"Rezultāti: ","resTest":"Testa rezultāti","avg":"Kopējais vidējais","eval":"Vērtējums","tiers":["Izcili · SD karšu eksperts","Ļoti labi · Labas zināšanas","Pietiekami · Jāvingrinās","Ieteicams atkārtot"],"practiceNote":"Vingrināšanās režīms: netiek vērtēts","names":{"model":"Zīmols un modelis","bus":"Kopnes saskarne","cls":"Ātruma klase","uhs":"UHS ātruma klase","lock":"Rakstīšanas aizsardzības slēdzis","max":"Maksimālais ātrums","cap":"Ietilpība","code":"Ietilpības kods"},"bus":{"I":"UHS-I: kopne līdz 104 MB/s","II":"UHS-II: kopne līdz 312 MB/s"},"cls":"Vismaz 10 MB/s: ieraksta Full HD (1080p) vai zemākas kvalitātes video","uhs":"Vismaz 30 MB/s secīga rakstīšana (4K video)","lock":"Aizsargā datus pret rakstīšanu un dzēšanu","code":"SDXC: ietilpības kods no 32 GB līdz 2 TB (SDHC ≤ 32 GB, SDUC ≤ 128 TB)","max":v => "Maksimālais lasīšanas ātrums: " + v,"cap":v => "Maksimālā krātuves ietilpība: " + v},
    mt: {"title":"Kards SD","tag":"Test interattiv","h2":"Identifika l-partijiet ta' kard SD","desc":"Il-kard 1 hija eżempju solvut: studjaha u pprattika biha. Imbagħad kaxkar kull tikketta f'postha fuq il-kards 2, 3 u 4, li jgħoddu.","example":"Eżempju solvut","toSolve":"Biex issolvi","pname":"Isem il-parteċipant","ph":"Ikteb ismek...","start":"Ibda","next":"Li jmiss","results":"Ara r-riżultati","restart":"Erġa' ibda","practice":"Ipprattika bl-eżempju","solution":"Ara s-soluzzjoni","card":"Kard","exBadge":"Eżempju","resTitle":"Riżultati finali","resOf":"Riżultati ta' ","resTest":"Riżultati tat-test","avg":"Medja ġenerali","eval":"Valutazzjoni","tiers":["Eċċellenti · Espert tal-kards SD","Tajjeb ħafna · Għarfien tajjeb","Sodisfaċenti · Għandek bżonn prattika","Reviżjoni rakkomandata"],"practiceNote":"Modalità ta' prattika: ma tgħoddx","names":{"model":"Marka u mudell","bus":"Interfaċċja tal-bus","cls":"Klassi tal-veloċità","uhs":"Klassi tal-veloċità UHS","lock":"Swiċċ tal-protezzjoni tal-kitba","max":"Veloċità massima","cap":"Kapaċità","code":"Kodiċi tal-kapaċità"},"bus":{"I":"UHS-I: bus sa 104 MB/s","II":"UHS-II: bus sa 312 MB/s"},"cls":"Minimu ta' 10 MB/s: jirrekordja vidjo Full HD (1080p) jew inqas","uhs":"Kitba sekwenzjali minima ta' 30 MB/s (vidjo 4K)","lock":"Jipproteġi d-data mill-kitba u t-tħassir","code":"SDXC: kodiċi tal-kapaċità minn 32 GB sa 2 TB (SDHC ≤ 32 GB, SDUC ≤ 128 TB)","max":v => "Veloċità massima tal-qari: " + v,"cap":v => "Kapaċità massima tal-ħżin: " + v},
    nl: {"title":"SD-kaarten","tag":"Interactieve test","h2":"Herken de onderdelen van een SD-kaart","desc":"Kaart 1 is een opgelost voorbeeld: bestudeer het en oefen ermee. Sleep daarna elk label naar zijn plek op kaarten 2, 3 en 4, die tellen mee.","example":"Opgelost voorbeeld","toSolve":"Op te lossen","pname":"Naam van de deelnemer","ph":"Typ je naam...","start":"Start","next":"Volgende","results":"Resultaten bekijken","restart":"Opnieuw beginnen","practice":"Oefen met het voorbeeld","solution":"Toon oplossing","card":"Kaart","exBadge":"Voorbeeld","resTitle":"Eindresultaten","resOf":"Resultaten van ","resTest":"Testresultaten","avg":"Totaal gemiddelde","eval":"Beoordeling","tiers":["Uitstekend · SD-kaartexpert","Zeer goed · Goede kennis","Voldoende · Meer oefening nodig","Herhaling aanbevolen"],"practiceNote":"Oefenmodus: telt niet mee","names":{"model":"Merk en model","bus":"Businterface","cls":"Snelheidsklasse","uhs":"UHS-snelheidsklasse","lock":"Schrijfbeveiligingsschuifje","max":"Maximale snelheid","cap":"Capaciteit","code":"Capaciteitscode"},"bus":{"I":"UHS-I: bus tot 104 MB/s","II":"UHS-II: bus tot 312 MB/s"},"cls":"Minimaal 10 MB/s: neemt Full HD-video (1080p) of lager op","uhs":"Minimale sequentiële schrijfsnelheid van 30 MB/s (4K-video)","lock":"Beschermt de gegevens tegen schrijven en wissen","code":"SDXC: capaciteitscode van 32 GB tot 2 TB (SDHC ≤ 32 GB, SDUC ≤ 128 TB)","max":v => "Maximale leessnelheid: " + v,"cap":v => "Maximale opslagcapaciteit: " + v},
    pl: {"title":"Karty SD","tag":"Test interaktywny","h2":"Rozpoznaj części karty SD","desc":"Karta 1 to rozwiązany przykład: przeanalizuj ją i poćwicz. Potem przeciągnij każdą etykietę na miejsce na kartach 2, 3 i 4, które są oceniane.","example":"Rozwiązany przykład","toSolve":"Do rozwiązania","pname":"Imię uczestnika","ph":"Wpisz swoje imię...","start":"Start","next":"Dalej","results":"Zobacz wyniki","restart":"Zacznij od nowa","practice":"Poćwicz na przykładzie","solution":"Pokaż rozwiązanie","card":"Karta","exBadge":"Przykład","resTitle":"Wyniki końcowe","resOf":"Wyniki: ","resTest":"Wyniki testu","avg":"Średnia ogólna","eval":"Ocena","tiers":["Celujący · Ekspert od kart SD","Bardzo dobry · Dobra wiedza","Dostateczny · Potrzeba praktyki","Zalecana powtórka"],"practiceNote":"Tryb ćwiczeń: nieoceniany","names":{"model":"Marka i model","bus":"Interfejs magistrali","cls":"Klasa szybkości","uhs":"Klasa szybkości UHS","lock":"Przełącznik blokady","max":"Maksymalna szybkość","cap":"Pojemność","code":"Kod pojemności"},"bus":{"I":"UHS-I: magistrala do 104 MB/s","II":"UHS-II: magistrala do 312 MB/s"},"cls":"Minimum 10 MB/s: nagrywa wideo Full HD (1080p) lub niższe","uhs":"Minimalny zapis sekwencyjny 30 MB/s (wideo 4K)","lock":"Chroni dane przed zapisem i usunięciem","code":"SDXC: kod pojemności od 32 GB do 2 TB (SDHC ≤ 32 GB, SDUC ≤ 128 TB)","max":v => "Maksymalna szybkość odczytu: " + v,"cap":v => "Maksymalna pojemność: " + v},
    pt: {"title":"Cartões SD","tag":"Teste interativo","h2":"Identifica as partes de um cartão SD","desc":"O cartão 1 é um exemplo resolvido: estuda-o e pratica com ele. Depois arrasta cada etiqueta para o seu lugar nos cartões 2, 3 e 4, que são os que contam.","example":"Exemplo resolvido","toSolve":"Para resolver","pname":"Nome do participante","ph":"Escreve o teu nome...","start":"Começar","next":"Seguinte","results":"Ver resultados","restart":"Recomeçar","practice":"Praticar com o exemplo","solution":"Ver solução","card":"Cartão","exBadge":"Exemplo","resTitle":"Resultados finais","resOf":"Resultados de ","resTest":"Resultados do teste","avg":"Média global","eval":"Avaliação","tiers":["Excelente · Especialista em cartões SD","Muito bom · Bons conhecimentos","Aprovado · Precisa de praticar","Revisão recomendada"],"practiceNote":"Modo de prática: não conta","names":{"model":"Marca e modelo","bus":"Interface do barramento","cls":"Classe de velocidade","uhs":"Classe de velocidade UHS","lock":"Patilha de bloqueio","max":"Velocidade máxima","cap":"Capacidade","code":"Código de capacidade"},"bus":{"I":"UHS-I: barramento até 104 MB/s","II":"UHS-II: barramento até 312 MB/s"},"cls":"Mínimo de 10 MB/s: grava vídeo Full HD (1080p) ou inferior","uhs":"Escrita sequencial mínima de 30 MB/s (vídeo 4K)","lock":"Protege os dados contra escrita e apagamento","code":"SDXC: código de capacidade de 32 GB a 2 TB (SDHC ≤ 32 GB, SDUC ≤ 128 TB)","max":v => "Velocidade máxima de leitura: " + v,"cap":v => "Capacidade máxima de armazenamento: " + v},
    ro: {"title":"Carduri SD","tag":"Test interactiv","h2":"Identifică părțile unui card SD","desc":"Cardul 1 este un exemplu rezolvat: studiază-l și exersează cu el. Apoi trage fiecare etichetă la locul ei pe cardurile 2, 3 și 4, care se punctează.","example":"Exemplu rezolvat","toSolve":"De rezolvat","pname":"Numele participantului","ph":"Scrie-ți numele...","start":"Începe","next":"Înainte","results":"Vezi rezultatele","restart":"Începe din nou","practice":"Exersează cu exemplul","solution":"Vezi soluția","card":"Card","exBadge":"Exemplu","resTitle":"Rezultate finale","resOf":"Rezultatele lui ","resTest":"Rezultatele testului","avg":"Media generală","eval":"Evaluare","tiers":["Excelent · Expert în carduri SD","Foarte bine · Cunoștințe bune","Suficient · Mai trebuie exersat","Recapitulare recomandată"],"practiceNote":"Mod exercițiu: nu se punctează","names":{"model":"Marcă și model","bus":"Interfața magistralei","cls":"Clasă de viteză","uhs":"Clasă de viteză UHS","lock":"Comutator de blocare","max":"Viteză maximă","cap":"Capacitate","code":"Cod de capacitate"},"bus":{"I":"UHS-I: magistrală până la 104 MB/s","II":"UHS-II: magistrală până la 312 MB/s"},"cls":"Minimum 10 MB/s: înregistrează video Full HD (1080p) sau mai mic","uhs":"Scriere secvențială minimă de 30 MB/s (video 4K)","lock":"Protejează datele împotriva scrierii și ștergerii","code":"SDXC: cod de capacitate de la 32 GB la 2 TB (SDHC ≤ 32 GB, SDUC ≤ 128 TB)","max":v => "Viteză maximă de citire: " + v,"cap":v => "Capacitate maximă de stocare: " + v},
    sk: {"title":"Karty SD","tag":"Interaktívny test","h2":"Rozpoznaj časti karty SD","desc":"Karta 1 je vyriešený príklad: preštuduj ju a precvič si ju. Potom presuň každý štítok na jeho miesto na kartách 2, 3 a 4, ktoré sa hodnotia.","example":"Vyriešený príklad","toSolve":"Na vyriešenie","pname":"Meno účastníka","ph":"Napíš svoje meno...","start":"Začať","next":"Ďalej","results":"Zobraziť výsledky","restart":"Začať znova","practice":"Precvičiť na príklade","solution":"Zobraziť riešenie","card":"Karta","exBadge":"Príklad","resTitle":"Konečné výsledky","resOf":"Výsledky: ","resTest":"Výsledky testu","avg":"Celkový priemer","eval":"Hodnotenie","tiers":["Výborne · Expert na karty SD","Veľmi dobre · Dobré znalosti","Dostatočne · Treba precvičiť","Odporúča sa zopakovať"],"practiceNote":"Režim precvičovania: nehodnotí sa","names":{"model":"Značka a model","bus":"Rozhranie zbernice","cls":"Rýchlostná trieda","uhs":"Rýchlostná trieda UHS","lock":"Prepínač ochrany proti zápisu","max":"Maximálna rýchlosť","cap":"Kapacita","code":"Kód kapacity"},"bus":{"I":"UHS-I: zbernica až 104 MB/s","II":"UHS-II: zbernica až 312 MB/s"},"cls":"Minimum 10 MB/s: nahráva video Full HD (1080p) alebo nižšie","uhs":"Minimálny sekvenčný zápis 30 MB/s (video 4K)","lock":"Chráni dáta pred zápisom a vymazaním","code":"SDXC: kód kapacity od 32 GB do 2 TB (SDHC ≤ 32 GB, SDUC ≤ 128 TB)","max":v => "Maximálna rýchlosť čítania: " + v,"cap":v => "Maximálna kapacita úložiska: " + v},
    sl: {"title":"Kartice SD","tag":"Interaktivni test","h2":"Prepoznaj dele kartice SD","desc":"Kartica 1 je rešen primer: preuči jo in vadi z njo. Nato povleci vsako oznako na njeno mesto na karticah 2, 3 in 4, ki se ocenjujejo.","example":"Rešen primer","toSolve":"Za rešiti","pname":"Ime udeleženca","ph":"Vpiši svoje ime...","start":"Začni","next":"Naprej","results":"Poglej rezultate","restart":"Začni znova","practice":"Vadi s primerom","solution":"Pokaži rešitev","card":"Kartica","exBadge":"Primer","resTitle":"Končni rezultati","resOf":"Rezultati: ","resTest":"Rezultati testa","avg":"Skupno povprečje","eval":"Ocena","tiers":["Odlično · Strokovnjak za kartice SD","Prav dobro · Dobro znanje","Zadostno · Potrebuješ vajo","Priporočeno ponavljanje"],"practiceNote":"Način vadbe: se ne ocenjuje","names":{"model":"Znamka in model","bus":"Vmesnik vodila","cls":"Hitrostni razred","uhs":"Hitrostni razred UHS","lock":"Stikalo za zaščito pred pisanjem","max":"Največja hitrost","cap":"Zmogljivost","code":"Koda zmogljivosti"},"bus":{"I":"UHS-I: vodilo do 104 MB/s","II":"UHS-II: vodilo do 312 MB/s"},"cls":"Najmanj 10 MB/s: snema video Full HD (1080p) ali nižji","uhs":"Najmanjše zaporedno pisanje 30 MB/s (video 4K)","lock":"Ščiti podatke pred pisanjem in brisanjem","code":"SDXC: koda zmogljivosti od 32 GB do 2 TB (SDHC ≤ 32 GB, SDUC ≤ 128 TB)","max":v => "Največja hitrost branja: " + v,"cap":v => "Največja zmogljivost shranjevanja: " + v},
    sv: {"title":"SD-kort","tag":"Interaktivt test","h2":"Identifiera delarna på ett SD-kort","desc":"Kort 1 är ett löst exempel: studera det och öva. Dra sedan varje etikett till rätt plats på kort 2, 3 och 4, som räknas.","example":"Löst exempel","toSolve":"Att lösa","pname":"Deltagarens namn","ph":"Skriv ditt namn...","start":"Starta","next":"Nästa","results":"Visa resultat","restart":"Börja om","practice":"Öva med exemplet","solution":"Visa lösning","card":"Kort","exBadge":"Exempel","resTitle":"Slutresultat","resOf":"Resultat för ","resTest":"Testresultat","avg":"Totalt medel","eval":"Bedömning","tiers":["Utmärkt · SD-kortexpert","Mycket bra · Goda kunskaper","Godkänt · Behöver öva","Repetition rekommenderas"],"practiceNote":"Övningsläge: räknas inte","names":{"model":"Märke och modell","bus":"Bussgränssnitt","cls":"Hastighetsklass","uhs":"UHS-hastighetsklass","lock":"Skrivskyddsreglage","max":"Maxhastighet","cap":"Kapacitet","code":"Kapacitetskod"},"bus":{"I":"UHS-I: buss upp till 104 MB/s","II":"UHS-II: buss upp till 312 MB/s"},"cls":"Minst 10 MB/s: spelar in Full HD-video (1080p) eller lägre","uhs":"Minsta sekventiella skrivhastighet 30 MB/s (4K-video)","lock":"Skyddar data mot skrivning och radering","code":"SDXC: kapacitetskod från 32 GB till 2 TB (SDHC ≤ 32 GB, SDUC ≤ 128 TB)","max":v => "Maximal läshastighet: " + v,"cap":v => "Maximal lagringskapacitet: " + v}
  };
  // idioma compartido con el portal y el resto de juegos (?lang=es|va|en o localStorage «idioma-juegos»)
  let lang = 'es';
  try {
    const s = new URLSearchParams(location.search).get('lang') || localStorage.getItem('idioma-juegos') || localStorage.getItem('sd-lang');
    if (I18N[s]) lang = s; else if (s === 'ca') lang = 'va';
  } catch (e) { /* sin almacenamiento */ }
  const t = () => I18N[lang];
  const LANG_NAMES = [['es', 'ES', 'Español'], ['va', 'VA', 'Valencià'], ['en', 'EN', 'English'], ['bg', 'BG', 'Български'], ['cs', 'CS', 'Čeština'], ['da', 'DA', 'Dansk'], ['de', 'DE', 'Deutsch'], ['el', 'EL', 'Ελληνικά'], ['et', 'ET', 'Eesti'], ['fi', 'FI', 'Suomi'], ['fr', 'FR', 'Français'], ['ga', 'GA', 'Gaeilge'], ['hr', 'HR', 'Hrvatski'], ['hu', 'HU', 'Magyar'], ['it', 'IT', 'Italiano'], ['lt', 'LT', 'Lietuvių'], ['lv', 'LV', 'Latviešu'], ['mt', 'MT', 'Malti'], ['nl', 'NL', 'Nederlands'], ['pl', 'PL', 'Polski'], ['pt', 'PT', 'Português'], ['ro', 'RO', 'Română'], ['sk', 'SK', 'Slovenčina'], ['sl', 'SL', 'Slovenščina'], ['sv', 'SV', 'Svenska']];
  // textos de los añadidos 2026 en cada idioma
  const TL_I18N = {
    es: { titulo: 'Tiempo por etiqueta:', sin: 'Sin tiempo', agotado: '⏱ ¡Tiempo agotado!', video: '▶ Cómo se juega', hud: 'Tiempo restante para colocar la siguiente etiqueta' },
    va: { titulo: 'Temps per etiqueta:', sin: 'Sense temps', agotado: '⏱ S\'ha acabat el temps!', video: '▶ Com es juga', hud: 'Temps restant per a col·locar la següent etiqueta' },
    en: { titulo: 'Time per label:', sin: 'No limit', agotado: '⏱ Time\'s up!', video: '▶ How to play', hud: 'Time left to place the next label' },
    bg: {"titulo":"Време за етикет:","sin":"Без ограничение","agotado":"⏱ Времето изтече!","video":"▶ Как се играе","hud":"Оставащо време за поставяне на следващия етикет"},
    cs: {"titulo":"Čas na štítek:","sin":"Bez limitu","agotado":"⏱ Čas vypršel!","video":"▶ Jak hrát","hud":"Zbývající čas na umístění dalšího štítku"},
    da: {"titulo":"Tid pr. etiket:","sin":"Ingen grænse","agotado":"⏱ Tiden er gået!","video":"▶ Sådan spiller du","hud":"Tid tilbage til at placere næste etiket"},
    de: {"titulo":"Zeit pro Etikett:","sin":"Ohne Zeitlimit","agotado":"⏱ Zeit abgelaufen!","video":"▶ So wird gespielt","hud":"Verbleibende Zeit für das nächste Etikett"},
    el: {"titulo":"Χρόνος ανά ετικέτα:","sin":"Χωρίς όριο","agotado":"⏱ Ο χρόνος τελείωσε!","video":"▶ Πώς παίζεται","hud":"Χρόνος που απομένει για την επόμενη ετικέτα"},
    et: {"titulo":"Aeg sildi kohta:","sin":"Piiranguta","agotado":"⏱ Aeg sai otsa!","video":"▶ Kuidas mängida","hud":"Järgmise sildi paigutamiseks jäänud aeg"},
    fi: {"titulo":"Aika per tarra:","sin":"Ei rajaa","agotado":"⏱ Aika loppui!","video":"▶ Näin pelaat","hud":"Aikaa jäljellä seuraavan tarran sijoittamiseen"},
    fr: {"titulo":"Temps par étiquette :","sin":"Sans limite","agotado":"⏱ Temps écoulé !","video":"▶ Comment jouer","hud":"Temps restant pour placer l'étiquette suivante"},
    ga: {"titulo":"Am in aghaidh an lipéid:","sin":"Gan teorainn","agotado":"⏱ Tá an t-am istigh!","video":"▶ Conas imirt","hud":"An t-am atá fágtha chun an chéad lipéad eile a chur"},
    hr: {"titulo":"Vrijeme po oznaci:","sin":"Bez ograničenja","agotado":"⏱ Vrijeme je isteklo!","video":"▶ Kako se igra","hud":"Preostalo vrijeme za postavljanje sljedeće oznake"},
    hu: {"titulo":"Idő címkénként:","sin":"Nincs korlát","agotado":"⏱ Lejárt az idő!","video":"▶ Így kell játszani","hud":"Hátralévő idő a következő címke elhelyezésére"},
    it: {"titulo":"Tempo per etichetta:","sin":"Senza limite","agotado":"⏱ Tempo scaduto!","video":"▶ Come si gioca","hud":"Tempo rimasto per collocare la prossima etichetta"},
    lt: {"titulo":"Laikas vienai etiketei:","sin":"Be apribojimo","agotado":"⏱ Laikas baigėsi!","video":"▶ Kaip žaisti","hud":"Likęs laikas kitai etiketei padėti"},
    lv: {"titulo":"Laiks uz etiķeti:","sin":"Bez ierobežojuma","agotado":"⏱ Laiks beidzies!","video":"▶ Kā spēlēt","hud":"Atlikušais laiks nākamās etiķetes novietošanai"},
    mt: {"titulo":"Ħin għal kull tikketta:","sin":"Bla limitu","agotado":"⏱ Il-ħin spiċċa!","video":"▶ Kif tilgħab","hud":"Ħin li fadal biex tpoġġi t-tikketta li jmiss"},
    nl: {"titulo":"Tijd per label:","sin":"Geen limiet","agotado":"⏱ De tijd is om!","video":"▶ Zo speel je","hud":"Resterende tijd om het volgende label te plaatsen"},
    pl: {"titulo":"Czas na etykietę:","sin":"Bez limitu","agotado":"⏱ Koniec czasu!","video":"▶ Jak grać","hud":"Czas pozostały na umieszczenie następnej etykiety"},
    pt: {"titulo":"Tempo por etiqueta:","sin":"Sem limite","agotado":"⏱ O tempo acabou!","video":"▶ Como se joga","hud":"Tempo restante para colocar a etiqueta seguinte"},
    ro: {"titulo":"Timp per etichetă:","sin":"Fără limită","agotado":"⏱ Timpul a expirat!","video":"▶ Cum se joacă","hud":"Timp rămas pentru a plasa următoarea etichetă"},
    sk: {"titulo":"Čas na štítok:","sin":"Bez limitu","agotado":"⏱ Čas vypršal!","video":"▶ Ako hrať","hud":"Zostávajúci čas na umiestnenie ďalšieho štítka"},
    sl: {"titulo":"Čas na oznako:","sin":"Brez omejitve","agotado":"⏱ Čas je potekel!","video":"▶ Kako igrati","hud":"Preostali čas za postavitev naslednje oznake"},
    sv: {"titulo":"Tid per etikett:","sin":"Ingen gräns","agotado":"⏱ Tiden är ute!","video":"▶ Så spelar du","hud":"Tid kvar att placera nästa etikett"}
  };
  const tlLang = () => Object.assign(TXT, TL_I18N[lang]);

  /* ---------- Coordenadas de los componentes (centro x, y) ---------- */
  const KEYS = ['model', 'bus', 'cls', 'uhs', 'lock', 'max', 'cap', 'code'];
  const POS = {
    model: [12, 64], max: [112, 100], code: [154, 104], bus: [224, 106],
    uhs: [160, 174], cls: [204, 174], lock: [10, 152], cap: [12, 190]
  };
  // Numeración del ejemplo (igual que el documento original)
  const EX_NUM = { model: 1, bus: 2, cls: 3, uhs: 4, lock: 5, max: 6, cap: 7, code: 8 };

  const CARDS = [
    {
      id: 'sdxp', example: true,
      name: 'SanDisk Extreme PRO 128 GB', sub: 'SDXC · UHS-II · U3 · C10 · 300 MB/s',
      brand: 'SanDisk', line: 'Extreme PRO', speed: '300 MB/s', capacity: '128 GB', bus: 'II', video: null,
      body: '#17181b', lineColor: '#e9c46a', brandColor: '#d9d9d9', band: '#c8102e', bandText: '#ffffff', strip: '#e6e6e6'
    },
    {
      id: 'lx1800', name: 'Lexar Professional 1800x 64 GB', sub: 'SDXC · UHS-II · U3 · V60 · C10 · 270 MB/s',
      brand: 'Lexar', line: 'PROFESSIONAL 1800x', speed: '270 MB/s', capacity: '64 GB', bus: 'II', video: 'V60',
      body: '#121212', lineColor: '#f2c230', brandColor: '#f2c230', band: '#2a2a2a', bandText: '#f2c230', strip: '#d9d9d9',
      url: 'https://www.pccomponentes.com/lexar-professional-1800x-tarjeta-sdxc-64gb-uhs-ii-u3-v60-clase-10'
    },
    {
      id: 'lxsilver', name: 'Lexar Professional SILVER PLUS 128 GB', sub: 'SDXC · UHS-I · U3 · V30 · C10 · 205 MB/s',
      brand: 'Lexar', line: 'SILVER PLUS', speed: '205 MB/s', capacity: '128 GB', bus: 'I', video: 'V30',
      body: '#8d939b', lineColor: '#ffffff', brandColor: '#1b1b1b', band: '#3b3f45', bandText: '#e8e8e8', strip: '#f0f0f0', silver: true,
      url: 'https://www.pccomponentes.com/tarjeta-sd-lexar-professional-silver-plus-128gb-uhs-i-u3-v30-205mb-s-resistente'
    },
    {
      id: 'sdxplus', name: 'SanDisk Extreme PLUS 64 GB', sub: 'SDXC · UHS-I · U3 · V30 · C10 · 170 MB/s',
      brand: 'SanDisk', line: 'Extreme PLUS', speed: '170 MB/s', capacity: '64 GB', bus: 'I', video: 'V30',
      body: '#1a1a1a', lineColor: '#d4a017', brandColor: '#d9d9d9', band: '#a3121e', bandText: '#ffffff', strip: '#e6e6e6',
      url: 'https://www.pccomponentes.com/tarjeta-sdxc-sandisk-sdsdxw2-064g-gncin-64-gb-extreme-plus-170-mb-s-v30-u3'
    }
  ];
  const SCORED = CARDS.filter(c => !c.example);
  const CW = 240, CH = 300;

  /* ---------- Dibujo SVG de la tarjeta ---------- */
  function cardSVG(c) {
    const fg = c.silver ? '#1b1b1b' : '#f2f2f2';
    const shape = 'M0,10 Q0,0 10,0 L192,0 L240,48 L240,290 Q240,300 230,300 L10,300 Q0,300 0,290 Z';
    let o = `<svg class="board" width="${CW}" height="${CH}" viewBox="0 0 ${CW} ${CH}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g-body-${c.id}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${c.body}"/><stop offset=".55" stop-color="${shade(c.body, 18)}"/><stop offset="1" stop-color="${shade(c.body, -10)}"/>
        </linearGradient>
        <clipPath id="clip-${c.id}"><path d="${shape}"/></clipPath>
      </defs>
      <path d="${shape}" fill="url(#g-body-${c.id})" stroke="#000" stroke-opacity=".5"/>
      <g clip-path="url(#clip-${c.id})">
        <rect x="14" y="208" width="212" height="26" rx="2" fill="${c.strip}"/>
        <line x1="22" y1="226" x2="218" y2="226" stroke="#9a9a9a" stroke-width="1"/>
        <rect x="0" y="240" width="240" height="60" fill="${c.band}"/>
        <path d="M0,240 L240,240" stroke="#000" stroke-opacity=".3"/>
      </g>
      <!-- Ranuras de agarre -->
      ${[0, 1, 2, 3, 4].map(i => `<rect x="${80 + i * 18}" y="292" width="10" height="4" rx="1" fill="#000" opacity=".35"/>`).join('')}
      <!-- Pestaña de bloqueo -->
      <rect x="-3" y="104" width="7" height="34" rx="1.5" fill="#cfd3d8" stroke="#666"/>
      <rect x="-3" y="106" width="7" height="12" rx="1" fill="#9aa0a6"/>
      <g transform="translate(14,126)" fill="none" stroke="${fg}" stroke-width="1.4">
        <path d="M0,4 v-3 a3,3 0 0 1 6,0 v3"/><rect x="-1.5" y="4" width="9" height="7" rx="1" fill="${fg}"/>
      </g>
      <path d="M14,112 l3,-5 l3,5 z" fill="${fg}"/>
      <!-- Marca y modelo -->
      <text x="24" y="44" font-size="15" font-family="Georgia, serif" fill="${c.brandColor}">${c.brand}</text>
      <text x="24" y="72" font-size="${c.line.length > 13 ? 17 : 24}" font-weight="bold" font-family="Arial, sans-serif" fill="${c.lineColor}">${c.line}</text>
      <!-- Velocidad máxima -->
      <text x="24" y="106" font-size="17" font-weight="bold" font-family="Arial, sans-serif" fill="${fg}">${c.speed.replace(' MB/s', '')}<tspan font-size="11"> MB/s</tspan></text>
      <!-- Logo SD + XC -->
      <g font-family="Arial Black, Arial, sans-serif" font-weight="900" fill="${fg}" font-style="italic">
        <text x="166" y="112" font-size="20">S</text><text x="181" y="112" font-size="20">D</text>
        <text x="168" y="130" font-size="13">X</text><text x="181" y="130" font-size="13">C</text>
      </g>
      <!-- Interfaz del bus (numeral romano) -->
      <text x="224" y="131" font-size="16" font-family="Times New Roman, serif" font-weight="bold" fill="${fg}" text-anchor="middle">${c.bus}</text>
      <!-- Clase UHS (U3) -->
      <g transform="translate(150,140)">
        <path d="M2,0 v12 a8,8 0 0 0 16,0 v-12" fill="none" stroke="${fg}" stroke-width="2"/>
        <text x="10" y="17" font-size="11" font-weight="bold" font-family="Arial" fill="${fg}" text-anchor="middle">3</text>
      </g>
      <!-- Clase de velocidad (C10) -->
      <g transform="translate(204,152)">
        <path d="M7,-9 A10,10 0 1 0 10,6" fill="none" stroke="${fg}" stroke-width="2"/>
        <text x="0" y="4" font-size="10" font-weight="bold" font-family="Arial" fill="${fg}" text-anchor="middle">10</text>
      </g>`;
    if (c.video) o += `<text x="112" y="157" font-size="15" font-weight="bold" font-style="italic" font-family="Arial" fill="${fg}">${c.video}</text>`;
    o += `
      <!-- Capacidad -->
      <text x="24" y="196" font-size="34" font-weight="bold" font-family="Arial, sans-serif" fill="${c.silver ? '#1b1b1b' : c.band === '#2a2a2a' ? '#f2c230' : '#e8333f'}">${c.capacity.replace(' GB', '')}<tspan font-size="18"> GB</tspan></text>
      <!-- Marca en la banda inferior -->
      <text x="120" y="280" font-size="30" font-family="Georgia, serif" fill="${c.bandText}" text-anchor="middle">${c.brand}</text>
    </svg>`;
    return o;
  }
  function shade(hex, p) {
    const n = parseInt(hex.slice(1), 16);
    const f = v => Math.max(0, Math.min(255, v + p));
    return '#' + [f(n >> 16), f((n >> 8) & 255), f(n & 255)].map(v => v.toString(16).padStart(2, '0')).join('');
  }

  // Texto explicativo de cada componente para una tarjeta
  function explain(c, k) {
    const L = t();
    switch (k) {
      case 'model': return `${c.brand} ${c.line}`;
      case 'bus': return L.bus[c.bus];
      case 'cls': return L.cls;
      case 'uhs': return L.uhs;
      case 'lock': return L.lock;
      case 'max': return L.max(c.speed);
      case 'cap': return L.cap(c.capacity);
      case 'code': return L.code;
    }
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
      const tm = ac.currentTime;
      const o1 = ac.createOscillator(), g1 = ac.createGain();
      o1.type = 'sine'; o1.frequency.setValueAtTime(880, tm); o1.frequency.exponentialRampToValueAtTime(1760, tm + 0.12);
      g1.gain.setValueAtTime(0.18, tm); g1.gain.exponentialRampToValueAtTime(0.001, tm + 0.35);
      o1.connect(g1); g1.connect(ac.destination);
      o1.start(tm); o1.stop(tm + 0.35);
    } catch (e) { /* sin audio */ }
  }
  function flash() {
    const f = $('#flash');
    if (!f) return;
    f.classList.add('on');
    setTimeout(() => f.classList.remove('on'), 300);
  }

  /* ---------- Estado y pantallas ---------- */
  let player = '', scores = [], cur = 0, state = null, view = intro, practice = false;

  function header(title, right) {
    const h = el('div', 'head', null, `<div class="head-left"><h1>${esc(title)}</h1></div>
      <div class="head-right"><span class="badge-pill">${esc(right || '')}</span>
      <select class="langs" aria-label="Idioma / Language">${LANG_NAMES.map(([k, c, n]) => `<option value="${k}"${k === lang ? ' selected' : ''}>${c} · ${n}</option>`).join('')}</select></div>`);
    h.querySelector('.langs').onchange = e => {
      lang = e.target.value;
      try { localStorage.setItem('idioma-juegos', lang); } catch (e) { /* nada */ }
      document.documentElement.lang = lang === 'va' ? 'ca-ES-valencia' : lang;
      view();
    };
    return h;
  }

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
    let best = null, bd2 = 30 * 30;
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
    tlLang();
    view = intro;
    const L = t();
    screen.innerHTML = '';
    screen.append(header(L.title, L.tag));
    const d = el('div', 'intro', null, `
      <div class="intro-card">
        <h2>${esc(L.h2)}</h2>
        <p class="intro-desc">${esc(L.desc)}</p>
        <div class="boards-grid">
          ${CARDS.map((c, i) => `
            <div class="board-card${c.example ? ' is-example' : ''}">
              <span class="board-num">0${i + 1}</span>
              <div class="board-info">
                <strong>${esc(c.name)}</strong>
                <small>${esc(c.example ? L.example : L.toSolve)} · ${esc(c.sub)}</small>
              </div>
            </div>`).join('')}
        </div>
        <div class="player-input-wrap">
          <label for="pname">${esc(L.pname)}</label>
          <input id="pname" maxlength="30" autocomplete="off" placeholder="${esc(L.ph)}" value="${esc(player)}">
        </div>
      </div>`);
    screen.append(d);
    const go = el('button', 'nbtn', { left: '250px', top: '426px', width: '140px', height: '38px' }, esc(L.start));
    go.type = 'button';
    go.onclick = () => {
      player = $('#pname').value.trim();
      scores = []; cur = 0; practice = false;
      showCard();
    };
    screen.append(go);
    // (4)(5) nivel de tiempo y vídeo «Cómo se juega»
    const tl = el('div', 'tl-intro', { left: '0px', top: '364px', width: '640px' });
    tl.append(TIEMPO.selector(), botonVideo());
    screen.append(tl);
    $('#pname').addEventListener('keydown', e => { if (e.key === 'Enter') go.click(); });
  }

  const OX = 112, OY = 58;

  function showCard() {
    tlLang();
    view = showCard;
    const c = CARDS[cur], L = t();
    if (c.example && !practice) return showExample();
    screen.innerHTML = '';
    const badge = c.example ? L.practiceNote : `${L.card} ${cur + 1} / ${CARDS.length}`;
    screen.append(header(c.name, badge));
    const fl = el('div'); fl.id = 'flash'; screen.append(fl);
    screen.append(el('div', 'board-wrap', { left: OX + 'px', top: OY + 'px', width: CW + 'px', height: CH + 'px' }, cardSVG(c)));
    screen.append(el('div', 'sub', null, `<b>${esc(c.name)}</b> · ${esc(c.sub)}`));

    const markers = KEYS.map(k => {
      const [cx, cy] = POS[k];
      const m = { key: k, x: OX + cx, y: OY + cy, by: null, el: el('div', 'mk', { left: OX + cx - 11 + 'px', top: OY + cy - 11 + 'px' }) };
      screen.append(m.el);
      return m;
    });
    const labels = shuffle(KEYS).map((k, i) => {
      const hx = 470, hy = 60 + i * 34;
      const l = el('div', 'label', null, esc(L.names[k]));
      l.dataset.k = k;
      px(l, hx, hy);
      l._pos = { x: hx, y: hy }; l._m = null;
      screen.append(l);
      attach(l);
      return l;
    });

    if (c.example) {
      const sol = el('button', 'nbtn ghost', { left: '470px', top: '400px', width: '156px', height: '30px' }, esc(L.solution));
      sol.type = 'button';
      sol.onclick = () => { practice = false; showCard(); };
      screen.append(sol);
    }
    const last = cur === CARDS.length - 1;
    const nb = el('button', 'nbtn', { left: '470px', top: '440px', width: '156px', height: '32px' }, esc(last ? L.results : L.next));
    nb.type = 'button';
    nb.onclick = finishCard;
    screen.append(nb);

    state = { c, markers, labels, z: 10 };
    // (4) cuenta atrás por etiqueta (se muestra en la cabecera)
    const hud = TIEMPO.crearHud();
    const hr = screen.querySelector('.head-right');
    if (hr) hr.prepend(hud);
    const st = state;
    TIEMPO.iniciar(hud, () => { avisoTiempo(screen); setTimeout(() => { if (state === st) finishCard(); }, 1300); });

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
        let best = null, bd2 = 24 * 24;
        for (const m of markers) {
          const dd = (m.x - mx) ** 2 + (m.y - my) ** 2;
          if (dd < bd2 && (!m.by || m.by === l)) { bd2 = dd; best = m; }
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
        if (l._m) { l._m.by = null; l._m = null; }
        if (best) {
          best.by = l; l._m = best;
          const x = Math.max(0, Math.min(640 - 150, best.x - 75)), y = best.y - 12;
          l._pos = { x, y }; px(l, x, y);
          l.classList.add('placed');
          if (best.key === l.dataset.k && prev.m !== best) { ding(); flash(); }
        } else if (prev.m && !prev.m.by) {
          prev.m.by = l; l._m = prev.m;
          l._pos = { x: prev.x, y: prev.y }; px(l, prev.x, prev.y);
        } else {
          l._pos = { x: prev.x, y: prev.y }; px(l, prev.x, prev.y);
        }
        if (!l._m) l.classList.remove('placed');
      };
      l.addEventListener('pointerup', end);
      l.addEventListener('pointercancel', end);
      l._aplicar = aplicar;
    }
  }

  // Tarjeta 1: ejemplo resuelto con numeración y explicaciones
  function showExample() {
    view = showCard;
    const c = CARDS[cur], L = t();
    screen.innerHTML = '';
    screen.append(header(c.name, L.exBadge));
    screen.append(el('div', 'board-wrap', { left: '30px', top: OY + 'px', width: CW + 'px', height: CH + 'px' }, cardSVG(c)));
    KEYS.forEach(k => {
      const [cx, cy] = POS[k];
      screen.append(el('div', 'num', { left: 30 + cx - 9 + 'px', top: OY + cy - 9 + 'px' }, EX_NUM[k]));
    });
    screen.append(el('div', 'sub', { width: '250px', whiteSpace: 'normal' }, `<b>${esc(c.name)}</b><br>${esc(c.sub)}`));
    const items = KEYS.slice().sort((a, b) => EX_NUM[a] - EX_NUM[b]).map(k =>
      `<li><span class="n">${EX_NUM[k]}</span><div><strong>${esc(L.names[k])}</strong><small>${esc(explain(c, k))}</small></div></li>`).join('');
    screen.append(el('ol', 'expl', null, items));
    const pr = el('button', 'nbtn ghost', { left: '290px', top: '440px', width: '156px', height: '32px' }, esc(L.practice));
    pr.type = 'button';
    pr.onclick = () => { practice = true; showCard(); };
    screen.append(pr);
    const nb = el('button', 'nbtn', { left: '466px', top: '440px', width: '156px', height: '32px' }, esc(L.next));
    nb.type = 'button';
    nb.onclick = () => { practice = false; cur++; showCard(); };
    screen.append(nb);
    state = null;
  }

  function finishCard() {
    TIEMPO.parar();
    seleccionarDbl(null);
    const c = CARDS[cur];
    if (!c.example) {
      const hits = state.markers.filter(m => m.by && m.by.dataset.k === m.key).length;
      scores[SCORED.indexOf(c)] = hits * 100 / state.markers.length;
    }
    practice = false;
    if (cur < CARDS.length - 1) { cur++; showCard(); } else results();
  }

  function results() {
    TIEMPO.parar();
    view = results;
    const L = t();
    screen.innerHTML = '';
    screen.append(header(L.resTitle, player || L.eval));
    const sc = SCORED.map((_, i) => scores[i] || 0);
    const avg = Math.round(sc.reduce((a, b) => a + b, 0) / SCORED.length);
    const tier = L.tiers[avg >= 90 ? 0 : avg >= 70 ? 1 : avg >= 50 ? 2 : 3];
    const rows = SCORED.map((c, i) => `
      <tr>
        <td><div class="res-board"><strong>${esc(c.name)}</strong><small>${esc(c.sub)}</small></div></td>
        <td><div class="bar-wrap"><div class="bar-fill" style="width:${Math.round(sc[i])}%"></div></div></td>
        <td class="res-score">${Math.round(sc[i])}%</td>
      </tr>`).join('');
    screen.append(el('div', 'res', null, `
      <div class="res-card">
        <h2>${player ? esc(L.resOf + player) : esc(L.resTest)}</h2>
        <div class="res-badge">${esc(tier)}</div>
        <table>${rows}
          <tr class="avg">
            <td><strong>${esc(L.avg)}</strong></td>
            <td><div class="bar-wrap"><div class="bar-fill avg-fill" style="width:${avg}%"></div></div></td>
            <td class="res-score">${avg}%</td>
          </tr>
        </table>
      </div>`));
    const again = el('button', 'nbtn', { left: '260px', top: '426px', width: '120px', height: '36px' }, esc(L.restart));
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

  document.documentElement.lang = lang === 'va' ? 'ca-ES-valencia' : lang;
  window.__app = { CARDS, get state() { return state; }, finishCard, get scores() { return scores; }, intro };
  intro();
})();
