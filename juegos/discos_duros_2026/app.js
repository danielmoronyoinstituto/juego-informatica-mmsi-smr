/* ==========================================================================
   Discos duros y SSD 2026 — Test de componentes (motor común «Juegos de componentes 2026»)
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
      "es": "Discos duros y SSD 2026",
      "va": "Discos durs i SSD 2026",
      "en": "Hard drives and SSDs 2026",
      "bg": "Твърди дискове и SSD 2026",
      "cs": "Pevné disky a SSD 2026",
      "da": "Harddiske og SSD 2026",
      "de": "Festplatten und SSDs 2026",
      "el": "Σκληροί δίσκοι και SSD 2026",
      "et": "Kõvakettad ja SSD-d 2026",
      "fi": "Kiintolevyt ja SSD:t 2026",
      "fr": "Disques durs et SSD 2026",
      "ga": "Dioscaí crua agus SSDanna 2026",
      "hr": "Tvrdi diskovi i SSD 2026",
      "hu": "Merevlemezek és SSD-k 2026",
      "it": "Dischi rigidi e SSD 2026",
      "lt": "Standieji diskai ir SSD 2026",
      "lv": "Cietie diski un SSD 2026",
      "mt": "Hard disks u SSDs 2026",
      "nl": "Harde schijven en SSD's 2026",
      "pl": "Dyski twarde i SSD 2026",
      "pt": "Discos rígidos e SSD 2026",
      "ro": "Hard diskuri și SSD-uri 2026",
      "sk": "Pevné disky a SSD 2026",
      "sl": "Trdi diski in SSD 2026",
      "sv": "Hårddiskar och SSD 2026"
    },
    "h2": {
      "es": "Identifica las partes de una unidad de almacenamiento",
      "va": "Identifica les parts d'una unitat d'emmagatzematge",
      "en": "Identify the parts of a storage drive",
      "bg": "Разпознай частите на устройство за съхранение",
      "cs": "Rozpoznej části úložné jednotky",
      "da": "Identificér delene på et lagerdrev",
      "de": "Bestimme die Teile eines Speicherlaufwerks",
      "el": "Αναγνώρισε τα μέρη μιας μονάδας αποθήκευσης",
      "et": "Tuvasta salvestusseadme osad",
      "fi": "Tunnista tallennusaseman osat",
      "fr": "Identifie les parties d'une unité de stockage",
      "ga": "Aithin codanna tiomántáin stórála",
      "hr": "Prepoznaj dijelove jedinice za pohranu",
      "hu": "Ismerd fel egy tárolóegység részeit",
      "it": "Identifica le parti di un'unità di archiviazione",
      "lt": "Atpažink saugojimo įrenginio dalis",
      "lv": "Atpazīsti krātuves ierīces daļas",
      "mt": "Identifika l-partijiet ta' unità tal-ħżin",
      "nl": "Herken de onderdelen van een opslagstation",
      "pl": "Rozpoznaj części nośnika danych",
      "pt": "Identifica as partes de uma unidade de armazenamento",
      "ro": "Identifică părțile unei unități de stocare",
      "sk": "Rozpoznaj časti úložnej jednotky",
      "sl": "Prepoznaj dele pomnilniške enote",
      "sv": "Identifiera delarna på en lagringsenhet"
    },
    "desc": {
      "es": "Las 4 unidades más vendidas en PcComponentes: tres SSD M.2 NVMe y un disco duro mecánico de 3,5\". Compara sus conectores y componentes.",
      "va": "Les 4 unitats més venudes a PcComponentes: tres SSD M.2 NVMe i un disc dur mecànic de 3,5\". Compara els seus connectors i components.",
      "en": "The 4 best-selling drives at PcComponentes: three M.2 NVMe SSDs and one 3.5\" mechanical hard drive. Compare their connectors and components.",
      "bg": "4-те най-продавани устройства в PcComponentes: три SSD M.2 NVMe и механичен диск 3,5\". Сравни конекторите и компонентите им.",
      "cs": "4 nejprodávanější jednotky v PcComponentes: tři SSD M.2 NVMe a mechanický disk 3,5\". Porovnej jejich konektory a součástky.",
      "da": "De 4 mest solgte drev hos PcComponentes: tre M.2 NVMe-SSD og en mekanisk 3,5\"-harddisk. Sammenlign deres stik og komponenter.",
      "de": "Die 4 meistverkauften Laufwerke bei PcComponentes: drei M.2-NVMe-SSDs und eine mechanische 3,5\"-Festplatte. Vergleiche ihre Anschlüsse und Bauteile.",
      "el": "Οι 4 πιο πολυπώλητες μονάδες στο PcComponentes: τρεις SSD M.2 NVMe και ένας μηχανικός δίσκος 3,5\". Σύγκρινε τις υποδοχές και τα εξαρτήματά τους.",
      "et": "PcComponentesi 4 enimmüüdud draivi: kolm M.2 NVMe SSD-d ja mehaaniline 3,5\" kõvaketas. Võrdle nende pistikuid ja komponente.",
      "fi": "PcComponentesin 4 myydyintä asemaa: kolme M.2 NVMe -SSD:tä ja mekaaninen 3,5\":n kiintolevy. Vertaa niiden liittimiä ja komponentteja.",
      "fr": "Les 4 unités les plus vendues chez PcComponentes : trois SSD M.2 NVMe et un disque dur mécanique 3,5\". Compare leurs connecteurs et composants.",
      "ga": "Na 4 thiomántán is mó díol ag PcComponentes: trí SSD M.2 NVMe agus diosca crua meicniúil 3.5\". Cuir a nascóirí agus a gcomhpháirteanna i gcomparáid.",
      "hr": "4 najprodavanije jedinice u PcComponentesu: tri M.2 NVMe SSD-a i mehanički disk od 3,5\". Usporedi njihove priključke i komponente.",
      "hu": "A PcComponentes 4 legkelendőbb meghajtója: három M.2 NVMe SSD és egy 3,5\"-es mechanikus merevlemez. Hasonlítsd össze a csatlakozóikat és alkatrészeiket.",
      "it": "Le 4 unità più vendute su PcComponentes: tre SSD M.2 NVMe e un disco rigido meccanico da 3,5\". Confronta connettori e componenti.",
      "lt": "4 perkamiausi PcComponentes įrenginiai: trys M.2 NVMe SSD ir mechaninis 3,5\" standusis diskas. Palygink jų jungtis ir komponentus.",
      "lv": "4 PcComponentes vispārdotākie diskdziņi: trīs M.2 NVMe SSD un mehānisks 3,5\" cietais disks. Salīdzini to savienotājus un komponentus.",
      "mt": "L-4 unitajiet l-aktar mibjugħa f'PcComponentes: tliet SSDs M.2 NVMe u hard disk mekkaniku ta' 3.5\". Qabbel il-konnetturi u l-komponenti tagħhom.",
      "nl": "De 4 best verkochte stations bij PcComponentes: drie M.2 NVMe-SSD's en een mechanische 3,5\"-harde schijf. Vergelijk hun aansluitingen en componenten.",
      "pl": "4 najlepiej sprzedające się nośniki w PcComponentes: trzy SSD M.2 NVMe i mechaniczny dysk 3,5\". Porównaj ich złącza i podzespoły.",
      "pt": "As 4 unidades mais vendidas na PcComponentes: três SSD M.2 NVMe e um disco rígido mecânico de 3,5\". Compara os seus conectores e componentes.",
      "ro": "Cele 4 unități cele mai vândute la PcComponentes: trei SSD M.2 NVMe și un hard disk mecanic de 3,5\". Compară conectorii și componentele lor.",
      "sk": "4 najpredávanejšie jednotky v PcComponentes: tri SSD M.2 NVMe a mechanický disk 3,5\". Porovnaj ich konektory a súčiastky.",
      "sl": "4 najbolj prodajane enote pri PcComponentes: trije SSD M.2 NVMe in mehanski disk 3,5\". Primerjaj njihove priključke in komponente.",
      "sv": "De 4 mest sålda enheterna hos PcComponentes: tre M.2 NVMe-SSD och en mekanisk 3,5\"-hårddisk. Jämför deras kontakter och komponenter."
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
      "conector": {
        "es": "Conector M.2 (clave M)",
        "va": "Connector M.2 (clau M)",
        "en": "M.2 connector (M key)",
        "bg": "Конектор M.2 (ключ M)",
        "cs": "Konektor M.2 (klíč M)",
        "da": "M.2-stik (M-nøgle)",
        "de": "M.2-Anschluss (M-Key)",
        "el": "Υποδοχή M.2 (κλειδί M)",
        "et": "M.2 pistik (M-võti)",
        "fi": "M.2-liitin (M-avain)",
        "fr": "Connecteur M.2 (clé M)",
        "ga": "Nascóir M.2 (eochair M)",
        "hr": "M.2 priključak (ključ M)",
        "hu": "M.2 csatlakozó (M kulcs)",
        "it": "Connettore M.2 (chiave M)",
        "lt": "M.2 jungtis (M raktas)",
        "lv": "M.2 savienotājs (M atslēga)",
        "mt": "Konnettur M.2 (ċavetta M)",
        "nl": "M.2-aansluiting (M-key)",
        "pl": "Złącze M.2 (klucz M)",
        "pt": "Conector M.2 (chave M)",
        "ro": "Conector M.2 (cheie M)",
        "sk": "Konektor M.2 (kľúč M)",
        "sl": "Priključek M.2 (ključ M)",
        "sv": "M.2-kontakt (M-nyckel)"
      },
      "muesca": {
        "es": "Muesca de la clave M",
        "va": "Osca de la clau M",
        "en": "M-key notch",
        "bg": "Прорез на ключ M",
        "cs": "Zářez klíče M",
        "da": "M-nøglehak",
        "de": "Kerbe des M-Keys",
        "el": "Εγκοπή κλειδιού M",
        "et": "M-võtme sälk",
        "fi": "M-avaimen lovi",
        "fr": "Encoche de la clé M",
        "ga": "Eang eochair M",
        "hr": "Usjek ključa M",
        "hu": "M kulcs bevágása",
        "it": "Tacca della chiave M",
        "lt": "M rakto įpjova",
        "lv": "M atslēgas iegriezums",
        "mt": "Notch taċ-ċavetta M",
        "nl": "M-key-inkeping",
        "pl": "Wycięcie klucza M",
        "pt": "Entalhe da chave M",
        "ro": "Crestătura cheii M",
        "sk": "Zárez kľúča M",
        "sl": "Zareza ključa M",
        "sv": "M-nyckelskåra"
      },
      "tornillo": {
        "es": "Semicírculo del tornillo",
        "va": "Semicercle del cargol",
        "en": "Screw half-moon",
        "bg": "Полумесец за винта",
        "cs": "Půlměsíc pro šroub",
        "da": "Halvmåne til skruen",
        "de": "Halbrunde Schraubkerbe",
        "el": "Ημισέληνος για τη βίδα",
        "et": "Kruvi poolkuu",
        "fi": "Ruuvin puolikuu",
        "fr": "Demi-lune de la vis",
        "ga": "Corrán don scriú",
        "hr": "Polumjesec za vijak",
        "hu": "Csavarhoz való félhold",
        "it": "Mezzaluna della vite",
        "lt": "Varžto pusmėnulis",
        "lv": "Skrūves pusmēness",
        "mt": "Nofs qamar għall-vit",
        "nl": "Halve maan voor de schroef",
        "pl": "Półokrągłe wycięcie na śrubę",
        "pt": "Meia-lua do parafuso",
        "ro": "Semilună pentru șurub",
        "sk": "Polmesiac pre skrutku",
        "sl": "Polmesec za vijak",
        "sv": "Halvmåne för skruven"
      },
      "controlador": {
        "es": "Controlador",
        "va": "Controlador",
        "en": "Controller",
        "bg": "Контролер",
        "cs": "Řadič",
        "da": "Controller",
        "de": "Controller",
        "el": "Ελεγκτής",
        "et": "Kontroller",
        "fi": "Ohjain",
        "fr": "Contrôleur",
        "ga": "Rialaitheoir",
        "hr": "Kontroler",
        "hu": "Vezérlő",
        "it": "Controller",
        "lt": "Valdiklis",
        "lv": "Kontrolieris",
        "mt": "Kontrollur",
        "nl": "Controller",
        "pl": "Kontroler",
        "pt": "Controlador",
        "ro": "Controler",
        "sk": "Radič",
        "sl": "Krmilnik",
        "sv": "Styrenhet"
      },
      "dram": {
        "es": "Caché DRAM",
        "va": "Memòria cau DRAM",
        "en": "DRAM cache",
        "bg": "DRAM кеш",
        "cs": "Mezipaměť DRAM",
        "da": "DRAM-cache",
        "de": "DRAM-Cache",
        "el": "Κρυφή μνήμη DRAM",
        "et": "DRAM-vahemälu",
        "fi": "DRAM-välimuisti",
        "fr": "Cache DRAM",
        "ga": "Taisce DRAM",
        "hr": "DRAM predmemorija",
        "hu": "DRAM gyorsítótár",
        "it": "Cache DRAM",
        "lt": "DRAM podėlis",
        "lv": "DRAM kešatmiņa",
        "mt": "Cache DRAM",
        "nl": "DRAM-cache",
        "pl": "Pamięć podręczna DRAM",
        "pt": "Cache DRAM",
        "ro": "Cache DRAM",
        "sk": "Vyrovnávacia pamäť DRAM",
        "sl": "Predpomnilnik DRAM",
        "sv": "DRAM-cache"
      },
      "nand": {
        "es": "Chips de memoria NAND",
        "va": "Xips de memòria NAND",
        "en": "NAND flash chips",
        "bg": "Чипове памет NAND",
        "cs": "Paměťové čipy NAND",
        "da": "NAND-hukommelseschips",
        "de": "NAND-Flash-Chips",
        "el": "Τσιπ μνήμης NAND",
        "et": "NAND-mälukiibid",
        "fi": "NAND-muistipiirit",
        "fr": "Puces de mémoire NAND",
        "ga": "Sliseanna cuimhne NAND",
        "hr": "NAND memorijski čipovi",
        "hu": "NAND memóriachipek",
        "it": "Chip di memoria NAND",
        "lt": "NAND atminties lustai",
        "lv": "NAND atmiņas mikroshēmas",
        "mt": "Ċipep tal-memorja NAND",
        "nl": "NAND-geheugenchips",
        "pl": "Kości pamięci NAND",
        "pt": "Chips de memória NAND",
        "ro": "Cipuri de memorie NAND",
        "sk": "Pamäťové čipy NAND",
        "sl": "Pomnilniški čipi NAND",
        "sv": "NAND-minneschip"
      },
      "etiqueta": {
        "es": "Etiqueta del modelo",
        "va": "Etiqueta del model",
        "en": "Model label",
        "bg": "Етикет на модела",
        "cs": "Štítek modelu",
        "da": "Modeletiket",
        "de": "Modelletikett",
        "el": "Ετικέτα μοντέλου",
        "et": "Mudeli silt",
        "fi": "Mallitarra",
        "fr": "Étiquette du modèle",
        "ga": "Lipéad an mhúnla",
        "hr": "Naljepnica modela",
        "hu": "Típuscímke",
        "it": "Etichetta del modello",
        "lt": "Modelio lipdukas",
        "lv": "Modeļa uzlīme",
        "mt": "Tikketta tal-mudell",
        "nl": "Modellabel",
        "pl": "Etykieta modelu",
        "pt": "Etiqueta do modelo",
        "ro": "Eticheta modelului",
        "sk": "Štítok modelu",
        "sl": "Nalepka modela",
        "sv": "Modelletikett"
      },
      "condensadores": {
        "es": "Condensadores",
        "va": "Condensadors",
        "en": "Capacitors",
        "bg": "Кондензатори",
        "cs": "Kondenzátory",
        "da": "Kondensatorer",
        "de": "Kondensatoren",
        "el": "Πυκνωτές",
        "et": "Kondensaatorid",
        "fi": "Kondensaattorit",
        "fr": "Condensateurs",
        "ga": "Toilleoirí",
        "hr": "Kondenzatori",
        "hu": "Kondenzátorok",
        "it": "Condensatori",
        "lt": "Kondensatoriai",
        "lv": "Kondensatori",
        "mt": "Kapaċituri",
        "nl": "Condensatoren",
        "pl": "Kondensatory",
        "pt": "Condensadores",
        "ro": "Condensatoare",
        "sk": "Kondenzátory",
        "sl": "Kondenzatorji",
        "sv": "Kondensatorer"
      },
      "tapa": {
        "es": "Tapa sellada",
        "va": "Tapa segellada",
        "en": "Sealed cover",
        "bg": "Запечатан капак",
        "cs": "Utěsněný kryt",
        "da": "Forseglet låg",
        "de": "Versiegelter Deckel",
        "el": "Σφραγισμένο καπάκι",
        "et": "Suletud kaas",
        "fi": "Sinetöity kansi",
        "fr": "Capot scellé",
        "ga": "Clúdach séalaithe",
        "hr": "Zapečaćeni poklopac",
        "hu": "Lezárt fedél",
        "it": "Coperchio sigillato",
        "lt": "Užsandarintas dangtis",
        "lv": "Noslēgts vāks",
        "mt": "Għatu ssiġillat",
        "nl": "Verzegeld deksel",
        "pl": "Uszczelniona pokrywa",
        "pt": "Tampa selada",
        "ro": "Capac sigilat",
        "sk": "Utesnený kryt",
        "sl": "Zatesnjen pokrov",
        "sv": "Förseglat lock"
      },
      "respiradero": {
        "es": "Orificio de respiración",
        "va": "Orifici de respiració",
        "en": "Breather hole",
        "bg": "Отвор за дишане",
        "cs": "Dýchací otvor",
        "da": "Ventilationshul",
        "de": "Belüftungsloch",
        "el": "Οπή αερισμού",
        "et": "Hingamisava",
        "fi": "Hengitysreikä",
        "fr": "Orifice de respiration",
        "ga": "Poll análaithe",
        "hr": "Otvor za disanje",
        "hu": "Szellőzőnyílás",
        "it": "Foro di sfiato",
        "lt": "Kvėpavimo anga",
        "lv": "Elpošanas atvere",
        "mt": "Toqba tan-nifs",
        "nl": "Ademgat",
        "pl": "Otwór oddechowy",
        "pt": "Orifício de respiração",
        "ro": "Orificiu de aerisire",
        "sk": "Dýchací otvor",
        "sl": "Odprtina za dihanje",
        "sv": "Ventilationshål"
      },
      "pcb": {
        "es": "Placa controladora (PCB)",
        "va": "Placa controladora (PCB)",
        "en": "Controller board (PCB)",
        "bg": "Платка на контролера (PCB)",
        "cs": "Deska řadiče (PCB)",
        "da": "Controllerkort (PCB)",
        "de": "Controllerplatine (PCB)",
        "el": "Πλακέτα ελεγκτή (PCB)",
        "et": "Kontrolleri plaat (PCB)",
        "fi": "Ohjainkortti (PCB)",
        "fr": "Carte contrôleur (PCB)",
        "ga": "Clár rialaitheora (PCB)",
        "hr": "Kontrolerska pločica (PCB)",
        "hu": "Vezérlőpanel (NYÁK)",
        "it": "Scheda controller (PCB)",
        "lt": "Valdiklio plokštė (PCB)",
        "lv": "Kontroliera plate (PCB)",
        "mt": "Bord tal-kontrollur (PCB)",
        "nl": "Controllerkaart (PCB)",
        "pl": "Płytka kontrolera (PCB)",
        "pt": "Placa controladora (PCB)",
        "ro": "Placă controler (PCB)",
        "sk": "Doska radiča (PCB)",
        "sl": "Krmilna plošča (PCB)",
        "sv": "Styrkort (PCB)"
      },
      "tornillos": {
        "es": "Orificios de montaje",
        "va": "Orificis de muntatge",
        "en": "Mounting holes",
        "bg": "Монтажни отвори",
        "cs": "Montážní otvory",
        "da": "Monteringshuller",
        "de": "Befestigungslöcher",
        "el": "Οπές στερέωσης",
        "et": "Kinnitusavad",
        "fi": "Kiinnitysreiät",
        "fr": "Trous de fixation",
        "ga": "Poill feistithe",
        "hr": "Montažne rupe",
        "hu": "Rögzítőfuratok",
        "it": "Fori di montaggio",
        "lt": "Tvirtinimo skylės",
        "lv": "Stiprinājuma caurumi",
        "mt": "Toqob tal-immuntar",
        "nl": "Montagegaten",
        "pl": "Otwory montażowe",
        "pt": "Furos de montagem",
        "ro": "Găuri de montare",
        "sk": "Montážne otvory",
        "sl": "Montažne luknje",
        "sv": "Monteringshål"
      },
      "sata_p": {
        "es": "Conector de alimentación SATA",
        "va": "Connector d'alimentació SATA",
        "en": "SATA power connector",
        "bg": "SATA захранващ конектор",
        "cs": "Napájecí konektor SATA",
        "da": "SATA-strømstik",
        "de": "SATA-Stromanschluss",
        "el": "Υποδοχή τροφοδοσίας SATA",
        "et": "SATA toitepistik",
        "fi": "SATA-virtaliitin",
        "fr": "Connecteur d'alimentation SATA",
        "ga": "Nascóir cumhachta SATA",
        "hr": "SATA priključak napajanja",
        "hu": "SATA tápcsatlakozó",
        "it": "Connettore di alimentazione SATA",
        "lt": "SATA maitinimo jungtis",
        "lv": "SATA barošanas savienotājs",
        "mt": "Konnettur tal-enerġija SATA",
        "nl": "SATA-voedingsaansluiting",
        "pl": "Złącze zasilania SATA",
        "pt": "Conector de alimentação SATA",
        "ro": "Conector de alimentare SATA",
        "sk": "Napájací konektor SATA",
        "sl": "Napajalni priključek SATA",
        "sv": "SATA-strömkontakt"
      },
      "sata_d": {
        "es": "Conector de datos SATA",
        "va": "Connector de dades SATA",
        "en": "SATA data connector",
        "bg": "SATA конектор за данни",
        "cs": "Datový konektor SATA",
        "da": "SATA-datastik",
        "de": "SATA-Datenanschluss",
        "el": "Υποδοχή δεδομένων SATA",
        "et": "SATA andmepistik",
        "fi": "SATA-dataliitin",
        "fr": "Connecteur de données SATA",
        "ga": "Nascóir sonraí SATA",
        "hr": "SATA podatkovni priključak",
        "hu": "SATA adatcsatlakozó",
        "it": "Connettore dati SATA",
        "lt": "SATA duomenų jungtis",
        "lv": "SATA datu savienotājs",
        "mt": "Konnettur tad-data SATA",
        "nl": "SATA-data-aansluiting",
        "pl": "Złącze danych SATA",
        "pt": "Conector de dados SATA",
        "ro": "Conector de date SATA",
        "sk": "Dátový konektor SATA",
        "sl": "Podatkovni priključek SATA",
        "sv": "SATA-datakontakt"
      },
      "jumper": {
        "es": "Pines de configuración",
        "va": "Pins de configuració",
        "en": "Configuration pins",
        "bg": "Конфигурационни пинове",
        "cs": "Konfigurační piny",
        "da": "Konfigurationsben",
        "de": "Konfigurations-Pins",
        "el": "Ακίδες ρύθμισης",
        "et": "Seadistuskontaktid",
        "fi": "Asetusnastat",
        "fr": "Broches de configuration",
        "ga": "Bioráin chumraíochta",
        "hr": "Konfiguracijski pinovi",
        "hu": "Beállító tűk",
        "it": "Pin di configurazione",
        "lt": "Konfigūravimo kontaktai",
        "lv": "Konfigurācijas kontakti",
        "mt": "Pins tal-konfigurazzjoni",
        "nl": "Configuratiepinnen",
        "pl": "Piny konfiguracyjne",
        "pt": "Pinos de configuração",
        "ro": "Pini de configurare",
        "sk": "Konfiguračné piny",
        "sl": "Nastavitveni pini",
        "sv": "Konfigurationsstift"
      }
    },
    "products": [
      {
        "id": "nv3",
        "name": "Kingston NV3 1TB",
        "sub": {
          "es": "SSD NVMe PCIe 4.0 · hasta 6000 MB/s",
          "va": "SSD NVMe PCIe 4.0 · fins a 6000 MB/s",
          "en": "NVMe PCIe 4.0 SSD · up to 6000 MB/s",
          "bg": "SSD NVMe PCIe 4.0 · до 6000 MB/s",
          "cs": "SSD NVMe PCIe 4.0 · až 6000 MB/s",
          "da": "NVMe PCIe 4.0-SSD · op til 6000 MB/s",
          "de": "NVMe-PCIe-4.0-SSD · bis zu 6000 MB/s",
          "el": "SSD NVMe PCIe 4.0 · έως 6000 MB/s",
          "et": "NVMe PCIe 4.0 SSD · kuni 6000 MB/s",
          "fi": "NVMe PCIe 4.0 SSD · enintään 6000 MB/s",
          "fr": "SSD NVMe PCIe 4.0 · jusqu'à 6000 Mo/s",
          "ga": "SSD NVMe PCIe 4.0 · suas le 6000 MB/s",
          "hr": "NVMe PCIe 4.0 SSD · do 6000 MB/s",
          "hu": "NVMe PCIe 4.0 SSD · legfeljebb 6000 MB/s",
          "it": "SSD NVMe PCIe 4.0 · fino a 6000 MB/s",
          "lt": "NVMe PCIe 4.0 SSD · iki 6000 MB/s",
          "lv": "NVMe PCIe 4.0 SSD · līdz 6000 MB/s",
          "mt": "SSD NVMe PCIe 4.0 · sa 6000 MB/s",
          "nl": "NVMe PCIe 4.0-SSD · tot 6000 MB/s",
          "pl": "SSD NVMe PCIe 4.0 · do 6000 MB/s",
          "pt": "SSD NVMe PCIe 4.0 · até 6000 MB/s",
          "ro": "SSD NVMe PCIe 4.0 · până la 6000 MB/s",
          "sk": "SSD NVMe PCIe 4.0 · až 6000 MB/s",
          "sl": "SSD NVMe PCIe 4.0 · do 6000 MB/s",
          "sv": "NVMe PCIe 4.0-SSD · upp till 6000 MB/s"
        },
        "url": "https://www.pccomponentes.com/discos-duros",
        "img": "kingston-nv3-1tb.svg",
        "parts": [
          "conector",
          "muesca",
          "tornillo",
          "controlador",
          "nand",
          "etiqueta",
          "condensadores"
        ],
        "pos": {
          "conector": [
            413,
            190
          ],
          "muesca": [
            412,
            142
          ],
          "tornillo": [
            26,
            175.0
          ],
          "controlador": [
            313,
            173
          ],
          "nand": [
            95,
            173
          ],
          "etiqueta": [
            145,
            129
          ],
          "condensadores": [
            360,
            212
          ]
        }
      },
      {
        "id": "kioxia",
        "name": "Kioxia Exceria Plus G3 2TB",
        "sub": {
          "es": "SSD NVMe PCIe 4.0 · 5000 MB/s",
          "va": "SSD NVMe PCIe 4.0 · 5000 MB/s",
          "en": "NVMe PCIe 4.0 SSD · 5000 MB/s",
          "bg": "SSD NVMe PCIe 4.0 · 5000 MB/s",
          "cs": "SSD NVMe PCIe 4.0 · 5000 MB/s",
          "da": "NVMe PCIe 4.0-SSD · 5000 MB/s",
          "de": "NVMe-PCIe-4.0-SSD · 5000 MB/s",
          "el": "SSD NVMe PCIe 4.0 · 5000 MB/s",
          "et": "NVMe PCIe 4.0 SSD · 5000 MB/s",
          "fi": "NVMe PCIe 4.0 SSD · 5000 MB/s",
          "fr": "SSD NVMe PCIe 4.0 · 5000 Mo/s",
          "ga": "SSD NVMe PCIe 4.0 · 5000 MB/s",
          "hr": "NVMe PCIe 4.0 SSD · 5000 MB/s",
          "hu": "NVMe PCIe 4.0 SSD · 5000 MB/s",
          "it": "SSD NVMe PCIe 4.0 · 5000 MB/s",
          "lt": "NVMe PCIe 4.0 SSD · 5000 MB/s",
          "lv": "NVMe PCIe 4.0 SSD · 5000 MB/s",
          "mt": "SSD NVMe PCIe 4.0 · 5000 MB/s",
          "nl": "NVMe PCIe 4.0-SSD · 5000 MB/s",
          "pl": "SSD NVMe PCIe 4.0 · 5000 MB/s",
          "pt": "SSD NVMe PCIe 4.0 · 5000 MB/s",
          "ro": "SSD NVMe PCIe 4.0 · 5000 MB/s",
          "sk": "SSD NVMe PCIe 4.0 · 5000 MB/s",
          "sl": "SSD NVMe PCIe 4.0 · 5000 MB/s",
          "sv": "NVMe PCIe 4.0-SSD · 5000 MB/s"
        },
        "url": "https://www.pccomponentes.com/discos-duros",
        "img": "kioxia-exceria-plus-g3.svg",
        "parts": [
          "conector",
          "muesca",
          "tornillo",
          "controlador",
          "nand",
          "etiqueta",
          "condensadores"
        ],
        "pos": {
          "conector": [
            413,
            190
          ],
          "muesca": [
            412,
            142
          ],
          "tornillo": [
            26,
            175.0
          ],
          "controlador": [
            313,
            173
          ],
          "nand": [
            95,
            173
          ],
          "etiqueta": [
            145,
            129
          ],
          "condensadores": [
            360,
            212
          ]
        }
      },
      {
        "id": "990pro",
        "name": "Samsung 990 Pro 2TB",
        "sub": {
          "es": "SSD NVMe PCIe 4.0 · 7450 MB/s · caché DRAM",
          "va": "SSD NVMe PCIe 4.0 · 7450 MB/s · memòria cau DRAM",
          "en": "NVMe PCIe 4.0 SSD · 7450 MB/s · DRAM cache",
          "bg": "SSD NVMe PCIe 4.0 · 7450 MB/s · DRAM кеш",
          "cs": "SSD NVMe PCIe 4.0 · 7450 MB/s · cache DRAM",
          "da": "NVMe PCIe 4.0-SSD · 7450 MB/s · DRAM-cache",
          "de": "NVMe-PCIe-4.0-SSD · 7450 MB/s · DRAM-Cache",
          "el": "SSD NVMe PCIe 4.0 · 7450 MB/s · cache DRAM",
          "et": "NVMe PCIe 4.0 SSD · 7450 MB/s · DRAM-vahemälu",
          "fi": "NVMe PCIe 4.0 SSD · 7450 MB/s · DRAM-välimuisti",
          "fr": "SSD NVMe PCIe 4.0 · 7450 Mo/s · cache DRAM",
          "ga": "SSD NVMe PCIe 4.0 · 7450 MB/s · taisce DRAM",
          "hr": "NVMe PCIe 4.0 SSD · 7450 MB/s · DRAM predmemorija",
          "hu": "NVMe PCIe 4.0 SSD · 7450 MB/s · DRAM gyorsítótár",
          "it": "SSD NVMe PCIe 4.0 · 7450 MB/s · cache DRAM",
          "lt": "NVMe PCIe 4.0 SSD · 7450 MB/s · DRAM podėlis",
          "lv": "NVMe PCIe 4.0 SSD · 7450 MB/s · DRAM kešatmiņa",
          "mt": "SSD NVMe PCIe 4.0 · 7450 MB/s · cache DRAM",
          "nl": "NVMe PCIe 4.0-SSD · 7450 MB/s · DRAM-cache",
          "pl": "SSD NVMe PCIe 4.0 · 7450 MB/s · cache DRAM",
          "pt": "SSD NVMe PCIe 4.0 · 7450 MB/s · cache DRAM",
          "ro": "SSD NVMe PCIe 4.0 · 7450 MB/s · cache DRAM",
          "sk": "SSD NVMe PCIe 4.0 · 7450 MB/s · cache DRAM",
          "sl": "SSD NVMe PCIe 4.0 · 7450 MB/s · predpomnilnik DRAM",
          "sv": "NVMe PCIe 4.0-SSD · 7450 MB/s · DRAM-cache"
        },
        "url": "https://www.pccomponentes.com/discos-duros",
        "img": "samsung-990-pro-2tb.svg",
        "parts": [
          "conector",
          "muesca",
          "tornillo",
          "controlador",
          "dram",
          "nand",
          "etiqueta"
        ],
        "pos": {
          "conector": [
            413,
            190
          ],
          "muesca": [
            412,
            142
          ],
          "tornillo": [
            26,
            175.0
          ],
          "controlador": [
            313,
            173
          ],
          "dram": [
            261,
            173
          ],
          "nand": [
            95,
            173
          ],
          "etiqueta": [
            145,
            129
          ]
        }
      },
      {
        "id": "ironwolf",
        "name": "Seagate IronWolf NAS 4TB",
        "sub": {
          "es": "HDD 3,5\" · SATA III · para NAS",
          "va": "HDD 3,5\" · SATA III · per a NAS",
          "en": "3.5\" HDD · SATA III · for NAS",
          "bg": "HDD 3,5\" · SATA III · за NAS",
          "cs": "HDD 3,5\" · SATA III · pro NAS",
          "da": "3,5\"-HDD · SATA III · til NAS",
          "de": "3,5\"-HDD · SATA III · für NAS",
          "el": "HDD 3,5\" · SATA III · για NAS",
          "et": "3,5\" HDD · SATA III · NAS-ile",
          "fi": "3,5\" HDD · SATA III · NAS-käyttöön",
          "fr": "HDD 3,5\" · SATA III · pour NAS",
          "ga": "HDD 3.5\" · SATA III · do NAS",
          "hr": "HDD 3,5\" · SATA III · za NAS",
          "hu": "3,5\"-es HDD · SATA III · NAS-hoz",
          "it": "HDD 3,5\" · SATA III · per NAS",
          "lt": "3,5\" HDD · SATA III · NAS",
          "lv": "3,5\" HDD · SATA III · NAS",
          "mt": "HDD 3.5\" · SATA III · għal NAS",
          "nl": "3,5\"-HDD · SATA III · voor NAS",
          "pl": "HDD 3,5\" · SATA III · do NAS",
          "pt": "HDD 3,5\" · SATA III · para NAS",
          "ro": "HDD 3,5\" · SATA III · pentru NAS",
          "sk": "HDD 3,5\" · SATA III · pre NAS",
          "sl": "HDD 3,5\" · SATA III · za NAS",
          "sv": "3,5\"-HDD · SATA III · för NAS"
        },
        "url": "https://www.pccomponentes.com/discos-duros",
        "img": "seagate-ironwolf-4tb.svg",
        "parts": [
          "etiqueta",
          "tapa",
          "respiradero",
          "pcb",
          "tornillos",
          "sata_p",
          "sata_d",
          "jumper"
        ],
        "pos": {
          "etiqueta": [
            130,
            120
          ],
          "tapa": [
            130,
            220
          ],
          "respiradero": [
            200,
            290
          ],
          "pcb": [
            335,
            160
          ],
          "tornillos": [
            258,
            250
          ],
          "sata_p": [
            306,
            308
          ],
          "sata_d": [
            360,
            308
          ],
          "jumper": [
            394,
            308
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
