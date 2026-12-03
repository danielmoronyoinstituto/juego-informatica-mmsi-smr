/* ==========================================================================
   Ratones 2026 — Test de componentes (motor común «Juegos de componentes 2026»)
   Escenario 640 × 480 px con escalado responsive. Tecnología web básica:
   index.html + style.css + app.js + images/*.svg.
   Reglas comunes con el resto de juegos de la colección:
     · arrastrar o hacer un clic en una etiqueta y pulsar su marcador;
     · niveles de tiempo por etiqueta: 20 s, 1 min o sin tiempo;
     · clic derecho bloqueado; vídeo «Cómo se juega»; 25 idiomas (ES · VA · EN y lenguas oficiales de la UE).
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------------ datos del juego */
  const DATA = {
    "title": {
      "es": "Ratones 2026",
      "va": "Ratolins 2026",
      "en": "Mice 2026",
      "bg": "Мишки 2026",
      "cs": "Myši 2026",
      "da": "Mus 2026",
      "de": "Mäuse 2026",
      "el": "Ποντίκια 2026",
      "et": "Hiired 2026",
      "fi": "Hiiret 2026",
      "fr": "Souris 2026",
      "ga": "Lucha 2026",
      "hr": "Miševi 2026",
      "hu": "Egerek 2026",
      "it": "Mouse 2026",
      "lt": "Pelės 2026",
      "lv": "Peles 2026",
      "mt": "Maws 2026",
      "nl": "Muizen 2026",
      "pl": "Myszy 2026",
      "pt": "Ratos 2026",
      "ro": "Mouse-uri 2026",
      "sk": "Myši 2026",
      "sl": "Miške 2026",
      "sv": "Möss 2026"
    },
    "h2": {
      "es": "Identifica las partes de un ratón",
      "va": "Identifica les parts d'un ratolí",
      "en": "Identify the parts of a mouse",
      "bg": "Разпознай частите на мишка",
      "cs": "Rozpoznej části myši",
      "da": "Identificér delene på en mus",
      "de": "Bestimme die Teile einer Maus",
      "el": "Αναγνώρισε τα μέρη ενός ποντικιού",
      "et": "Tuvasta hiire osad",
      "fi": "Tunnista hiiren osat",
      "fr": "Identifie les parties d'une souris",
      "ga": "Aithin codanna luiche",
      "hr": "Prepoznaj dijelove miša",
      "hu": "Ismerd fel egy egér részeit",
      "it": "Identifica le parti di un mouse",
      "lt": "Atpažink pelės dalis",
      "lv": "Atpazīsti peles daļas",
      "mt": "Identifika l-partijiet ta' maws",
      "nl": "Herken de onderdelen van een muis",
      "pl": "Rozpoznaj części myszy",
      "pt": "Identifica as partes de um rato",
      "ro": "Identifică părțile unui mouse",
      "sk": "Rozpoznaj časti myši",
      "sl": "Prepoznaj dele miške",
      "sv": "Identifiera delarna på en mus"
    },
    "desc": {
      "es": "Los 3 ratones más vendidos en PcComponentes, vistos desde arriba y por debajo. Coloca cada etiqueta sobre su botón, sensor o pieza.",
      "va": "Els 3 ratolins més venuts a PcComponentes, vistos des de dalt i per davall. Col·loca cada etiqueta sobre el seu botó, sensor o peça.",
      "en": "The 3 best-selling mice at PcComponentes, seen from above and below. Place each label on its button, sensor or part.",
      "bg": "3-те най-продавани мишки в PcComponentes, отгоре и отдолу. Постави всеки етикет на бутона, сензора или частта му.",
      "cs": "3 nejprodávanější myši v PcComponentes, pohled shora i zespodu. Umísti každý štítek na jeho tlačítko, snímač nebo díl.",
      "da": "De 3 mest solgte mus hos PcComponentes set fra oven og neden. Sæt hver etiket på sin knap, sensor eller del.",
      "de": "Die 3 meistverkauften Mäuse bei PcComponentes, von oben und unten. Setze jedes Etikett auf seine Taste, seinen Sensor oder sein Teil.",
      "el": "Τα 3 πιο πολυπώλητα ποντίκια στο PcComponentes, από πάνω και από κάτω. Βάλε κάθε ετικέτα στο κουμπί, τον αισθητήρα ή το εξάρτημά της.",
      "et": "PcComponentesi 3 enimmüüdud hiirt ülalt ja alt. Pane iga silt oma nupule, andurile või osale.",
      "fi": "PcComponentesin 3 myydyintä hiirtä ylhäältä ja alhaalta. Sijoita jokainen tarra oikeaan painikkeeseen, anturiin tai osaan.",
      "fr": "Les 3 souris les plus vendues chez PcComponentes, vues de dessus et de dessous. Place chaque étiquette sur son bouton, capteur ou pièce.",
      "ga": "Na 3 luch is mó díol ag PcComponentes, ó thuas agus ó thíos. Cuir gach lipéad ar a chnaipe, a bhraiteoir nó a pháirt.",
      "hr": "3 najprodavanija miša u PcComponentesu, odozgo i odozdo. Postavi svaku oznaku na njezin gumb, senzor ili dio.",
      "hu": "A PcComponentes 3 legkelendőbb egere felülről és alulról. Tedd minden címkét a megfelelő gombra, érzékelőre vagy alkatrészre.",
      "it": "I 3 mouse più venduti su PcComponentes, visti dall'alto e dal basso. Metti ogni etichetta sul suo pulsante, sensore o pezzo.",
      "lt": "3 perkamiausios PcComponentes pelės iš viršaus ir apačios. Padėk kiekvieną etiketę ant jos mygtuko, jutiklio ar detalės.",
      "lv": "3 PcComponentes vispārdotākās peles no augšas un apakšas. Novieto katru etiķeti uz tās pogas, sensora vai detaļas.",
      "mt": "It-3 maws l-aktar mibjugħa f'PcComponentes, minn fuq u minn taħt. Poġġi kull tikketta fuq il-buttuna, is-sensur jew il-biċċa tagħha.",
      "nl": "De 3 best verkochte muizen bij PcComponentes, van boven en onder gezien. Zet elk label op zijn knop, sensor of onderdeel.",
      "pl": "3 najlepiej sprzedające się myszy w PcComponentes, widziane z góry i od spodu. Umieść każdą etykietę na przycisku, czujniku lub elemencie.",
      "pt": "Os 3 ratos mais vendidos na PcComponentes, vistos de cima e de baixo. Coloca cada etiqueta no seu botão, sensor ou peça.",
      "ro": "Cele 3 mouse-uri cele mai vândute la PcComponentes, văzute de sus și de jos. Pune fiecare etichetă pe butonul, senzorul sau piesa ei.",
      "sk": "3 najpredávanejšie myši v PcComponentes, pohľad zhora aj zospodu. Umiestni každý štítok na jeho tlačidlo, snímač alebo diel.",
      "sl": "3 najbolj prodajane miške pri PcComponentes, od zgoraj in od spodaj. Postavi vsako oznako na njen gumb, senzor ali del.",
      "sv": "De 3 mest sålda mössen hos PcComponentes, sedda uppifrån och underifrån. Sätt varje etikett på rätt knapp, sensor eller del."
    },
    "fecha": "diciembre 2026",
    "fechas": {
      "es": "diciembre 2026",
      "va": "desembre 2026",
      "en": "December 2026",
      "bg": "Декември 2026",
      "cs": "Prosinec 2026",
      "da": "December 2026",
      "de": "Dezember 2026",
      "el": "Δεκέμβριος 2026",
      "et": "Detsember 2026",
      "fi": "Joulukuu 2026",
      "fr": "Décembre 2026",
      "ga": "Nollaig 2026",
      "hr": "Prosinac 2026",
      "hu": "2026. december",
      "it": "Dicembre 2026",
      "lt": "2026 m. gruodis",
      "lv": "2026. gada decembris",
      "mt": "Diċembru 2026",
      "nl": "December 2026",
      "pl": "Grudzień 2026",
      "pt": "Dezembro de 2026",
      "ro": "Decembrie 2026",
      "sk": "December 2026",
      "sl": "December 2026",
      "sv": "December 2026"
    },
    "parts": {
      "bizq": {
        "es": "Botón izquierdo",
        "va": "Botó esquerre",
        "en": "Left button",
        "bg": "Ляв бутон",
        "cs": "Levé tlačítko",
        "da": "Venstre knap",
        "de": "Linke Taste",
        "el": "Αριστερό κουμπί",
        "et": "Vasak nupp",
        "fi": "Vasen painike",
        "fr": "Bouton gauche",
        "ga": "Cnaipe clé",
        "hr": "Lijevi gumb",
        "hu": "Bal gomb",
        "it": "Tasto sinistro",
        "lt": "Kairysis mygtukas",
        "lv": "Kreisā poga",
        "mt": "Buttuna tax-xellug",
        "nl": "Linkerknop",
        "pl": "Lewy przycisk",
        "pt": "Botão esquerdo",
        "ro": "Buton stânga",
        "sk": "Ľavé tlačidlo",
        "sl": "Levi gumb",
        "sv": "Vänsterknapp"
      },
      "bder": {
        "es": "Botón derecho",
        "va": "Botó dret",
        "en": "Right button",
        "bg": "Десен бутон",
        "cs": "Pravé tlačítko",
        "da": "Højre knap",
        "de": "Rechte Taste",
        "el": "Δεξί κουμπί",
        "et": "Parem nupp",
        "fi": "Oikea painike",
        "fr": "Bouton droit",
        "ga": "Cnaipe deas",
        "hr": "Desni gumb",
        "hu": "Jobb gomb",
        "it": "Tasto destro",
        "lt": "Dešinysis mygtukas",
        "lv": "Labā poga",
        "mt": "Buttuna tal-lemin",
        "nl": "Rechterknop",
        "pl": "Prawy przycisk",
        "pt": "Botão direito",
        "ro": "Buton dreapta",
        "sk": "Pravé tlačidlo",
        "sl": "Desni gumb",
        "sv": "Högerknapp"
      },
      "rueda": {
        "es": "Rueda de desplazamiento",
        "va": "Roda de desplaçament",
        "en": "Scroll wheel",
        "bg": "Колелце за превъртане",
        "cs": "Kolečko",
        "da": "Rullehjul",
        "de": "Scrollrad",
        "el": "Ροδέλα κύλισης",
        "et": "Kerimisratas",
        "fi": "Vierityspyörä",
        "fr": "Molette de défilement",
        "ga": "Roth scrollaithe",
        "hr": "Kotačić za pomicanje",
        "hu": "Görgő",
        "it": "Rotella di scorrimento",
        "lt": "Slinkties ratukas",
        "lv": "Ritināšanas ritenītis",
        "mt": "Rota tal-iscroll",
        "nl": "Scrollwiel",
        "pl": "Kółko przewijania",
        "pt": "Roda de deslocamento",
        "ro": "Rotiță de derulare",
        "sk": "Koliesko",
        "sl": "Drsno kolesce",
        "sv": "Rullhjul"
      },
      "dpi": {
        "es": "Botón de DPI",
        "va": "Botó de DPI",
        "en": "DPI button",
        "bg": "Бутон DPI",
        "cs": "Tlačítko DPI",
        "da": "DPI-knap",
        "de": "DPI-Taste",
        "el": "Κουμπί DPI",
        "et": "DPI-nupp",
        "fi": "DPI-painike",
        "fr": "Bouton DPI",
        "ga": "Cnaipe DPI",
        "hr": "Gumb DPI",
        "hu": "DPI-gomb",
        "it": "Tasto DPI",
        "lt": "DPI mygtukas",
        "lv": "DPI poga",
        "mt": "Buttuna DPI",
        "nl": "DPI-knop",
        "pl": "Przycisk DPI",
        "pt": "Botão de DPI",
        "ro": "Buton DPI",
        "sk": "Tlačidlo DPI",
        "sl": "Gumb DPI",
        "sv": "DPI-knapp"
      },
      "laterales": {
        "es": "Botones laterales",
        "va": "Botons laterals",
        "en": "Side buttons",
        "bg": "Странични бутони",
        "cs": "Boční tlačítka",
        "da": "Sideknapper",
        "de": "Seitentasten",
        "el": "Πλαϊνά κουμπιά",
        "et": "Külgnupud",
        "fi": "Sivupainikkeet",
        "fr": "Boutons latéraux",
        "ga": "Cnaipí taoibh",
        "hr": "Bočni gumbi",
        "hu": "Oldalgombok",
        "it": "Tasti laterali",
        "lt": "Šoniniai mygtukai",
        "lv": "Sānu pogas",
        "mt": "Buttuni tal-ġenb",
        "nl": "Zijknoppen",
        "pl": "Przyciski boczne",
        "pt": "Botões laterais",
        "ro": "Butoane laterale",
        "sk": "Bočné tlačidlá",
        "sl": "Stranski gumbi",
        "sv": "Sidoknappar"
      },
      "sensor": {
        "es": "Sensor óptico HERO",
        "va": "Sensor òptic HERO",
        "en": "HERO optical sensor",
        "bg": "Оптичен сензор HERO",
        "cs": "Optický snímač HERO",
        "da": "HERO optisk sensor",
        "de": "Optischer HERO-Sensor",
        "el": "Οπτικός αισθητήρας HERO",
        "et": "HERO optiline andur",
        "fi": "HERO-optinen anturi",
        "fr": "Capteur optique HERO",
        "ga": "Braiteoir optúil HERO",
        "hr": "Optički senzor HERO",
        "hu": "HERO optikai érzékelő",
        "it": "Sensore ottico HERO",
        "lt": "HERO optinis jutiklis",
        "lv": "HERO optiskais sensors",
        "mt": "Sensur ottiku HERO",
        "nl": "HERO optische sensor",
        "pl": "Czujnik optyczny HERO",
        "pt": "Sensor ótico HERO",
        "ro": "Senzor optic HERO",
        "sk": "Optický snímač HERO",
        "sl": "Optični senzor HERO",
        "sv": "HERO optisk sensor"
      },
      "pies": {
        "es": "Pies de PTFE",
        "va": "Peus de PTFE",
        "en": "PTFE feet",
        "bg": "PTFE плъзгачи",
        "cs": "Kluzné nožky PTFE",
        "da": "PTFE-fødder",
        "de": "PTFE-Gleitfüße",
        "el": "Πέλματα PTFE",
        "et": "PTFE-tallad",
        "fi": "PTFE-liukutassut",
        "fr": "Patins en PTFE",
        "ga": "Cosa PTFE",
        "hr": "Klizači PTFE",
        "hu": "PTFE csúszótalpak",
        "it": "Piedini in PTFE",
        "lt": "PTFE slydikliai",
        "lv": "PTFE slīdņi",
        "mt": "Saqajn PTFE",
        "nl": "PTFE-voetjes",
        "pl": "Ślizgacze PTFE",
        "pt": "Pés de PTFE",
        "ro": "Patine PTFE",
        "sk": "Klzné nožičky PTFE",
        "sl": "Drsniki PTFE",
        "sv": "PTFE-fötter"
      },
      "interruptor": {
        "es": "Interruptor de encendido",
        "va": "Interruptor d'encesa",
        "en": "Power switch",
        "bg": "Превключвател за включване",
        "cs": "Vypínač",
        "da": "Tænd/sluk-kontakt",
        "de": "Ein-/Aus-Schalter",
        "el": "Διακόπτης λειτουργίας",
        "et": "Toitelüliti",
        "fi": "Virtakytkin",
        "fr": "Interrupteur marche/arrêt",
        "ga": "Lasc cumhachta",
        "hr": "Prekidač za uključivanje",
        "hu": "Bekapcsoló",
        "it": "Interruttore di accensione",
        "lt": "Įjungimo jungiklis",
        "lv": "Ieslēgšanas slēdzis",
        "mt": "Swiċċ tal-enerġija",
        "nl": "Aan/uit-schakelaar",
        "pl": "Włącznik",
        "pt": "Interruptor de ligar",
        "ro": "Comutator de pornire",
        "sk": "Vypínač",
        "sl": "Stikalo za vklop",
        "sv": "Strömbrytare"
      },
      "pesos": {
        "es": "Pesos ajustables",
        "va": "Pesos ajustables",
        "en": "Adjustable weights",
        "bg": "Регулируеми тежести",
        "cs": "Nastavitelná závaží",
        "da": "Justerbare vægte",
        "de": "Einstellbare Gewichte",
        "el": "Ρυθμιζόμενα βάρη",
        "et": "Reguleeritavad raskused",
        "fi": "Säädettävät painot",
        "fr": "Poids réglables",
        "ga": "Meáchain inchoigeartaithe",
        "hr": "Podesivi utezi",
        "hu": "Állítható súlyok",
        "it": "Pesi regolabili",
        "lt": "Reguliuojami svarmenys",
        "lv": "Regulējami atsvari",
        "mt": "Piżijiet aġġustabbli",
        "nl": "Instelbare gewichten",
        "pl": "Regulowane obciążniki",
        "pt": "Pesos ajustáveis",
        "ro": "Greutăți reglabile",
        "sk": "Nastaviteľné závažia",
        "sl": "Nastavljive uteži",
        "sv": "Justerbara vikter"
      },
      "cable": {
        "es": "Cable USB",
        "va": "Cable USB",
        "en": "USB cable",
        "bg": "USB кабел",
        "cs": "Kabel USB",
        "da": "USB-kabel",
        "de": "USB-Kabel",
        "el": "Καλώδιο USB",
        "et": "USB-kaabel",
        "fi": "USB-kaapeli",
        "fr": "Câble USB",
        "ga": "Cábla USB",
        "hr": "USB kabel",
        "hu": "USB-kábel",
        "it": "Cavo USB",
        "lt": "USB kabelis",
        "lv": "USB kabelis",
        "mt": "Kejbil USB",
        "nl": "USB-kabel",
        "pl": "Kabel USB",
        "pt": "Cabo USB",
        "ro": "Cablu USB",
        "sk": "Kábel USB",
        "sl": "Kabel USB",
        "sv": "USB-kabel"
      },
      "puerto": {
        "es": "Puerto de carga USB-C",
        "va": "Port de càrrega USB-C",
        "en": "USB-C charging port",
        "bg": "USB-C порт за зареждане",
        "cs": "Nabíjecí port USB-C",
        "da": "USB-C-opladningsport",
        "de": "USB-C-Ladeanschluss",
        "el": "Θύρα φόρτισης USB-C",
        "et": "USB-C laadimisport",
        "fi": "USB-C-latausportti",
        "fr": "Port de charge USB-C",
        "ga": "Port luchtaithe USB-C",
        "hr": "USB-C port za punjenje",
        "hu": "USB-C töltőport",
        "it": "Porta di ricarica USB-C",
        "lt": "USB-C įkrovimo prievadas",
        "lv": "USB-C uzlādes ports",
        "mt": "Port tal-iċċarġjar USB-C",
        "nl": "USB-C-oplaadpoort",
        "pl": "Port ładowania USB-C",
        "pt": "Porta de carregamento USB-C",
        "ro": "Port de încărcare USB-C",
        "sk": "Nabíjací port USB-C",
        "sl": "Polnilna vrata USB-C",
        "sv": "USB-C-laddport"
      }
    },
    "products": [
      {
        "id": "g305",
        "name": "Logitech G305 LIGHTSPEED",
        "sub": {
          "es": "Inalámbrico · 12 000 DPI · sensor HERO",
          "va": "Sense fil · 12 000 DPI · sensor HERO",
          "en": "Wireless · 12,000 DPI · HERO sensor",
          "bg": "Безжична · 12 000 DPI · сензор HERO",
          "cs": "Bezdrátová · 12 000 DPI · snímač HERO",
          "da": "Trådløs · 12.000 DPI · HERO-sensor",
          "de": "Kabellos · 12.000 DPI · HERO-Sensor",
          "el": "Ασύρματο · 12.000 DPI · αισθητήρας HERO",
          "et": "Juhtmeta · 12 000 DPI · HERO andur",
          "fi": "Langaton · 12 000 DPI · HERO-anturi",
          "fr": "Sans fil · 12 000 DPI · capteur HERO",
          "ga": "Gan sreang · 12,000 DPI · braiteoir HERO",
          "hr": "Bežični · 12.000 DPI · senzor HERO",
          "hu": "Vezeték nélküli · 12 000 DPI · HERO érzékelő",
          "it": "Wireless · 12.000 DPI · sensore HERO",
          "lt": "Belaidė · 12 000 DPI · HERO jutiklis",
          "lv": "Bezvadu · 12 000 DPI · HERO sensors",
          "mt": "Mingħajr fili · 12,000 DPI · sensur HERO",
          "nl": "Draadloos · 12.000 DPI · HERO-sensor",
          "pl": "Bezprzewodowa · 12 000 DPI · czujnik HERO",
          "pt": "Sem fios · 12 000 DPI · sensor HERO",
          "ro": "Wireless · 12.000 DPI · senzor HERO",
          "sk": "Bezdrôtová · 12 000 DPI · snímač HERO",
          "sl": "Brezžična · 12.000 DPI · senzor HERO",
          "sv": "Trådlös · 12 000 DPI · HERO-sensor"
        },
        "url": "https://www.pccomponentes.com/ratones",
        "img": "logitech-g305.svg",
        "parts": [
          "bizq",
          "bder",
          "rueda",
          "dpi",
          "laterales",
          "sensor",
          "pies",
          "interruptor"
        ],
        "pos": {
          "bizq": [
            80,
            100
          ],
          "bder": [
            140,
            100
          ],
          "rueda": [
            110,
            90
          ],
          "dpi": [
            110,
            127
          ],
          "laterales": [
            59.0,
            178
          ],
          "sensor": [
            330,
            165
          ],
          "pies": [
            330,
            66
          ],
          "interruptor": [
            330,
            225
          ]
        }
      },
      {
        "id": "gprox2",
        "name": "Logitech G PRO X SUPERLIGHT 2",
        "sub": {
          "es": "Inalámbrico · 44 000 DPI · 60 g",
          "va": "Sense fil · 44 000 DPI · 60 g",
          "en": "Wireless · 44,000 DPI · 60 g",
          "bg": "Безжична · 44 000 DPI · 60 g",
          "cs": "Bezdrátová · 44 000 DPI · 60 g",
          "da": "Trådløs · 44.000 DPI · 60 g",
          "de": "Kabellos · 44.000 DPI · 60 g",
          "el": "Ασύρματο · 44.000 DPI · 60 g",
          "et": "Juhtmeta · 44 000 DPI · 60 g",
          "fi": "Langaton · 44 000 DPI · 60 g",
          "fr": "Sans fil · 44 000 DPI · 60 g",
          "ga": "Gan sreang · 44,000 DPI · 60 g",
          "hr": "Bežični · 44.000 DPI · 60 g",
          "hu": "Vezeték nélküli · 44 000 DPI · 60 g",
          "it": "Wireless · 44.000 DPI · 60 g",
          "lt": "Belaidė · 44 000 DPI · 60 g",
          "lv": "Bezvadu · 44 000 DPI · 60 g",
          "mt": "Mingħajr fili · 44,000 DPI · 60 g",
          "nl": "Draadloos · 44.000 DPI · 60 g",
          "pl": "Bezprzewodowa · 44 000 DPI · 60 g",
          "pt": "Sem fios · 44 000 DPI · 60 g",
          "ro": "Wireless · 44.000 DPI · 60 g",
          "sk": "Bezdrôtová · 44 000 DPI · 60 g",
          "sl": "Brezžična · 44.000 DPI · 60 g",
          "sv": "Trådlös · 44 000 DPI · 60 g"
        },
        "url": "https://www.pccomponentes.com/ratones",
        "img": "logitech-gpro-superlight2.svg",
        "parts": [
          "bizq",
          "bder",
          "rueda",
          "laterales",
          "puerto",
          "sensor",
          "pies",
          "interruptor"
        ],
        "pos": {
          "bizq": [
            80,
            100
          ],
          "bder": [
            140,
            100
          ],
          "rueda": [
            110,
            90
          ],
          "laterales": [
            62.0,
            178
          ],
          "puerto": [
            110,
            33
          ],
          "sensor": [
            330,
            165
          ],
          "pies": [
            330,
            66
          ],
          "interruptor": [
            330,
            225
          ]
        }
      },
      {
        "id": "g502",
        "name": "Logitech G502 HERO",
        "sub": {
          "es": "Con cable · 25 600 DPI · 11 botones",
          "va": "Amb cable · 25 600 DPI · 11 botons",
          "en": "Wired · 25,600 DPI · 11 buttons",
          "bg": "Кабелна · 25 600 DPI · 11 бутона",
          "cs": "Drátová · 25 600 DPI · 11 tlačítek",
          "da": "Kablet · 25.600 DPI · 11 knapper",
          "de": "Kabelgebunden · 25.600 DPI · 11 Tasten",
          "el": "Ενσύρματο · 25.600 DPI · 11 κουμπιά",
          "et": "Juhtmega · 25 600 DPI · 11 nuppu",
          "fi": "Langallinen · 25 600 DPI · 11 painiketta",
          "fr": "Filaire · 25 600 DPI · 11 boutons",
          "ga": "Sreangaithe · 25,600 DPI · 11 chnaipe",
          "hr": "Žičani · 25.600 DPI · 11 gumba",
          "hu": "Vezetékes · 25 600 DPI · 11 gomb",
          "it": "Con cavo · 25.600 DPI · 11 tasti",
          "lt": "Laidinė · 25 600 DPI · 11 mygtukų",
          "lv": "Ar vadu · 25 600 DPI · 11 pogas",
          "mt": "Bil-wajer · 25,600 DPI · 11-il buttuna",
          "nl": "Bedraad · 25.600 DPI · 11 knoppen",
          "pl": "Przewodowa · 25 600 DPI · 11 przycisków",
          "pt": "Com fio · 25 600 DPI · 11 botões",
          "ro": "Cu fir · 25.600 DPI · 11 butoane",
          "sk": "Drôtová · 25 600 DPI · 11 tlačidiel",
          "sl": "Žična · 25.600 DPI · 11 gumbov",
          "sv": "Trådbunden · 25 600 DPI · 11 knappar"
        },
        "url": "https://www.pccomponentes.com/ratones",
        "img": "logitech-g502-hero.svg",
        "parts": [
          "bizq",
          "bder",
          "rueda",
          "dpi",
          "laterales",
          "cable",
          "sensor",
          "pies",
          "pesos"
        ],
        "pos": {
          "bizq": [
            80,
            100
          ],
          "bder": [
            140,
            100
          ],
          "rueda": [
            110,
            90
          ],
          "dpi": [
            110,
            127
          ],
          "laterales": [
            56.0,
            178
          ],
          "cable": [
            125,
            18
          ],
          "sensor": [
            330,
            165
          ],
          "pies": [
            300,
            70
          ],
          "pesos": [
            330,
            253
          ]
        }
      }
    ]
  };

  /* ------------------------------------------------------------------ textos de la interfaz */
  const UI = {
    es: {
      tag: 'Test interactivo', pname: 'Nombre del participante', ph: 'Escribe tu nombre...',
      start: 'Comenzar', next: 'Siguiente', results: 'Ver resultados', restart: 'Reiniciar',
      prod: 'Producto', resTitle: 'Resultados finales', resOf: 'Resultados de ', resTest: 'Resultados de la prueba',
      avg: 'Promedio global', eval: 'Evaluación', src: 'Más vendidos en PcComponentes',
      tiers: ['Excelente · Experto en hardware', 'Notable · Buen conocimiento', 'Aprobado · Requiere práctica', 'Repaso recomendado'],
      tlTit: 'Tiempo por etiqueta:', sin: 'Sin tiempo', agotado: '⏱ ¡Tiempo agotado!', video: '▶ Cómo se juega',
      hud: 'Tiempo restante para colocar la siguiente etiqueta', nivel: 'Nivel de tiempo', cerrar: 'Cerrar',
      vidTit: 'Vídeo: cómo se juega', fs: 'Pantalla completa', drop: 'Arrastra o pulsa aquí una etiqueta',
      ver: 'Ver en PcComponentes'
    },
    va: {
      tag: 'Test interactiu', pname: 'Nom del participant', ph: 'Escriu el teu nom...',
      start: 'Comença', next: 'Següent', results: 'Mostra els resultats', restart: 'Reinicia',
      prod: 'Producte', resTitle: 'Resultats finals', resOf: 'Resultats de ', resTest: 'Resultats de la prova',
      avg: 'Mitjana global', eval: 'Avaluació', src: 'Més venuts a PcComponentes',
      tiers: ['Excel·lent · Expert en maquinari', 'Notable · Bon coneixement', 'Aprovat · Cal practicar', 'Repàs recomanat'],
      tlTit: 'Temps per etiqueta:', sin: 'Sense temps', agotado: '⏱ S\'ha acabat el temps!', video: '▶ Com es juga',
      hud: 'Temps restant per a col·locar la següent etiqueta', nivel: 'Nivell de temps', cerrar: 'Tanca',
      vidTit: 'Vídeo: com es juga', fs: 'Pantalla completa', drop: 'Arrossega o polsa ací una etiqueta',
      ver: 'Mostra a PcComponentes'
    },
    en: {
      tag: 'Interactive test', pname: 'Participant name', ph: 'Type your name...',
      start: 'Start', next: 'Next', results: 'See results', restart: 'Restart',
      prod: 'Product', resTitle: 'Final results', resOf: 'Results for ', resTest: 'Test results',
      avg: 'Overall average', eval: 'Assessment', src: 'Best sellers at PcComponentes',
      tiers: ['Excellent · Hardware expert', 'Very good · Solid knowledge', 'Pass · Needs practice', 'Review recommended'],
      tlTit: 'Time per label:', sin: 'No limit', agotado: '⏱ Time\'s up!', video: '▶ How to play',
      hud: 'Time left to place the next label', nivel: 'Time level', cerrar: 'Close',
      vidTit: 'Video: how to play', fs: 'Full screen', drop: 'Drag or tap a label here',
      ver: 'View at PcComponentes'
    },
    bg: {"tag":"Интерактивен тест","pname":"Име на участника","ph":"Напиши името си...","start":"Започни","next":"Напред","results":"Виж резултатите","restart":"Започни отначало","prod":"Продукт","resTitle":"Крайни резултати","resOf":"Резултати на ","resTest":"Резултати от теста","avg":"Обща средна оценка","eval":"Оценка","src":"Най-продавани в PcComponentes","tiers":["Отличен · Експерт по хардуер","Много добър · Добри знания","Среден · Нужна е практика","Препоръчва се преговор"],"tlTit":"Време за етикет:","sin":"Без ограничение","agotado":"⏱ Времето изтече!","video":"▶ Как се играе","hud":"Оставащо време за поставяне на следващия етикет","nivel":"Ниво на времето","cerrar":"Затвори","vidTit":"Видео: как се играе","fs":"Цял екран","drop":"Плъзни или докосни тук етикет","ver":"Виж в PcComponentes"},
    cs: {"tag":"Interaktivní test","pname":"Jméno účastníka","ph":"Napiš své jméno...","start":"Začít","next":"Další","results":"Zobrazit výsledky","restart":"Začít znovu","prod":"Produkt","resTitle":"Konečné výsledky","resOf":"Výsledky: ","resTest":"Výsledky testu","avg":"Celkový průměr","eval":"Hodnocení","src":"Nejprodávanější v PcComponentes","tiers":["Výborně · Expert na hardware","Velmi dobře · Dobré znalosti","Dostatečně · Potřebuješ procvičit","Doporučeno zopakovat"],"tlTit":"Čas na štítek:","sin":"Bez limitu","agotado":"⏱ Čas vypršel!","video":"▶ Jak hrát","hud":"Zbývající čas na umístění dalšího štítku","nivel":"Úroveň času","cerrar":"Zavřít","vidTit":"Video: jak hrát","fs":"Celá obrazovka","drop":"Přetáhni nebo sem klepni na štítek","ver":"Zobrazit v PcComponentes"},
    da: {"tag":"Interaktiv test","pname":"Deltagerens navn","ph":"Skriv dit navn...","start":"Start","next":"Næste","results":"Se resultater","restart":"Start forfra","prod":"Produkt","resTitle":"Endelige resultater","resOf":"Resultater for ","resTest":"Testresultater","avg":"Samlet gennemsnit","eval":"Vurdering","src":"Mest solgte hos PcComponentes","tiers":["Fremragende · Hardwareekspert","Meget godt · Gode kundskaber","Bestået · Mere øvelse nødvendig","Repetition anbefales"],"tlTit":"Tid pr. etiket:","sin":"Ingen grænse","agotado":"⏱ Tiden er gået!","video":"▶ Sådan spiller du","hud":"Tid tilbage til at placere næste etiket","nivel":"Tidsniveau","cerrar":"Luk","vidTit":"Video: sådan spiller du","fs":"Fuld skærm","drop":"Træk eller tryk her på en etiket","ver":"Se hos PcComponentes"},
    de: {"tag":"Interaktiver Test","pname":"Name des Teilnehmers","ph":"Gib deinen Namen ein...","start":"Starten","next":"Weiter","results":"Ergebnisse anzeigen","restart":"Neu starten","prod":"Produkt","resTitle":"Endergebnisse","resOf":"Ergebnisse von ","resTest":"Testergebnisse","avg":"Gesamtdurchschnitt","eval":"Bewertung","src":"Bestseller bei PcComponentes","tiers":["Ausgezeichnet · Hardware-Experte","Sehr gut · Solides Wissen","Bestanden · Mehr üben","Wiederholung empfohlen"],"tlTit":"Zeit pro Etikett:","sin":"Ohne Zeitlimit","agotado":"⏱ Zeit abgelaufen!","video":"▶ So wird gespielt","hud":"Verbleibende Zeit für das nächste Etikett","nivel":"Zeitstufe","cerrar":"Schließen","vidTit":"Video: So wird gespielt","fs":"Vollbild","drop":"Ziehe ein Etikett hierher oder tippe hier","ver":"Bei PcComponentes ansehen"},
    el: {"tag":"Διαδραστικό τεστ","pname":"Όνομα συμμετέχοντα","ph":"Γράψε το όνομά σου...","start":"Έναρξη","next":"Επόμενο","results":"Δες τα αποτελέσματα","restart":"Από την αρχή","prod":"Προϊόν","resTitle":"Τελικά αποτελέσματα","resOf":"Αποτελέσματα του ","resTest":"Αποτελέσματα τεστ","avg":"Συνολικός μέσος όρος","eval":"Αξιολόγηση","src":"Τα πιο πολυπώλητα στο PcComponentes","tiers":["Άριστα · Ειδικός hardware","Πολύ καλά · Καλές γνώσεις","Επαρκώς · Χρειάζεται εξάσκηση","Συνιστάται επανάληψη"],"tlTit":"Χρόνος ανά ετικέτα:","sin":"Χωρίς όριο","agotado":"⏱ Ο χρόνος τελείωσε!","video":"▶ Πώς παίζεται","hud":"Χρόνος που απομένει για την επόμενη ετικέτα","nivel":"Επίπεδο χρόνου","cerrar":"Κλείσιμο","vidTit":"Βίντεο: πώς παίζεται","fs":"Πλήρης οθόνη","drop":"Σύρε ή πάτησε εδώ μια ετικέτα","ver":"Δες στο PcComponentes"},
    et: {"tag":"Interaktiivne test","pname":"Osaleja nimi","ph":"Kirjuta oma nimi...","start":"Alusta","next":"Edasi","results":"Vaata tulemusi","restart":"Alusta uuesti","prod":"Toode","resTitle":"Lõpptulemused","resOf":"Tulemused: ","resTest":"Testi tulemused","avg":"Üldkeskmine","eval":"Hinnang","src":"PcComponentesi enimmüüdud","tiers":["Suurepärane · Riistvaraekspert","Väga hea · Head teadmised","Rahuldav · Vaja harjutada","Kordamine soovitatav"],"tlTit":"Aeg sildi kohta:","sin":"Piiranguta","agotado":"⏱ Aeg sai otsa!","video":"▶ Kuidas mängida","hud":"Järgmise sildi paigutamiseks jäänud aeg","nivel":"Ajatase","cerrar":"Sulge","vidTit":"Video: kuidas mängida","fs":"Täisekraan","drop":"Lohista või puuduta siin silti","ver":"Vaata PcComponentesis"},
    fi: {"tag":"Interaktiivinen testi","pname":"Osallistujan nimi","ph":"Kirjoita nimesi...","start":"Aloita","next":"Seuraava","results":"Näytä tulokset","restart":"Aloita alusta","prod":"Tuote","resTitle":"Lopputulokset","resOf":"Tulokset: ","resTest":"Testin tulokset","avg":"Kokonaiskeskiarvo","eval":"Arvio","src":"PcComponentesin myydyimmät","tiers":["Erinomainen · Laitteistoasiantuntija","Erittäin hyvä · Hyvät tiedot","Hyväksytty · Tarvitsee harjoitusta","Kertausta suositellaan"],"tlTit":"Aika per tarra:","sin":"Ei rajaa","agotado":"⏱ Aika loppui!","video":"▶ Näin pelaat","hud":"Aikaa jäljellä seuraavan tarran sijoittamiseen","nivel":"Aikataso","cerrar":"Sulje","vidTit":"Video: näin pelaat","fs":"Koko näyttö","drop":"Vedä tai napauta tarra tähän","ver":"Katso PcComponentesissa"},
    fr: {"tag":"Test interactif","pname":"Nom du participant","ph":"Écris ton nom...","start":"Commencer","next":"Suivant","results":"Voir les résultats","restart":"Recommencer","prod":"Produit","resTitle":"Résultats finaux","resOf":"Résultats de ","resTest":"Résultats du test","avg":"Moyenne générale","eval":"Évaluation","src":"Meilleures ventes chez PcComponentes","tiers":["Excellent · Expert en matériel","Très bien · Bonnes connaissances","Réussi · Doit s'entraîner","Révision recommandée"],"tlTit":"Temps par étiquette :","sin":"Sans limite","agotado":"⏱ Temps écoulé !","video":"▶ Comment jouer","hud":"Temps restant pour placer l'étiquette suivante","nivel":"Niveau de temps","cerrar":"Fermer","vidTit":"Vidéo : comment jouer","fs":"Plein écran","drop":"Fais glisser ou touche ici une étiquette","ver":"Voir chez PcComponentes"},
    ga: {"tag":"Triail idirghníomhach","pname":"Ainm an rannpháirtí","ph":"Scríobh d'ainm...","start":"Tosaigh","next":"Ar aghaidh","results":"Féach ar na torthaí","restart":"Tosaigh arís","prod":"Táirge","resTitle":"Torthaí deiridh","resOf":"Torthaí ","resTest":"Torthaí na trialach","avg":"Meán iomlán","eval":"Measúnú","src":"Na cinn is mó díol ag PcComponentes","tiers":["Ar fheabhas · Saineolaí crua-earraí","An-mhaith · Eolas maith","Sásúil · Tuilleadh cleachtaidh ag teastáil","Athbhreithniú molta"],"tlTit":"Am in aghaidh an lipéid:","sin":"Gan teorainn","agotado":"⏱ Tá an t-am istigh!","video":"▶ Conas imirt","hud":"An t-am atá fágtha chun an chéad lipéad eile a chur","nivel":"Leibhéal ama","cerrar":"Dún","vidTit":"Físeán: conas imirt","fs":"Lánscáileán","drop":"Tarraing nó tapáil lipéad anseo","ver":"Féach ag PcComponentes"},
    hr: {"tag":"Interaktivni test","pname":"Ime sudionika","ph":"Upiši svoje ime...","start":"Započni","next":"Dalje","results":"Pogledaj rezultate","restart":"Počni ispočetka","prod":"Proizvod","resTitle":"Konačni rezultati","resOf":"Rezultati: ","resTest":"Rezultati testa","avg":"Ukupni prosjek","eval":"Ocjena","src":"Najprodavaniji u PcComponentesu","tiers":["Izvrsno · Stručnjak za hardver","Vrlo dobro · Dobro znanje","Dovoljno · Potrebna vježba","Preporučuje se ponavljanje"],"tlTit":"Vrijeme po oznaci:","sin":"Bez ograničenja","agotado":"⏱ Vrijeme je isteklo!","video":"▶ Kako se igra","hud":"Preostalo vrijeme za postavljanje sljedeće oznake","nivel":"Razina vremena","cerrar":"Zatvori","vidTit":"Video: kako se igra","fs":"Cijeli zaslon","drop":"Povuci ili dodirni oznaku ovdje","ver":"Pogledaj u PcComponentesu"},
    hu: {"tag":"Interaktív teszt","pname":"A résztvevő neve","ph":"Írd be a neved...","start":"Kezdés","next":"Tovább","results":"Eredmények megtekintése","restart":"Újrakezdés","prod":"Termék","resTitle":"Végeredmény","resOf":"Eredmények: ","resTest":"A teszt eredményei","avg":"Összesített átlag","eval":"Értékelés","src":"A PcComponentes legkelendőbbjei","tiers":["Kiváló · Hardverszakértő","Nagyon jó · Jó tudás","Elégséges · Gyakorlás kell","Ismétlés ajánlott"],"tlTit":"Idő címkénként:","sin":"Nincs korlát","agotado":"⏱ Lejárt az idő!","video":"▶ Így kell játszani","hud":"Hátralévő idő a következő címke elhelyezésére","nivel":"Időszint","cerrar":"Bezárás","vidTit":"Videó: így kell játszani","fs":"Teljes képernyő","drop":"Húzz vagy koppints ide egy címkét","ver":"Megtekintés a PcComponentesnél"},
    it: {"tag":"Test interattivo","pname":"Nome del partecipante","ph":"Scrivi il tuo nome...","start":"Inizia","next":"Avanti","results":"Vedi i risultati","restart":"Ricomincia","prod":"Prodotto","resTitle":"Risultati finali","resOf":"Risultati di ","resTest":"Risultati del test","avg":"Media generale","eval":"Valutazione","src":"I più venduti su PcComponentes","tiers":["Eccellente · Esperto di hardware","Molto buono · Buona conoscenza","Sufficiente · Serve pratica","Ripasso consigliato"],"tlTit":"Tempo per etichetta:","sin":"Senza limite","agotado":"⏱ Tempo scaduto!","video":"▶ Come si gioca","hud":"Tempo rimasto per collocare la prossima etichetta","nivel":"Livello di tempo","cerrar":"Chiudi","vidTit":"Video: come si gioca","fs":"Schermo intero","drop":"Trascina o tocca qui un'etichetta","ver":"Vedi su PcComponentes"},
    lt: {"tag":"Interaktyvus testas","pname":"Dalyvio vardas","ph":"Įrašyk savo vardą...","start":"Pradėti","next":"Toliau","results":"Žiūrėti rezultatus","restart":"Pradėti iš naujo","prod":"Produktas","resTitle":"Galutiniai rezultatai","resOf":"Rezultatai: ","resTest":"Testo rezultatai","avg":"Bendras vidurkis","eval":"Įvertinimas","src":"Perkamiausi PcComponentes","tiers":["Puikiai · Aparatinės įrangos ekspertas","Labai gerai · Geros žinios","Patenkinamai · Reikia pasipraktikuoti","Rekomenduojama pakartoti"],"tlTit":"Laikas vienai etiketei:","sin":"Be apribojimo","agotado":"⏱ Laikas baigėsi!","video":"▶ Kaip žaisti","hud":"Likęs laikas kitai etiketei padėti","nivel":"Laiko lygis","cerrar":"Uždaryti","vidTit":"Vaizdo įrašas: kaip žaisti","fs":"Visas ekranas","drop":"Nutempk arba bakstelėk čia etiketę","ver":"Žiūrėti PcComponentes"},
    lv: {"tag":"Interaktīvs tests","pname":"Dalībnieka vārds","ph":"Ieraksti savu vārdu...","start":"Sākt","next":"Tālāk","results":"Skatīt rezultātus","restart":"Sākt no jauna","prod":"Produkts","resTitle":"Galīgie rezultāti","resOf":"Rezultāti: ","resTest":"Testa rezultāti","avg":"Kopējais vidējais","eval":"Vērtējums","src":"PcComponentes vispārdotākie","tiers":["Izcili · Aparatūras eksperts","Ļoti labi · Labas zināšanas","Pietiekami · Jāvingrinās","Ieteicams atkārtot"],"tlTit":"Laiks uz etiķeti:","sin":"Bez ierobežojuma","agotado":"⏱ Laiks beidzies!","video":"▶ Kā spēlēt","hud":"Atlikušais laiks nākamās etiķetes novietošanai","nivel":"Laika līmenis","cerrar":"Aizvērt","vidTit":"Video: kā spēlēt","fs":"Pilnekrāns","drop":"Ievelc vai pieskaries šeit etiķetei","ver":"Skatīt PcComponentes"},
    mt: {"tag":"Test interattiv","pname":"Isem il-parteċipant","ph":"Ikteb ismek...","start":"Ibda","next":"Li jmiss","results":"Ara r-riżultati","restart":"Erġa' ibda","prod":"Prodott","resTitle":"Riżultati finali","resOf":"Riżultati ta' ","resTest":"Riżultati tat-test","avg":"Medja ġenerali","eval":"Valutazzjoni","src":"L-aktar mibjugħa f'PcComponentes","tiers":["Eċċellenti · Espert fil-hardware","Tajjeb ħafna · Għarfien tajjeb","Sodisfaċenti · Għandek bżonn prattika","Reviżjoni rakkomandata"],"tlTit":"Ħin għal kull tikketta:","sin":"Bla limitu","agotado":"⏱ Il-ħin spiċċa!","video":"▶ Kif tilgħab","hud":"Ħin li fadal biex tpoġġi t-tikketta li jmiss","nivel":"Livell tal-ħin","cerrar":"Agħlaq","vidTit":"Vidjo: kif tilgħab","fs":"Skrin sħiħ","drop":"Kaxkar jew agħfas hawn fuq tikketta","ver":"Ara f'PcComponentes"},
    nl: {"tag":"Interactieve test","pname":"Naam van de deelnemer","ph":"Typ je naam...","start":"Start","next":"Volgende","results":"Resultaten bekijken","restart":"Opnieuw beginnen","prod":"Product","resTitle":"Eindresultaten","resOf":"Resultaten van ","resTest":"Testresultaten","avg":"Totaal gemiddelde","eval":"Beoordeling","src":"Bestsellers bij PcComponentes","tiers":["Uitstekend · Hardware-expert","Zeer goed · Goede kennis","Voldoende · Meer oefening nodig","Herhaling aanbevolen"],"tlTit":"Tijd per label:","sin":"Geen limiet","agotado":"⏱ De tijd is om!","video":"▶ Zo speel je","hud":"Resterende tijd om het volgende label te plaatsen","nivel":"Tijdsniveau","cerrar":"Sluiten","vidTit":"Video: zo speel je","fs":"Volledig scherm","drop":"Sleep of tik hier een label","ver":"Bekijk bij PcComponentes"},
    pl: {"tag":"Test interaktywny","pname":"Imię uczestnika","ph":"Wpisz swoje imię...","start":"Start","next":"Dalej","results":"Zobacz wyniki","restart":"Zacznij od nowa","prod":"Produkt","resTitle":"Wyniki końcowe","resOf":"Wyniki: ","resTest":"Wyniki testu","avg":"Średnia ogólna","eval":"Ocena","src":"Bestsellery w PcComponentes","tiers":["Celujący · Ekspert od sprzętu","Bardzo dobry · Dobra wiedza","Dostateczny · Potrzeba praktyki","Zalecana powtórka"],"tlTit":"Czas na etykietę:","sin":"Bez limitu","agotado":"⏱ Koniec czasu!","video":"▶ Jak grać","hud":"Czas pozostały na umieszczenie następnej etykiety","nivel":"Poziom czasu","cerrar":"Zamknij","vidTit":"Wideo: jak grać","fs":"Pełny ekran","drop":"Przeciągnij lub stuknij tu etykietę","ver":"Zobacz w PcComponentes"},
    pt: {"tag":"Teste interativo","pname":"Nome do participante","ph":"Escreve o teu nome...","start":"Começar","next":"Seguinte","results":"Ver resultados","restart":"Recomeçar","prod":"Produto","resTitle":"Resultados finais","resOf":"Resultados de ","resTest":"Resultados do teste","avg":"Média global","eval":"Avaliação","src":"Mais vendidos na PcComponentes","tiers":["Excelente · Especialista em hardware","Muito bom · Bons conhecimentos","Aprovado · Precisa de praticar","Revisão recomendada"],"tlTit":"Tempo por etiqueta:","sin":"Sem limite","agotado":"⏱ O tempo acabou!","video":"▶ Como se joga","hud":"Tempo restante para colocar a etiqueta seguinte","nivel":"Nível de tempo","cerrar":"Fechar","vidTit":"Vídeo: como se joga","fs":"Ecrã inteiro","drop":"Arrasta ou toca aqui numa etiqueta","ver":"Ver na PcComponentes"},
    ro: {"tag":"Test interactiv","pname":"Numele participantului","ph":"Scrie-ți numele...","start":"Începe","next":"Înainte","results":"Vezi rezultatele","restart":"Începe din nou","prod":"Produs","resTitle":"Rezultate finale","resOf":"Rezultatele lui ","resTest":"Rezultatele testului","avg":"Media generală","eval":"Evaluare","src":"Cele mai vândute la PcComponentes","tiers":["Excelent · Expert în hardware","Foarte bine · Cunoștințe bune","Suficient · Mai trebuie exersat","Recapitulare recomandată"],"tlTit":"Timp per etichetă:","sin":"Fără limită","agotado":"⏱ Timpul a expirat!","video":"▶ Cum se joacă","hud":"Timp rămas pentru a plasa următoarea etichetă","nivel":"Nivel de timp","cerrar":"Închide","vidTit":"Video: cum se joacă","fs":"Ecran complet","drop":"Trage sau atinge aici o etichetă","ver":"Vezi la PcComponentes"},
    sk: {"tag":"Interaktívny test","pname":"Meno účastníka","ph":"Napíš svoje meno...","start":"Začať","next":"Ďalej","results":"Zobraziť výsledky","restart":"Začať znova","prod":"Produkt","resTitle":"Konečné výsledky","resOf":"Výsledky: ","resTest":"Výsledky testu","avg":"Celkový priemer","eval":"Hodnotenie","src":"Najpredávanejšie v PcComponentes","tiers":["Výborne · Expert na hardvér","Veľmi dobre · Dobré znalosti","Dostatočne · Treba precvičiť","Odporúča sa zopakovať"],"tlTit":"Čas na štítok:","sin":"Bez limitu","agotado":"⏱ Čas vypršal!","video":"▶ Ako hrať","hud":"Zostávajúci čas na umiestnenie ďalšieho štítka","nivel":"Úroveň času","cerrar":"Zavrieť","vidTit":"Video: ako hrať","fs":"Celá obrazovka","drop":"Presuň alebo sem ťukni na štítok","ver":"Zobraziť v PcComponentes"},
    sl: {"tag":"Interaktivni test","pname":"Ime udeleženca","ph":"Vpiši svoje ime...","start":"Začni","next":"Naprej","results":"Poglej rezultate","restart":"Začni znova","prod":"Izdelek","resTitle":"Končni rezultati","resOf":"Rezultati: ","resTest":"Rezultati testa","avg":"Skupno povprečje","eval":"Ocena","src":"Najbolj prodajani pri PcComponentes","tiers":["Odlično · Strokovnjak za strojno opremo","Prav dobro · Dobro znanje","Zadostno · Potrebuješ vajo","Priporočeno ponavljanje"],"tlTit":"Čas na oznako:","sin":"Brez omejitve","agotado":"⏱ Čas je potekel!","video":"▶ Kako igrati","hud":"Preostali čas za postavitev naslednje oznake","nivel":"Raven časa","cerrar":"Zapri","vidTit":"Video: kako igrati","fs":"Celozaslonski način","drop":"Povleci ali sem tapni oznako","ver":"Poglej pri PcComponentes"},
    sv: {"tag":"Interaktivt test","pname":"Deltagarens namn","ph":"Skriv ditt namn...","start":"Starta","next":"Nästa","results":"Visa resultat","restart":"Börja om","prod":"Produkt","resTitle":"Slutresultat","resOf":"Resultat för ","resTest":"Testresultat","avg":"Totalt medel","eval":"Bedömning","src":"Mest sålda hos PcComponentes","tiers":["Utmärkt · Hårdvaruexpert","Mycket bra · Goda kunskaper","Godkänt · Behöver öva","Repetition rekommenderas"],"tlTit":"Tid per etikett:","sin":"Ingen gräns","agotado":"⏱ Tiden är ute!","video":"▶ Så spelar du","hud":"Tid kvar att placera nästa etikett","nivel":"Tidsnivå","cerrar":"Stäng","vidTit":"Video: så spelar du","fs":"Helskärm","drop":"Dra eller tryck här på en etikett","ver":"Visa hos PcComponentes"}
  };

  /* ------------------------------------------------------------------ idioma (compartido con el portal) */
  const LANGS = [['es', 'ES', 'Español'], ['va', 'VA', 'Valencià'], ['en', 'EN', 'English'], ['bg', 'BG', 'Български'], ['cs', 'CS', 'Čeština'], ['da', 'DA', 'Dansk'], ['de', 'DE', 'Deutsch'], ['el', 'EL', 'Ελληνικά'], ['et', 'ET', 'Eesti'], ['fi', 'FI', 'Suomi'], ['fr', 'FR', 'Français'], ['ga', 'GA', 'Gaeilge'], ['hr', 'HR', 'Hrvatski'], ['hu', 'HU', 'Magyar'], ['it', 'IT', 'Italiano'], ['lt', 'LT', 'Lietuvių'], ['lv', 'LV', 'Latviešu'], ['mt', 'MT', 'Malti'], ['nl', 'NL', 'Nederlands'], ['pl', 'PL', 'Polski'], ['pt', 'PT', 'Português'], ['ro', 'RO', 'Română'], ['sk', 'SK', 'Slovenčina'], ['sl', 'SL', 'Slovenščina'], ['sv', 'SV', 'Svenska']];
  let lang = 'es';
  try {
    const q = new URLSearchParams(location.search).get('lang') || localStorage.getItem('idioma-juegos');
    if (UI[q]) lang = q;
  } catch (e) { /* sin almacenamiento */ }
  const t = () => UI[lang];
  const L = o => (o && typeof o === 'object' ? (o[lang] ?? o.es) : o);   // texto {es, va, en} → idioma actual
  function setLang(l) {
    lang = l;
    try { localStorage.setItem('idioma-juegos', l); } catch (e) { /* nada */ }
    document.documentElement.lang = l === 'va' ? 'ca-ES-valencia' : l;
    document.title = L(DATA.title);
    view();
  }
  function langSwitch() {
    const box = el('label', 'lang-switch');
    box.title = 'Idioma / Language';
    const sel = el('select');
    sel.setAttribute('aria-label', 'Idioma / Language');
    for (const [c, s, n] of LANGS) {
      const o = el('option', null, null, s + ' · ' + n); o.value = c; o.selected = c === lang;
      sel.append(o);
    }
    sel.addEventListener('change', () => setLang(sel.value));
    box.append(sel);
    return box;
  }

  /* ------------------------------------------------------------------ utilidades */
  const $ = s => document.querySelector(s);
  const stage = $('#stage'), screen = $('#screen');
  function el(tag, cls, style, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (style) Object.assign(e.style, style);
    if (text != null) e.textContent = text;
    return e;
  }
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // (3) Responsive: el escenario 640 × 480 se escala para caber en cualquier pantalla
  function fit() {
    const vw = window.innerWidth, vh = window.innerHeight;
    const k = Math.min(vw / 640, vh / 480);
    stage.style.transform = `translate(${(vw - 640 * k) / 2}px, ${(vh - 480 * k) / 2}px) scale(${k})`;
  }
  window.addEventListener('resize', fit);
  window.addEventListener('orientationchange', () => setTimeout(fit, 150));
  fit();

  // (1) Seguridad: clic derecho bloqueado en toda la página
  document.addEventListener('contextmenu', e => e.preventDefault(), { capture: true });
  document.addEventListener('dragstart', e => e.preventDefault());

  // pantalla completa (botón en la cabecera)
  function botonFs() {
    const b = el('button', 'fs-btn', null, '⛶');
    b.type = 'button'; b.title = t().fs; b.setAttribute('aria-label', t().fs);
    b.addEventListener('click', () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {});
    });
    return b;
  }

  // sonido de acierto (sintetizado, sin archivos)
  let actx = null;
  function ding() {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(880, actx.currentTime);
      o.frequency.exponentialRampToValueAtTime(1320, actx.currentTime + 0.12);
      g.gain.setValueAtTime(0.18, actx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + 0.3);
      o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime + 0.32);
    } catch (e) { /* sin audio */ }
  }

  /* ------------------------------------------------------------------ (4) niveles de tiempo */
  const TIEMPO = (() => {
    const KEY = 'nivel-tiempo:' + location.pathname;
    let nivel = 0;
    try { const v = localStorage.getItem(KEY); if (v !== null && [0, 20, 60].includes(+v)) nivel = +v; } catch (e) { /* nada */ }
    let quedan = 0, iv = 0, hud = null, alAgotar = null, pausado = false;
    function selector() {
      const box = el('div', 'tl-picker');
      box.setAttribute('role', 'group'); box.setAttribute('aria-label', t().nivel);
      box.append(el('span', 'tl-tit', null, t().tlTit));
      for (const s of [20, 60, 0]) {
        const b = el('button', s === nivel ? 'on' : '', null, s === 20 ? '20 s' : s === 60 ? '1 min' : t().sin);
        b.type = 'button'; b.dataset.s = s; b.setAttribute('aria-pressed', s === nivel);
        b.addEventListener('click', () => {
          nivel = s;
          try { localStorage.setItem(KEY, String(s)); } catch (e) { /* nada */ }
          box.querySelectorAll('button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
        });
        box.append(b);
      }
      return box;
    }
    function pintar() {
      if (!hud) return;
      hud.textContent = nivel ? '⏱ ' + Math.max(0, quedan) + ' s' : '⏱ ' + t().sin;
      hud.classList.toggle('tl-low', !!nivel && quedan <= 5);
    }
    function tick() {
      if (pausado) return;
      quedan--; pintar();
      if (quedan <= 0) { parar(); const cb = alAgotar; alAgotar = null; if (cb) cb(); }
    }
    function iniciar(h, cb) { parar(); hud = h; alAgotar = cb; quedan = nivel; pausado = false; pintar(); if (nivel) iv = setInterval(tick, 1000); }
    function reiniciar() { if (nivel && iv) { quedan = nivel; pintar(); } }
    function parar() { clearInterval(iv); iv = 0; }
    return { selector, iniciar, reiniciar, parar, pausar(v) { pausado = v; }, get nivel() { return nivel; } };
  })();
  function hudTiempo() {
    const h = el('div', 'tl-hud');
    h.setAttribute('aria-live', 'polite'); h.title = t().hud;
    return h;
  }
  function avisoTiempo() {
    const a = el('div', 'tl-toast', null, t().agotado);
    screen.append(a);
    setTimeout(() => a.remove(), 1400);
  }

  /* ------------------------------------------------------------------ (5) vídeo «Cómo se juega» */
  function botonVideo() {
    const b = el('button', 'tl-video-btn', null, t().video);
    b.type = 'button';
    b.addEventListener('click', abrirVideo);
    return b;
  }
  function abrirVideo() {
    if ($('.tl-modal')) return;
    TIEMPO.pausar(true);
    const m = el('div', 'tl-modal');
    m.setAttribute('role', 'dialog'); m.setAttribute('aria-label', t().vidTit);
    m.innerHTML = `<div class="tl-box"><button type="button" class="tl-close" aria-label="${esc(t().cerrar)}">✕</button>
      <video src="como-se-juega.mp4" controls autoplay playsinline controlslist="nodownload"></video></div>`;
    const cerrar = () => { m.remove(); document.removeEventListener('keydown', escK); TIEMPO.pausar(false); };
    const escK = e => { if (e.key === 'Escape') cerrar(); };
    m.addEventListener('click', e => { if (e.target === m) cerrar(); });
    m.querySelector('.tl-close').addEventListener('click', cerrar);
    document.addEventListener('keydown', escK);
    document.body.append(m);
  }

  /* ------------------------------------------------------------------ estado */
  let player = '';
  let cur = 0;                 // producto actual
  let scores = [];
  let state = null;            // { p, markers, labels, z }
  let dblSel = null;           // etiqueta elegida con un clic
  let pantalla = 'intro';

  function header(title, pill) {
    const h = el('div', 'head');
    const left = el('div', 'head-left');
    left.append(el('span', 'dot'), el('h1', null, null, title));
    const right = el('div', 'head-right');
    right.append(langSwitch());
    if (pill) right.append(el('span', 'pill', null, pill));
    right.append(botonFs());
    h.append(left, right);
    return h;
  }

  /* ------------------------------------------------------------------ pantalla inicial */
  function intro() {
    pantalla = 'intro';
    TIEMPO.parar();
    screen.replaceChildren(header(L(DATA.title), t().tag));
    const box = el('div', 'intro');
    box.innerHTML = `<h2>${esc(L(DATA.h2))}</h2><p class="intro-desc">${esc(L(DATA.desc))}</p>
      <p class="src">★ ${esc(t().src)} · ${esc(L(DATA.fechas))}</p><div class="cards"></div>
      <label class="pl" for="pname">${esc(t().pname)}</label>
      <input id="pname" maxlength="30" autocomplete="off" spellcheck="false" placeholder="${esc(t().ph)}" value="${esc(player)}">`;
    const cards = box.querySelector('.cards');
    DATA.products.forEach((p, i) => {
      const c = el('div', 'card');
      c.innerHTML = `<span class="n">${String(i + 1).padStart(2, '0')}</span><div><b>${esc(p.name)}</b><small>${esc(L(p.sub))}</small></div>`;
      cards.append(c);
    });
    const tl = el('div', 'tl-intro');
    tl.append(TIEMPO.selector(), botonVideo());
    box.append(tl);
    screen.append(box);
    const go = el('button', 'nbtn go', null, t().start);
    go.type = 'button';
    go.addEventListener('click', () => {
      player = ($('#pname').value || '').trim();
      cur = 0; scores = [];
      showProduct();
    });
    screen.append(go);
    $('#pname').addEventListener('keydown', e => { if (e.key === 'Enter') go.click(); });
  }

  /* ------------------------------------------------------------------ pantalla de producto */
  const IMG = { x: 8, y: 48, w: 440, h: 400 };      // zona de la imagen (coordenadas del escenario)
  const LAB = { x: 458, y: 50, w: 174, h: 30, gap: 4 };
  function showProduct() {
    pantalla = 'producto';
    seleccionar(null);
    const p = DATA.products[cur];
    screen.replaceChildren(header(p.name, `${t().prod} ${cur + 1} / ${DATA.products.length}`));
    const wrap = el('div', 'img-wrap', { left: IMG.x + 'px', top: IMG.y + 'px', width: IMG.w + 'px', height: IMG.h + 'px' });
    const img = el('img');
    img.src = 'images/' + p.img; img.alt = p.name; img.draggable = false;
    wrap.append(img);
    screen.append(wrap);
    // pie con datos del producto
    const foot = el('div', 'foot');
    foot.innerHTML = `<b>${esc(p.name)}</b> · ${esc(L(p.sub))}`;
    screen.append(foot);
    // marcadores
    const markers = p.parts.map(k => {
      const [mx, my] = p.pos[k];
      const m = { key: k, x: IMG.x + mx, y: IMG.y + my, by: null };
      m.el = el('div', 'mk', { left: (m.x - 11) + 'px', top: (m.y - 11) + 'px' });
      m.el.title = t().drop;
      screen.append(m.el);
      return m;
    });
    // etiquetas (orden aleatorio)
    const keys = p.parts.slice().sort(() => Math.random() - 0.5);
    const labels = keys.map((k, i) => {
      const l = el('div', 'label', null, L(DATA.parts[k]));
      l.dataset.k = k;
      l.setAttribute('role', 'button'); l.tabIndex = 0;
      l._home = { x: LAB.x, y: LAB.y + i * (LAB.h + LAB.gap) };
      l._pos = { ...l._home };
      l._m = null;
      colocarEn(l, l._home.x, l._home.y);
      screen.append(l);
      return l;
    });
    state = { p, markers, labels, z: 10 };
    labels.forEach(arrastre);
    // botón siguiente + cuenta atrás
    const last = cur === DATA.products.length - 1;
    const nb = el('button', 'nbtn next', null, last ? t().results : t().next);
    nb.type = 'button';
    nb.addEventListener('click', terminar);
    screen.append(nb);
    const hud = hudTiempo();
    screen.querySelector('.head-right').prepend(hud);
    const st = state;
    TIEMPO.iniciar(hud, () => { avisoTiempo(); setTimeout(() => { if (state === st) terminar(); }, 1300); });
  }
  function colocarEn(l, x, y) { l._pos = { x, y }; l.style.left = x + 'px'; l.style.top = y + 'px'; }
  const ocupados = () => state.markers.filter(m => m.by).length;
  function asignar(l, m) {
    const antes = ocupados();
    if (l._m) { l._m.by = null; l._m.el.classList.remove('has'); l._m = null; }
    if (m) {
      if (m.by && m.by !== l) devolver(m.by);
      m.by = l; l._m = m; m.el.classList.add('has');
      colocarEn(l, Math.max(0, Math.min(640 - LAB.w, m.x - LAB.w / 2)), m.y - LAB.h / 2);
      l.classList.add('placed');
      if (m.key === l.dataset.k) { ding(); flash(); }
    } else devolver(l);
    l.style.zIndex = ++state.z;
    if (ocupados() > antes) TIEMPO.reiniciar();
  }
  function devolver(l) {
    if (l._m) { l._m.by = null; l._m.el.classList.remove('has'); l._m = null; }
    colocarEn(l, l._home.x, l._home.y);
    l.classList.remove('placed');
  }
  function flash() {
    const f = el('div', 'flash');
    screen.append(f);
    setTimeout(() => f.remove(), 450);
  }
  function marcadorCerca(x, y, r, l) {
    let best = null, bd = r * r;
    for (const m of state.markers) {
      const d = (m.x - x) ** 2 + (m.y - y) ** 2;
      if (d < bd && (!m.by || m.by === l)) { bd = d; best = m; }
    }
    return best;
  }
  const aEscenario = e => {
    const r = stage.getBoundingClientRect(), k = r.width / 640;
    return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k };
  };
  // (2) arrastrar con ratón o dedo · un clic para seleccionar y clic en el marcador
  function arrastre(l) {
    let d = null;
    l.addEventListener('pointerdown', e => {
      if (e.button > 0) return;
      if (dblSel && dblSel !== l && l._m) return;        // con otra seleccionada, el clic atraviesa al marcador
      const p = aEscenario(e);
      d = { dx: p.x - l._pos.x, dy: p.y - l._pos.y, x0: p.x, y0: p.y, moved: false };
      l.setPointerCapture(e.pointerId);
    });
    l.addEventListener('pointermove', e => {
      if (!d) return;
      const p = aEscenario(e);
      if (!d.moved && Math.hypot(p.x - d.x0, p.y - d.y0) < 4) return;
      if (!d.moved) { d.moved = true; l.classList.add('drag'); l.style.zIndex = ++state.z; if (dblSel === l) seleccionar(null); }
      l.style.left = (p.x - d.dx) + 'px'; l.style.top = (p.y - d.dy) + 'px';
    });
    const fin = e => {
      if (!d) return;
      const moved = d.moved; d = null;
      l.classList.remove('drag');
      if (!moved) {                                   // (2) un clic: selecciona; luego se pulsa el marcador
        if (e.type !== 'pointercancel') { if (l._m && dblSel !== l) devolver(l); seleccionar(dblSel === l ? null : l); }
        return;
      }
      const p = aEscenario(e);
      const m = e.type === 'pointercancel' ? null : marcadorCerca(p.x, p.y, 32, l);
      if (m) asignar(l, m); else devolver(l);
    };
    l.addEventListener('pointerup', fin);
    l.addEventListener('pointercancel', fin);
    l.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); seleccionar(dblSel === l ? null : l); } });
  }
  function seleccionar(l) {
    if (dblSel) dblSel.classList.remove('dbl-sel');
    dblSel = l;
    if (l) { l.classList.add('dbl-sel'); l.style.zIndex = ++state.z; }
  }
  screen.addEventListener('click', e => {
    if (!dblSel || !state || pantalla !== 'producto' || e.target.closest('button')) return;
    const sobre = e.target.closest('.label');
    if (sobre && (sobre === dblSel || !sobre._m)) return;
    const p = aEscenario(e);
    const m = marcadorCerca(p.x, p.y, 34, dblSel);
    if (!m) return;
    const l = dblSel;
    seleccionar(null);
    asignar(l, m);
  });
  function aciertos() { return state.markers.filter(m => m.by && m.by.dataset.k === m.key).length; }
  function terminar() {
    if (pantalla !== 'producto') return;
    TIEMPO.parar();
    seleccionar(null);
    scores[cur] = aciertos() * 100 / state.markers.length;
    cur++;
    if (cur < DATA.products.length) showProduct(); else results();
  }

  /* ------------------------------------------------------------------ resultados */
  function results() {
    pantalla = 'resultados';
    TIEMPO.parar();
    state = null;
    screen.replaceChildren(header(t().resTitle, player || t().eval));
    const avg = Math.round(scores.reduce((a, b) => a + b, 0) / DATA.products.length);
    const tier = t().tiers[avg >= 90 ? 0 : avg >= 70 ? 1 : avg >= 50 ? 2 : 3];
    const box = el('div', 'res');
    box.innerHTML = `<h2>${esc(player ? t().resOf + player : t().resTest)}</h2><div class="tier">${esc(tier)}</div>
      <table>${DATA.products.map((p, i) => `<tr><td><b>${esc(p.name)}</b><small>${esc(L(p.sub))}</small></td>
        <td class="bar"><i style="width:${Math.round(scores[i])}%"></i></td><td class="sc">${Math.round(scores[i])}%</td></tr>`).join('')}
        <tr class="avg"><td><b>${esc(t().avg)}</b></td><td class="bar"><i style="width:${avg}%"></i></td><td class="sc">${avg}%</td></tr></table>`;
    screen.append(box);
    const again = el('button', 'nbtn go', null, t().restart);
    again.type = 'button';
    again.addEventListener('click', () => { player = ''; intro(); });
    screen.append(again);
  }

  // vuelve a pintar la pantalla actual (tras cambiar de idioma)
  function view() {
    if (pantalla === 'intro') { const n = $('#pname'); if (n) player = n.value.trim(); intro(); }
    else if (pantalla === 'producto') {
      // conserva la colocación de las etiquetas y solo cambia los textos
      state.labels.forEach(l => { l.textContent = L(DATA.parts[l.dataset.k]); });
      screen.querySelector('.head .pill').textContent = `${t().prod} ${cur + 1} / ${DATA.products.length}`;
      const old = screen.querySelector('.lang-switch'); old.replaceWith(langSwitch());
      const fb = screen.querySelector('.fs-btn'); fb.title = t().fs; fb.setAttribute('aria-label', t().fs);
      const p = state.p; screen.querySelector('.foot').innerHTML = `<b>${esc(p.name)}</b> · ${esc(L(p.sub))}`;
      screen.querySelector('.nbtn.next').textContent = cur === DATA.products.length - 1 ? t().results : t().next;
      state.markers.forEach(m => { m.el.title = t().drop; });
    } else results();
  }

  document.documentElement.lang = lang === 'va' ? 'ca-ES-valencia' : lang;
  document.title = L(DATA.title);
  intro();
  // acceso para pruebas y para la grabación del vídeo
  window.__app = { get state() { return state; }, get scores() { return scores; }, setLang };
})();
