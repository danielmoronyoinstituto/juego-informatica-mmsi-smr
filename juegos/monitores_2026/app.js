/* ==========================================================================
   Monitores 2026 — Test de componentes (motor común «Juegos de componentes 2026»)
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
      "es": "Monitores 2026",
      "va": "Monitors 2026",
      "en": "Monitors 2026",
      "bg": "Монитори 2026",
      "cs": "Monitory 2026",
      "da": "Skærme 2026",
      "de": "Monitore 2026",
      "el": "Οθόνες 2026",
      "et": "Monitorid 2026",
      "fi": "Näytöt 2026",
      "fr": "Moniteurs 2026",
      "ga": "Monatóirí 2026",
      "hr": "Monitori 2026",
      "hu": "Monitorok 2026",
      "it": "Monitor 2026",
      "lt": "Monitoriai 2026",
      "lv": "Monitori 2026",
      "mt": "Monitors 2026",
      "nl": "Monitoren 2026",
      "pl": "Monitory 2026",
      "pt": "Monitores 2026",
      "ro": "Monitoare 2026",
      "sk": "Monitory 2026",
      "sl": "Monitorji 2026",
      "sv": "Skärmar 2026"
    },
    "h2": {
      "es": "Identifica las partes de un monitor",
      "va": "Identifica les parts d'un monitor",
      "en": "Identify the parts of a monitor",
      "bg": "Разпознай частите на монитор",
      "cs": "Rozpoznej části monitoru",
      "da": "Identificér delene på en skærm",
      "de": "Bestimme die Teile eines Monitors",
      "el": "Αναγνώρισε τα μέρη μιας οθόνης",
      "et": "Tuvasta monitori osad",
      "fi": "Tunnista näytön osat",
      "fr": "Identifie les parties d'un moniteur",
      "ga": "Aithin codanna monatóra",
      "hr": "Prepoznaj dijelove monitora",
      "hu": "Ismerd fel egy monitor részeit",
      "it": "Identifica le parti di un monitor",
      "lt": "Atpažink monitoriaus dalis",
      "lv": "Atpazīsti monitora daļas",
      "mt": "Identifika l-partijiet ta' monitor",
      "nl": "Herken de onderdelen van een monitor",
      "pl": "Rozpoznaj części monitora",
      "pt": "Identifica as partes de um monitor",
      "ro": "Identifică părțile unui monitor",
      "sk": "Rozpoznaj časti monitora",
      "sl": "Prepoznaj dele monitorja",
      "sv": "Identifiera delarna på en bildskärm"
    },
    "desc": {
      "es": "Los 3 monitores más vendidos en PcComponentes. Arrastra cada etiqueta a su sitio: panel, soporte, controles y conectores de vídeo y audio.",
      "va": "Els 3 monitors més venuts a PcComponentes. Arrossega cada etiqueta al seu lloc: panell, suport, controls i connectors de vídeo i àudio.",
      "en": "The 3 best-selling monitors at PcComponentes. Drag each label to its place: panel, stand, controls and video and audio connectors.",
      "bg": "3-те най-продавани монитора в PcComponentes. Плъзни всеки етикет на мястото му: панел, стойка, управление и видео и аудио конектори.",
      "cs": "3 nejprodávanější monitory v PcComponentes. Přetáhni každý štítek na místo: panel, stojan, ovládání a video a audio konektory.",
      "da": "De 3 mest solgte skærme hos PcComponentes. Træk hver etiket til sin plads: panel, fod, knapper samt video- og lydstik.",
      "de": "Die 3 meistverkauften Monitore bei PcComponentes. Ziehe jedes Etikett an seinen Platz: Panel, Standfuß, Bedienelemente sowie Video- und Audioanschlüsse.",
      "el": "Οι 3 πιο πολυπώλητες οθόνες στο PcComponentes. Σύρε κάθε ετικέτα στη θέση της: πάνελ, βάση, χειριστήρια και υποδοχές βίντεο και ήχου.",
      "et": "PcComponentesi 3 enimmüüdud monitori. Lohista iga silt oma kohale: paneel, jalg, juhtnupud ning video- ja helipistikud.",
      "fi": "PcComponentesin 3 myydyintä näyttöä. Vedä jokainen tarra paikalleen: paneeli, jalka, säätimet sekä video- ja ääniliittimet.",
      "fr": "Les 3 moniteurs les plus vendus chez PcComponentes. Fais glisser chaque étiquette à sa place : dalle, pied, commandes et connecteurs vidéo et audio.",
      "ga": "Na 3 mhonatóir is mó díol ag PcComponentes. Tarraing gach lipéad go dtí a áit: painéal, seastán, rialuithe agus nascóirí físe agus fuaime.",
      "hr": "3 najprodavanija monitora u PcComponentesu. Povuci svaku oznaku na njezino mjesto: ploča, postolje, upravljanje te video i audio priključci.",
      "hu": "A PcComponentes 3 legkelendőbb monitora. Húzd minden címkét a helyére: panel, talp, kezelőszervek, valamint video- és audiocsatlakozók.",
      "it": "I 3 monitor più venduti su PcComponentes. Trascina ogni etichetta al suo posto: pannello, supporto, comandi e connettori video e audio.",
      "lt": "3 perkamiausi PcComponentes monitoriai. Nutempk kiekvieną etiketę į jos vietą: skydelis, stovas, valdikliai ir vaizdo bei garso jungtys.",
      "lv": "3 PcComponentes vispārdotākie monitori. Ievelc katru etiķeti tās vietā: panelis, statīvs, vadības elementi un video un audio savienotāji.",
      "mt": "L-3 monitors l-aktar mibjugħa f'PcComponentes. Kaxkar kull tikketta f'postha: pannell, stand, kontrolli u konnetturi tal-vidjo u l-awdjo.",
      "nl": "De 3 best verkochte monitoren bij PcComponentes. Sleep elk label naar zijn plek: paneel, voet, bediening en video- en audioaansluitingen.",
      "pl": "3 najlepiej sprzedające się monitory w PcComponentes. Przeciągnij każdą etykietę na miejsce: matryca, podstawa, sterowanie oraz złącza wideo i audio.",
      "pt": "Os 3 monitores mais vendidos na PcComponentes. Arrasta cada etiqueta para o seu lugar: painel, suporte, comandos e conectores de vídeo e áudio.",
      "ro": "Cele 3 monitoare cele mai vândute la PcComponentes. Trage fiecare etichetă la locul ei: panou, suport, comenzi și conectori video și audio.",
      "sk": "3 najpredávanejšie monitory v PcComponentes. Presuň každý štítok na miesto: panel, stojan, ovládanie a video a audio konektory.",
      "sl": "3 najbolj prodajani monitorji pri PcComponentes. Povleci vsako oznako na njeno mesto: plošča, stojalo, upravljanje ter video in zvočni priključki.",
      "sv": "De 3 mest sålda skärmarna hos PcComponentes. Dra varje etikett till rätt plats: panel, fot, reglage samt video- och ljudkontakter."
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
      "panel": {
        "es": "Panel IPS (pantalla)",
        "va": "Panell IPS (pantalla)",
        "en": "IPS panel (screen)",
        "bg": "IPS панел (екран)",
        "cs": "Panel IPS (obrazovka)",
        "da": "IPS-panel (skærm)",
        "de": "IPS-Panel (Bildschirm)",
        "el": "Πάνελ IPS (οθόνη)",
        "et": "IPS-paneel (ekraan)",
        "fi": "IPS-paneeli (näyttö)",
        "fr": "Dalle IPS (écran)",
        "ga": "Painéal IPS (scáileán)",
        "hr": "IPS ploča (zaslon)",
        "hu": "IPS-panel (kijelző)",
        "it": "Pannello IPS (schermo)",
        "lt": "IPS skydelis (ekranas)",
        "lv": "IPS panelis (ekrāns)",
        "mt": "Pannell IPS (skrin)",
        "nl": "IPS-paneel (scherm)",
        "pl": "Matryca IPS (ekran)",
        "pt": "Painel IPS (ecrã)",
        "ro": "Panou IPS (ecran)",
        "sk": "Panel IPS (obrazovka)",
        "sl": "Plošča IPS (zaslon)",
        "sv": "IPS-panel (skärm)"
      },
      "bisel": {
        "es": "Bisel inferior",
        "va": "Bisell inferior",
        "en": "Bottom bezel",
        "bg": "Долна рамка",
        "cs": "Spodní rámeček",
        "da": "Nederste kant",
        "de": "Unterer Rahmen",
        "el": "Κάτω πλαίσιο",
        "et": "Alumine raam",
        "fi": "Alakehys",
        "fr": "Bord inférieur",
        "ga": "Fráma íochtair",
        "hr": "Donji okvir",
        "hu": "Alsó keret",
        "it": "Cornice inferiore",
        "lt": "Apatinis rėmelis",
        "lv": "Apakšējais rāmis",
        "mt": "Qafas t'isfel",
        "nl": "Onderrand",
        "pl": "Dolna ramka",
        "pt": "Moldura inferior",
        "ro": "Ramă inferioară",
        "sk": "Spodný rámik",
        "sl": "Spodnji okvir",
        "sv": "Nedre ram"
      },
      "led": {
        "es": "LED de encendido",
        "va": "LED d'encesa",
        "en": "Power LED",
        "bg": "Светодиод за захранване",
        "cs": "LED napájení",
        "da": "Strøm-LED",
        "de": "Betriebs-LED",
        "el": "LED λειτουργίας",
        "et": "Toite LED",
        "fi": "Virran LED",
        "fr": "LED d'alimentation",
        "ga": "LED cumhachta",
        "hr": "LED napajanja",
        "hu": "Táp-LED",
        "it": "LED di accensione",
        "lt": "Maitinimo LED",
        "lv": "Barošanas LED",
        "mt": "LED tal-enerġija",
        "nl": "Aan/uit-LED",
        "pl": "Dioda zasilania",
        "pt": "LED de alimentação",
        "ro": "LED de alimentare",
        "sk": "LED napájania",
        "sl": "LED napajanja",
        "sv": "Ström-LED"
      },
      "columna": {
        "es": "Columna del soporte",
        "va": "Columna del suport",
        "en": "Stand column",
        "bg": "Колона на стойката",
        "cs": "Sloupek stojanu",
        "da": "Standersøjle",
        "de": "Standsäule",
        "el": "Στήλη βάσης",
        "et": "Aluse sammas",
        "fi": "Jalan pylväs",
        "fr": "Colonne du pied",
        "ga": "Colún an tseastáin",
        "hr": "Stup postolja",
        "hu": "Állványoszlop",
        "it": "Colonna del supporto",
        "lt": "Stovo kolona",
        "lv": "Statīva kolonna",
        "mt": "Kolonna tal-istand",
        "nl": "Standaardkolom",
        "pl": "Kolumna podstawy",
        "pt": "Coluna do suporte",
        "ro": "Coloana suportului",
        "sk": "Stĺpik stojana",
        "sl": "Steber stojala",
        "sv": "Stativpelare"
      },
      "peana": {
        "es": "Peana (base)",
        "va": "Peu (base)",
        "en": "Base (foot)",
        "bg": "Основа (крак)",
        "cs": "Podstavec",
        "da": "Fod",
        "de": "Standfuß",
        "el": "Βάση (πόδι)",
        "et": "Alus (jalg)",
        "fi": "Jalusta",
        "fr": "Base (pied)",
        "ga": "Bonn (cos)",
        "hr": "Postolje (noga)",
        "hu": "Talp",
        "it": "Base (piede)",
        "lt": "Pagrindas (koja)",
        "lv": "Pamatne (kāja)",
        "mt": "Bażi (sieq)",
        "nl": "Voet",
        "pl": "Podstawa (stopka)",
        "pt": "Base (pé)",
        "ro": "Bază (picior)",
        "sk": "Podstavec",
        "sl": "Podstavek",
        "sv": "Fot"
      },
      "vesa": {
        "es": "Anclaje VESA 100×100",
        "va": "Ancoratge VESA 100×100",
        "en": "VESA 100×100 mount",
        "bg": "Закрепване VESA 100×100",
        "cs": "Úchyt VESA 100×100",
        "da": "VESA 100×100-beslag",
        "de": "VESA-Halterung 100×100",
        "el": "Στήριξη VESA 100×100",
        "et": "VESA 100×100 kinnitus",
        "fi": "VESA 100×100 -kiinnitys",
        "fr": "Fixation VESA 100×100",
        "ga": "Feistiú VESA 100×100",
        "hr": "VESA nosač 100×100",
        "hu": "VESA 100×100 rögzítés",
        "it": "Attacco VESA 100×100",
        "lt": "VESA 100×100 tvirtinimas",
        "lv": "VESA 100×100 stiprinājums",
        "mt": "Immuntar VESA 100×100",
        "nl": "VESA 100×100-bevestiging",
        "pl": "Mocowanie VESA 100×100",
        "pt": "Fixação VESA 100×100",
        "ro": "Prindere VESA 100×100",
        "sk": "Úchyt VESA 100×100",
        "sl": "Nosilec VESA 100×100",
        "sv": "VESA 100×100-fäste"
      },
      "osd": {
        "es": "Joystick del menú OSD",
        "va": "Joystick del menú OSD",
        "en": "OSD menu joystick",
        "bg": "Джойстик на OSD менюто",
        "cs": "Joystick nabídky OSD",
        "da": "Joystick til OSD-menu",
        "de": "Joystick des OSD-Menüs",
        "el": "Joystick μενού OSD",
        "et": "OSD-menüü juhtkang",
        "fi": "OSD-valikon ohjainnuppi",
        "fr": "Joystick du menu OSD",
        "ga": "Luamhán stiúrtha roghchlár OSD",
        "hr": "Joystick OSD izbornika",
        "hu": "OSD-menü joystick",
        "it": "Joystick del menu OSD",
        "lt": "OSD meniu vairalazdė",
        "lv": "OSD izvēlnes kursorsvira",
        "mt": "Joystick tal-menu OSD",
        "nl": "OSD-menujoystick",
        "pl": "Joystick menu OSD",
        "pt": "Joystick do menu OSD",
        "ro": "Joystick meniu OSD",
        "sk": "Joystick ponuky OSD",
        "sl": "Igralna palica menija OSD",
        "sv": "Joystick för OSD-menyn"
      },
      "power": {
        "es": "Entrada de alimentación",
        "va": "Entrada d'alimentació",
        "en": "Power input",
        "bg": "Захранващ вход",
        "cs": "Napájecí vstup",
        "da": "Strømindgang",
        "de": "Stromeingang",
        "el": "Είσοδος τροφοδοσίας",
        "et": "Toitesisend",
        "fi": "Virtatulo",
        "fr": "Entrée d'alimentation",
        "ga": "Ionchur cumhachta",
        "hr": "Ulaz napajanja",
        "hu": "Tápbemenet",
        "it": "Ingresso di alimentazione",
        "lt": "Maitinimo įvestis",
        "lv": "Barošanas ieeja",
        "mt": "Input tal-enerġija",
        "nl": "Voedingsingang",
        "pl": "Wejście zasilania",
        "pt": "Entrada de alimentação",
        "ro": "Intrare de alimentare",
        "sk": "Napájací vstup",
        "sl": "Napajalni vhod",
        "sv": "Strömingång"
      },
      "hdmi": {
        "es": "Puerto HDMI",
        "va": "Port HDMI",
        "en": "HDMI port",
        "bg": "HDMI порт",
        "cs": "Port HDMI",
        "da": "HDMI-port",
        "de": "HDMI-Anschluss",
        "el": "Θύρα HDMI",
        "et": "HDMI-port",
        "fi": "HDMI-portti",
        "fr": "Port HDMI",
        "ga": "Port HDMI",
        "hr": "HDMI port",
        "hu": "HDMI-port",
        "it": "Porta HDMI",
        "lt": "HDMI prievadas",
        "lv": "HDMI ports",
        "mt": "Port HDMI",
        "nl": "HDMI-poort",
        "pl": "Port HDMI",
        "pt": "Porta HDMI",
        "ro": "Port HDMI",
        "sk": "Port HDMI",
        "sl": "Vrata HDMI",
        "sv": "HDMI-port"
      },
      "dp": {
        "es": "DisplayPort",
        "va": "DisplayPort",
        "en": "DisplayPort",
        "bg": "DisplayPort",
        "cs": "DisplayPort",
        "da": "DisplayPort",
        "de": "DisplayPort",
        "el": "DisplayPort",
        "et": "DisplayPort",
        "fi": "DisplayPort",
        "fr": "DisplayPort",
        "ga": "DisplayPort",
        "hr": "DisplayPort",
        "hu": "DisplayPort",
        "it": "DisplayPort",
        "lt": "DisplayPort",
        "lv": "DisplayPort",
        "mt": "DisplayPort",
        "nl": "DisplayPort",
        "pl": "DisplayPort",
        "pt": "DisplayPort",
        "ro": "DisplayPort",
        "sk": "DisplayPort",
        "sl": "DisplayPort",
        "sv": "DisplayPort"
      },
      "audio": {
        "es": "Salida de auriculares",
        "va": "Eixida d'auriculars",
        "en": "Headphone output",
        "bg": "Изход за слушалки",
        "cs": "Výstup na sluchátka",
        "da": "Hovedtelefonudgang",
        "de": "Kopfhörerausgang",
        "el": "Έξοδος ακουστικών",
        "et": "Kõrvaklappide väljund",
        "fi": "Kuulokelähtö",
        "fr": "Sortie casque",
        "ga": "Aschur cluasán",
        "hr": "Izlaz za slušalice",
        "hu": "Fejhallgató-kimenet",
        "it": "Uscita cuffie",
        "lt": "Ausinių išvestis",
        "lv": "Austiņu izeja",
        "mt": "Output tal-headphones",
        "nl": "Hoofdtelefoonuitgang",
        "pl": "Wyjście słuchawkowe",
        "pt": "Saída de auscultadores",
        "ro": "Ieșire căști",
        "sk": "Výstup na slúchadlá",
        "sl": "Izhod za slušalke",
        "sv": "Hörlursutgång"
      },
      "altavoces": {
        "es": "Altavoces integrados",
        "va": "Altaveus integrats",
        "en": "Built-in speakers",
        "bg": "Вградени високоговорители",
        "cs": "Vestavěné reproduktory",
        "da": "Indbyggede højttalere",
        "de": "Eingebaute Lautsprecher",
        "el": "Ενσωματωμένα ηχεία",
        "et": "Sisseehitatud kõlarid",
        "fi": "Sisäänrakennetut kaiuttimet",
        "fr": "Haut-parleurs intégrés",
        "ga": "Callairí ionsuite",
        "hr": "Ugrađeni zvučnici",
        "hu": "Beépített hangszórók",
        "it": "Altoparlanti integrati",
        "lt": "Integruoti garsiakalbiai",
        "lv": "Iebūvēti skaļruņi",
        "mt": "Spikers integrati",
        "nl": "Ingebouwde luidsprekers",
        "pl": "Wbudowane głośniki",
        "pt": "Altifalantes integrados",
        "ro": "Difuzoare integrate",
        "sk": "Vstavané reproduktory",
        "sl": "Vgrajeni zvočniki",
        "sv": "Inbyggda högtalare"
      }
    },
    "products": [
      {
        "id": "msi272f",
        "name": "MSI MAG 272F X24",
        "sub": {
          "es": "27\" · Full HD · 240 Hz · Rapid IPS",
          "va": "27\" · Full HD · 240 Hz · Rapid IPS",
          "en": "27\" · Full HD · 240 Hz · Rapid IPS",
          "bg": "27\" · Full HD · 240 Hz · Rapid IPS",
          "cs": "27\" · Full HD · 240 Hz · Rapid IPS",
          "da": "27\" · Full HD · 240 Hz · Rapid IPS",
          "de": "27\" · Full HD · 240 Hz · Rapid IPS",
          "el": "27\" · Full HD · 240 Hz · Rapid IPS",
          "et": "27\" · Full HD · 240 Hz · Rapid IPS",
          "fi": "27\" · Full HD · 240 Hz · Rapid IPS",
          "fr": "27\" · Full HD · 240 Hz · Rapid IPS",
          "ga": "27\" · Full HD · 240 Hz · Rapid IPS",
          "hr": "27\" · Full HD · 240 Hz · Rapid IPS",
          "hu": "27\" · Full HD · 240 Hz · Rapid IPS",
          "it": "27\" · Full HD · 240 Hz · Rapid IPS",
          "lt": "27\" · Full HD · 240 Hz · Rapid IPS",
          "lv": "27\" · Full HD · 240 Hz · Rapid IPS",
          "mt": "27\" · Full HD · 240 Hz · Rapid IPS",
          "nl": "27\" · Full HD · 240 Hz · Rapid IPS",
          "pl": "27\" · Full HD · 240 Hz · Rapid IPS",
          "pt": "27\" · Full HD · 240 Hz · Rapid IPS",
          "ro": "27\" · Full HD · 240 Hz · Rapid IPS",
          "sk": "27\" · Full HD · 240 Hz · Rapid IPS",
          "sl": "27\" · Full HD · 240 Hz · Rapid IPS",
          "sv": "27\" · Full HD · 240 Hz · Rapid IPS"
        },
        "url": "https://www.pccomponentes.com/monitores-pc",
        "img": "msi-mag-272f.svg",
        "parts": [
          "panel",
          "bisel",
          "columna",
          "peana",
          "vesa",
          "osd",
          "power",
          "hdmi",
          "dp",
          "audio"
        ],
        "pos": {
          "panel": [
            150,
            100
          ],
          "bisel": [
            150,
            178
          ],
          "columna": [
            150,
            205
          ],
          "peana": [
            150,
            245
          ],
          "vesa": [
            366,
            72
          ],
          "osd": [
            410,
            112
          ],
          "power": [
            47,
            329
          ],
          "hdmi": [
            129,
            329
          ],
          "dp": [
            164,
            329
          ],
          "audio": [
            196,
            329
          ]
        }
      },
      {
        "id": "aocq27",
        "name": "AOC Q27G42XE",
        "sub": {
          "es": "27\" · QHD · 180 Hz · Fast IPS · altavoces",
          "va": "27\" · QHD · 180 Hz · Fast IPS · altaveus",
          "en": "27\" · QHD · 180 Hz · Fast IPS · speakers",
          "bg": "27\" · QHD · 180 Hz · Fast IPS · високоговорители",
          "cs": "27\" · QHD · 180 Hz · Fast IPS · reproduktory",
          "da": "27\" · QHD · 180 Hz · Fast IPS · højttalere",
          "de": "27\" · QHD · 180 Hz · Fast IPS · Lautsprecher",
          "el": "27\" · QHD · 180 Hz · Fast IPS · ηχεία",
          "et": "27\" · QHD · 180 Hz · Fast IPS · kõlarid",
          "fi": "27\" · QHD · 180 Hz · Fast IPS · kaiuttimet",
          "fr": "27\" · QHD · 180 Hz · Fast IPS · haut-parleurs",
          "ga": "27\" · QHD · 180 Hz · Fast IPS · callairí",
          "hr": "27\" · QHD · 180 Hz · Fast IPS · zvučnici",
          "hu": "27\" · QHD · 180 Hz · Fast IPS · hangszórók",
          "it": "27\" · QHD · 180 Hz · Fast IPS · altoparlanti",
          "lt": "27\" · QHD · 180 Hz · Fast IPS · garsiakalbiai",
          "lv": "27\" · QHD · 180 Hz · Fast IPS · skaļruņi",
          "mt": "27\" · QHD · 180 Hz · Fast IPS · spikers",
          "nl": "27\" · QHD · 180 Hz · Fast IPS · luidsprekers",
          "pl": "27\" · QHD · 180 Hz · Fast IPS · głośniki",
          "pt": "27\" · QHD · 180 Hz · Fast IPS · altifalantes",
          "ro": "27\" · QHD · 180 Hz · Fast IPS · difuzoare",
          "sk": "27\" · QHD · 180 Hz · Fast IPS · reproduktory",
          "sl": "27\" · QHD · 180 Hz · Fast IPS · zvočniki",
          "sv": "27\" · QHD · 180 Hz · Fast IPS · högtalare"
        },
        "url": "https://www.pccomponentes.com/monitores-pc",
        "img": "aoc-q27g42xe.svg",
        "parts": [
          "panel",
          "altavoces",
          "led",
          "columna",
          "peana",
          "vesa",
          "power",
          "hdmi",
          "dp",
          "audio"
        ],
        "pos": {
          "panel": [
            150,
            100
          ],
          "altavoces": [
            47,
            178
          ],
          "led": [
            262,
            178
          ],
          "columna": [
            150,
            205
          ],
          "peana": [
            150,
            245
          ],
          "vesa": [
            366,
            72
          ],
          "power": [
            47,
            329
          ],
          "hdmi": [
            129,
            329
          ],
          "dp": [
            164,
            329
          ],
          "audio": [
            196,
            329
          ]
        }
      },
      {
        "id": "pccomely",
        "name": "PcCom Elysium Pro 27\"",
        "sub": {
          "es": "27\" · QHD · 200 Hz · Fast IPS",
          "va": "27\" · QHD · 200 Hz · Fast IPS",
          "en": "27\" · QHD · 200 Hz · Fast IPS",
          "bg": "27\" · QHD · 200 Hz · Fast IPS",
          "cs": "27\" · QHD · 200 Hz · Fast IPS",
          "da": "27\" · QHD · 200 Hz · Fast IPS",
          "de": "27\" · QHD · 200 Hz · Fast IPS",
          "el": "27\" · QHD · 200 Hz · Fast IPS",
          "et": "27\" · QHD · 200 Hz · Fast IPS",
          "fi": "27\" · QHD · 200 Hz · Fast IPS",
          "fr": "27\" · QHD · 200 Hz · Fast IPS",
          "ga": "27\" · QHD · 200 Hz · Fast IPS",
          "hr": "27\" · QHD · 200 Hz · Fast IPS",
          "hu": "27\" · QHD · 200 Hz · Fast IPS",
          "it": "27\" · QHD · 200 Hz · Fast IPS",
          "lt": "27\" · QHD · 200 Hz · Fast IPS",
          "lv": "27\" · QHD · 200 Hz · Fast IPS",
          "mt": "27\" · QHD · 200 Hz · Fast IPS",
          "nl": "27\" · QHD · 200 Hz · Fast IPS",
          "pl": "27\" · QHD · 200 Hz · Fast IPS",
          "pt": "27\" · QHD · 200 Hz · Fast IPS",
          "ro": "27\" · QHD · 200 Hz · Fast IPS",
          "sk": "27\" · QHD · 200 Hz · Fast IPS",
          "sl": "27\" · QHD · 200 Hz · Fast IPS",
          "sv": "27\" · QHD · 200 Hz · Fast IPS"
        },
        "url": "https://www.pccomponentes.com/monitores-pc",
        "img": "pccom-elysium-pro.svg",
        "parts": [
          "panel",
          "bisel",
          "led",
          "columna",
          "peana",
          "vesa",
          "osd",
          "power",
          "hdmi",
          "dp"
        ],
        "pos": {
          "panel": [
            150,
            100
          ],
          "bisel": [
            150,
            178
          ],
          "led": [
            262,
            178
          ],
          "columna": [
            150,
            205
          ],
          "peana": [
            150,
            245
          ],
          "vesa": [
            366,
            72
          ],
          "osd": [
            410,
            112
          ],
          "power": [
            47,
            329
          ],
          "hdmi": [
            129,
            329
          ],
          "dp": [
            164,
            329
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
