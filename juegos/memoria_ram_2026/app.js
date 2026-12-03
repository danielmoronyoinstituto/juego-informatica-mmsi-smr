/* ==========================================================================
   Memoria RAM 2026 — Test de componentes (motor común «Juegos de componentes 2026»)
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
      "es": "Memoria RAM 2026",
      "va": "Memòria RAM 2026",
      "en": "RAM memory 2026",
      "bg": "RAM памет 2026",
      "cs": "Paměť RAM 2026",
      "da": "RAM-hukommelse 2026",
      "de": "Arbeitsspeicher (RAM) 2026",
      "el": "Μνήμη RAM 2026",
      "et": "RAM-mälu 2026",
      "fi": "RAM-muisti 2026",
      "fr": "Mémoire RAM 2026",
      "ga": "Cuimhne RAM 2026",
      "hr": "RAM memorija 2026",
      "hu": "RAM-memória 2026",
      "it": "Memoria RAM 2026",
      "lt": "RAM atmintis 2026",
      "lv": "RAM atmiņa 2026",
      "mt": "Memorja RAM 2026",
      "nl": "RAM-geheugen 2026",
      "pl": "Pamięć RAM 2026",
      "pt": "Memória RAM 2026",
      "ro": "Memorie RAM 2026",
      "sk": "Pamäť RAM 2026",
      "sl": "Pomnilnik RAM 2026",
      "sv": "RAM-minne 2026"
    },
    "h2": {
      "es": "Identifica las partes de un módulo de memoria",
      "va": "Identifica les parts d'un mòdul de memòria",
      "en": "Identify the parts of a memory module",
      "bg": "Разпознай частите на модул памет",
      "cs": "Rozpoznej části paměťového modulu",
      "da": "Identificér delene på et hukommelsesmodul",
      "de": "Bestimme die Teile eines Speichermoduls",
      "el": "Αναγνώρισε τα μέρη μιας μονάδας μνήμης",
      "et": "Tuvasta mälumooduli osad",
      "fi": "Tunnista muistimoduulin osat",
      "fr": "Identifie les parties d'un module de mémoire",
      "ga": "Aithin codanna modúil chuimhne",
      "hr": "Prepoznaj dijelove memorijskog modula",
      "hu": "Ismerd fel egy memóriamodul részeit",
      "it": "Identifica le parti di un modulo di memoria",
      "lt": "Atpažink atminties modulio dalis",
      "lv": "Atpazīsti atmiņas moduļa daļas",
      "mt": "Identifika l-partijiet ta' modulu tal-memorja",
      "nl": "Herken de onderdelen van een geheugenmodule",
      "pl": "Rozpoznaj części modułu pamięci",
      "pt": "Identifica as partes de um módulo de memória",
      "ro": "Identifică părțile unui modul de memorie",
      "sk": "Rozpoznaj časti pamäťového modulu",
      "sl": "Prepoznaj dele pomnilniškega modula",
      "sv": "Identifiera delarna på en minnesmodul"
    },
    "desc": {
      "es": "Los 3 kits de memoria más vendidos en PcComponentes. A la izquierda el disipador; a la derecha, el PCB al descubierto con sus chips.",
      "va": "Els 3 kits de memòria més venuts a PcComponentes. A l'esquerra el dissipador; a la dreta, el PCB al descobert amb els seus xips.",
      "en": "The 3 best-selling memory kits at PcComponentes. On the left, the heat spreader; on the right, the bare PCB with its chips.",
      "bg": "3-те най-продавани комплекта памет в PcComponentes. Вляво радиаторът; вдясно голата платка с чиповете.",
      "cs": "3 nejprodávanější paměťové sady v PcComponentes. Vlevo chladič; vpravo holá deska s čipy.",
      "da": "De 3 mest solgte hukommelsessæt hos PcComponentes. Til venstre kølepladen; til højre det nøgne printkort med chips.",
      "de": "Die 3 meistverkauften Speicherkits bei PcComponentes. Links der Kühlkörper, rechts die offene Platine mit ihren Chips.",
      "el": "Τα 3 πιο πολυπώλητα κιτ μνήμης στο PcComponentes. Αριστερά η ψύκτρα· δεξιά η γυμνή πλακέτα με τα τσιπ.",
      "et": "PcComponentesi 3 enimmüüdud mälukomplekti. Vasakul radiaator; paremal paljas trükkplaat kiipidega.",
      "fi": "PcComponentesin 3 myydyintä muistipakettia. Vasemmalla jäähdytyslevy; oikealla paljas piirilevy piireineen.",
      "fr": "Les 3 kits mémoire les plus vendus chez PcComponentes. À gauche le dissipateur ; à droite le PCB nu avec ses puces.",
      "ga": "Na 3 thacar cuimhne is mó díol ag PcComponentes. Ar chlé, an doirteal teasa; ar dheis, an PCB lom lena sliseanna.",
      "hr": "3 najprodavanija memorijska kompleta u PcComponentesu. Lijevo hladnjak; desno gola tiskana pločica s čipovima.",
      "hu": "A PcComponentes 3 legkelendőbb memóriakészlete. Balra a hűtőborda; jobbra a csupasz NYÁK a chipekkel.",
      "it": "I 3 kit di memoria più venduti su PcComponentes. A sinistra il dissipatore; a destra il PCB scoperto con i suoi chip.",
      "lt": "3 perkamiausi PcComponentes atminties rinkiniai. Kairėje radiatorius; dešinėje atvira plokštė su lustais.",
      "lv": "3 PcComponentes vispārdotākie atmiņas komplekti. Pa kreisi radiators; pa labi kaila plate ar mikroshēmām.",
      "mt": "It-3 kits tal-memorja l-aktar mibjugħa f'PcComponentes. Fuq ix-xellug il-heatsink; fuq il-lemin il-PCB mikxuf biċ-ċipep tiegħu.",
      "nl": "De 3 best verkochte geheugenkits bij PcComponentes. Links de koelplaat; rechts de kale PCB met zijn chips.",
      "pl": "3 najlepiej sprzedające się zestawy pamięci w PcComponentes. Po lewej radiator; po prawej odkryty laminat z kośćmi.",
      "pt": "Os 3 kits de memória mais vendidos na PcComponentes. À esquerda o dissipador; à direita o PCB descoberto com os seus chips.",
      "ro": "Cele 3 kituri de memorie cele mai vândute la PcComponentes. În stânga radiatorul; în dreapta PCB-ul descoperit cu cipurile sale.",
      "sk": "3 najpredávanejšie pamäťové súpravy v PcComponentes. Vľavo chladič; vpravo holá doska s čipmi.",
      "sl": "3 najbolj prodajani pomnilniški kompleti pri PcComponentes. Levo hladilnik; desno gola tiskanina s čipi.",
      "sv": "De 3 mest sålda minnessatserna hos PcComponentes. Till vänster kylflänsen; till höger det nakna kretskortet med sina chip."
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
      "disipador": {
        "es": "Disipador (heatspreader)",
        "va": "Dissipador (heatspreader)",
        "en": "Heat spreader",
        "bg": "Радиатор (heatspreader)",
        "cs": "Chladič (heatspreader)",
        "da": "Køleplade (heatspreader)",
        "de": "Kühlkörper (Heatspreader)",
        "el": "Ψύκτρα (heatspreader)",
        "et": "Radiaator (heatspreader)",
        "fi": "Jäähdytyslevy (heatspreader)",
        "fr": "Dissipateur (heatspreader)",
        "ga": "Doirteal teasa (heatspreader)",
        "hr": "Hladnjak (heatspreader)",
        "hu": "Hűtőborda (heatspreader)",
        "it": "Dissipatore (heatspreader)",
        "lt": "Radiatorius (heatspreader)",
        "lv": "Radiators (heatspreader)",
        "mt": "Heatsink (heatspreader)",
        "nl": "Koelplaat (heatspreader)",
        "pl": "Radiator (heatspreader)",
        "pt": "Dissipador (heatspreader)",
        "ro": "Radiator (heatspreader)",
        "sk": "Chladič (heatspreader)",
        "sl": "Hladilnik (heatspreader)",
        "sv": "Kylfläns (heatspreader)"
      },
      "etiqueta": {
        "es": "Etiqueta de capacidad y velocidad",
        "va": "Etiqueta de capacitat i velocitat",
        "en": "Capacity and speed label",
        "bg": "Етикет за капацитет и скорост",
        "cs": "Štítek s kapacitou a rychlostí",
        "da": "Etiket med kapacitet og hastighed",
        "de": "Etikett mit Kapazität und Takt",
        "el": "Ετικέτα χωρητικότητας και ταχύτητας",
        "et": "Mahutavuse ja kiiruse silt",
        "fi": "Kapasiteetti- ja nopeustarra",
        "fr": "Étiquette de capacité et vitesse",
        "ga": "Lipéad toillte agus luais",
        "hr": "Naljepnica kapaciteta i brzine",
        "hu": "Kapacitás- és sebességcímke",
        "it": "Etichetta di capacità e velocità",
        "lt": "Talpos ir spartos lipdukas",
        "lv": "Ietilpības un ātruma uzlīme",
        "mt": "Tikketta tal-kapaċità u l-veloċità",
        "nl": "Label met capaciteit en snelheid",
        "pl": "Etykieta pojemności i szybkości",
        "pt": "Etiqueta de capacidade e velocidade",
        "ro": "Etichetă de capacitate și viteză",
        "sk": "Štítok s kapacitou a rýchlosťou",
        "sl": "Nalepka z zmogljivostjo in hitrostjo",
        "sv": "Etikett med kapacitet och hastighet"
      },
      "rgb": {
        "es": "Barra de iluminación RGB",
        "va": "Barra d'il·luminació RGB",
        "en": "RGB light bar",
        "bg": "RGB светлинна лента",
        "cs": "Světelná lišta RGB",
        "da": "RGB-lysbjælke",
        "de": "RGB-Lichtleiste",
        "el": "Μπάρα φωτισμού RGB",
        "et": "RGB valgusriba",
        "fi": "RGB-valopalkki",
        "fr": "Barre lumineuse RGB",
        "ga": "Barra solais RGB",
        "hr": "RGB svjetlosna traka",
        "hu": "RGB fénysáv",
        "it": "Barra luminosa RGB",
        "lt": "RGB šviesos juosta",
        "lv": "RGB gaismas josla",
        "mt": "Strixxa tad-dawl RGB",
        "nl": "RGB-lichtbalk",
        "pl": "Listwa świetlna RGB",
        "pt": "Barra de iluminação RGB",
        "ro": "Bară luminoasă RGB",
        "sk": "Svetelná lišta RGB",
        "sl": "Svetlobna letev RGB",
        "sv": "RGB-ljuslist"
      },
      "chips": {
        "es": "Chips de memoria DRAM",
        "va": "Xips de memòria DRAM",
        "en": "DRAM memory chips",
        "bg": "Чипове памет DRAM",
        "cs": "Paměťové čipy DRAM",
        "da": "DRAM-hukommelseschips",
        "de": "DRAM-Speicherchips",
        "el": "Τσιπ μνήμης DRAM",
        "et": "DRAM-mälukiibid",
        "fi": "DRAM-muistipiirit",
        "fr": "Puces mémoire DRAM",
        "ga": "Sliseanna cuimhne DRAM",
        "hr": "DRAM memorijski čipovi",
        "hu": "DRAM memóriachipek",
        "it": "Chip di memoria DRAM",
        "lt": "DRAM atminties lustai",
        "lv": "DRAM atmiņas mikroshēmas",
        "mt": "Ċipep tal-memorja DRAM",
        "nl": "DRAM-geheugenchips",
        "pl": "Kości pamięci DRAM",
        "pt": "Chips de memória DRAM",
        "ro": "Cipuri de memorie DRAM",
        "sk": "Pamäťové čipy DRAM",
        "sl": "Pomnilniški čipi DRAM",
        "sv": "DRAM-minneschip"
      },
      "spd": {
        "es": "Chip SPD",
        "va": "Xip SPD",
        "en": "SPD chip",
        "bg": "SPD чип",
        "cs": "Čip SPD",
        "da": "SPD-chip",
        "de": "SPD-Chip",
        "el": "Τσιπ SPD",
        "et": "SPD-kiip",
        "fi": "SPD-piiri",
        "fr": "Puce SPD",
        "ga": "Slis SPD",
        "hr": "SPD čip",
        "hu": "SPD-chip",
        "it": "Chip SPD",
        "lt": "SPD lustas",
        "lv": "SPD mikroshēma",
        "mt": "Ċippa SPD",
        "nl": "SPD-chip",
        "pl": "Układ SPD",
        "pt": "Chip SPD",
        "ro": "Cip SPD",
        "sk": "Čip SPD",
        "sl": "Čip SPD",
        "sv": "SPD-chip"
      },
      "pmic": {
        "es": "PMIC (gestión de energía)",
        "va": "PMIC (gestió d'energia)",
        "en": "PMIC (power management)",
        "bg": "PMIC (управление на захранването)",
        "cs": "PMIC (správa napájení)",
        "da": "PMIC (strømstyring)",
        "de": "PMIC (Energieverwaltung)",
        "el": "PMIC (διαχείριση ενέργειας)",
        "et": "PMIC (toitehaldus)",
        "fi": "PMIC (virranhallinta)",
        "fr": "PMIC (gestion de l'énergie)",
        "ga": "PMIC (bainistíocht cumhachta)",
        "hr": "PMIC (upravljanje napajanjem)",
        "hu": "PMIC (energiakezelés)",
        "it": "PMIC (gestione energia)",
        "lt": "PMIC (maitinimo valdymas)",
        "lv": "PMIC (barošanas pārvaldība)",
        "mt": "PMIC (ġestjoni tal-enerġija)",
        "nl": "PMIC (energiebeheer)",
        "pl": "PMIC (zarządzanie zasilaniem)",
        "pt": "PMIC (gestão de energia)",
        "ro": "PMIC (gestionarea energiei)",
        "sk": "PMIC (správa napájania)",
        "sl": "PMIC (upravljanje napajanja)",
        "sv": "PMIC (strömhantering)"
      },
      "contactos": {
        "es": "Contactos dorados",
        "va": "Contactes daurats",
        "en": "Gold contacts",
        "bg": "Позлатени контакти",
        "cs": "Zlaté kontakty",
        "da": "Guldkontakter",
        "de": "Goldkontakte",
        "el": "Επίχρυσες επαφές",
        "et": "Kuldkontaktid",
        "fi": "Kultakontaktit",
        "fr": "Contacts dorés",
        "ga": "Teagmhálacha óir",
        "hr": "Pozlaćeni kontakti",
        "hu": "Arany érintkezők",
        "it": "Contatti dorati",
        "lt": "Paauksuoti kontaktai",
        "lv": "Zeltīti kontakti",
        "mt": "Kuntatti tad-deheb",
        "nl": "Gouden contacten",
        "pl": "Złote styki",
        "pt": "Contactos dourados",
        "ro": "Contacte aurite",
        "sk": "Zlaté kontakty",
        "sl": "Pozlačeni kontakti",
        "sv": "Guldkontakter"
      },
      "muesca": {
        "es": "Muesca de posición",
        "va": "Osca de posició",
        "en": "Key notch",
        "bg": "Позиционен прорез",
        "cs": "Polohovací zářez",
        "da": "Placeringshak",
        "de": "Kodierkerbe",
        "el": "Εγκοπή θέσης",
        "et": "Asendisälk",
        "fi": "Kohdistuslovi",
        "fr": "Encoche de détrompage",
        "ga": "Eang suite",
        "hr": "Usjek za položaj",
        "hu": "Pozicionáló bevágás",
        "it": "Tacca di posizionamento",
        "lt": "Padėties įpjova",
        "lv": "Pozicionēšanas iegriezums",
        "mt": "Notch tal-pożizzjoni",
        "nl": "Positienok",
        "pl": "Wycięcie pozycjonujące",
        "pt": "Entalhe de posição",
        "ro": "Crestătură de poziționare",
        "sk": "Polohovací zárez",
        "sl": "Zareza za položaj",
        "sv": "Positioneringsskåra"
      },
      "clip": {
        "es": "Muesca de retención lateral",
        "va": "Osca de retenció lateral",
        "en": "Side retention notch",
        "bg": "Страничен прорез за фиксиране",
        "cs": "Boční přídržný zářez",
        "da": "Låsehak i siden",
        "de": "Seitliche Haltekerbe",
        "el": "Πλαϊνή εγκοπή συγκράτησης",
        "et": "Külgmine kinnitussälk",
        "fi": "Sivun lukituslovi",
        "fr": "Encoche de retenue latérale",
        "ga": "Eang coinneála taoibh",
        "hr": "Bočni usjek za pričvršćivanje",
        "hu": "Oldalsó rögzítőbevágás",
        "it": "Tacca di ritenzione laterale",
        "lt": "Šoninė fiksavimo įpjova",
        "lv": "Sānu fiksācijas iegriezums",
        "mt": "Notch taż-żamma tal-ġenb",
        "nl": "Zijdelingse borgnok",
        "pl": "Boczne wycięcie zatrzasku",
        "pt": "Entalhe de retenção lateral",
        "ro": "Crestătură laterală de fixare",
        "sk": "Bočný prídržný zárez",
        "sl": "Stranska pritrdilna zareza",
        "sv": "Låsskåra på sidan"
      }
    },
    "products": [
      {
        "id": "corsairddr5",
        "name": "Corsair Vengeance DDR5 32GB (2x16GB)",
        "sub": {
          "es": "DDR5 6000 MHz · CL38 · XMP / EXPO",
          "va": "DDR5 6000 MHz · CL38 · XMP / EXPO",
          "en": "DDR5 6000 MHz · CL38 · XMP / EXPO",
          "bg": "DDR5 6000 MHz · CL38 · XMP / EXPO",
          "cs": "DDR5 6000 MHz · CL38 · XMP / EXPO",
          "da": "DDR5 6000 MHz · CL38 · XMP / EXPO",
          "de": "DDR5 6000 MHz · CL38 · XMP / EXPO",
          "el": "DDR5 6000 MHz · CL38 · XMP / EXPO",
          "et": "DDR5 6000 MHz · CL38 · XMP / EXPO",
          "fi": "DDR5 6000 MHz · CL38 · XMP / EXPO",
          "fr": "DDR5 6000 MHz · CL38 · XMP / EXPO",
          "ga": "DDR5 6000 MHz · CL38 · XMP / EXPO",
          "hr": "DDR5 6000 MHz · CL38 · XMP / EXPO",
          "hu": "DDR5 6000 MHz · CL38 · XMP / EXPO",
          "it": "DDR5 6000 MHz · CL38 · XMP / EXPO",
          "lt": "DDR5 6000 MHz · CL38 · XMP / EXPO",
          "lv": "DDR5 6000 MHz · CL38 · XMP / EXPO",
          "mt": "DDR5 6000 MHz · CL38 · XMP / EXPO",
          "nl": "DDR5 6000 MHz · CL38 · XMP / EXPO",
          "pl": "DDR5 6000 MHz · CL38 · XMP / EXPO",
          "pt": "DDR5 6000 MHz · CL38 · XMP / EXPO",
          "ro": "DDR5 6000 MHz · CL38 · XMP / EXPO",
          "sk": "DDR5 6000 MHz · CL38 · XMP / EXPO",
          "sl": "DDR5 6000 MHz · CL38 · XMP / EXPO",
          "sv": "DDR5 6000 MHz · CL38 · XMP / EXPO"
        },
        "url": "https://www.pccomponentes.com/memorias-ram",
        "img": "corsair-vengeance-ddr5.svg",
        "parts": [
          "disipador",
          "etiqueta",
          "chips",
          "spd",
          "pmic",
          "contactos",
          "muesca",
          "clip"
        ],
        "pos": {
          "disipador": [
            50,
            90
          ],
          "etiqueta": [
            125,
            151
          ],
          "chips": [
            259,
            115
          ],
          "spd": [
            327,
            159
          ],
          "pmic": [
            371,
            159
          ],
          "contactos": [
            110,
            210
          ],
          "muesca": [
            220.0,
            214
          ],
          "clip": [
            24,
            157
          ]
        }
      },
      {
        "id": "forgeonddr4",
        "name": "Forgeon Cyclone PLUS V2 DDR4 32GB (2x16GB)",
        "sub": {
          "es": "DDR4 3200 MHz · CL16",
          "va": "DDR4 3200 MHz · CL16",
          "en": "DDR4 3200 MHz · CL16",
          "bg": "DDR4 3200 MHz · CL16",
          "cs": "DDR4 3200 MHz · CL16",
          "da": "DDR4 3200 MHz · CL16",
          "de": "DDR4 3200 MHz · CL16",
          "el": "DDR4 3200 MHz · CL16",
          "et": "DDR4 3200 MHz · CL16",
          "fi": "DDR4 3200 MHz · CL16",
          "fr": "DDR4 3200 MHz · CL16",
          "ga": "DDR4 3200 MHz · CL16",
          "hr": "DDR4 3200 MHz · CL16",
          "hu": "DDR4 3200 MHz · CL16",
          "it": "DDR4 3200 MHz · CL16",
          "lt": "DDR4 3200 MHz · CL16",
          "lv": "DDR4 3200 MHz · CL16",
          "mt": "DDR4 3200 MHz · CL16",
          "nl": "DDR4 3200 MHz · CL16",
          "pl": "DDR4 3200 MHz · CL16",
          "pt": "DDR4 3200 MHz · CL16",
          "ro": "DDR4 3200 MHz · CL16",
          "sk": "DDR4 3200 MHz · CL16",
          "sl": "DDR4 3200 MHz · CL16",
          "sv": "DDR4 3200 MHz · CL16"
        },
        "url": "https://www.pccomponentes.com/memorias-ram",
        "img": "forgeon-cyclone-plus-ddr4.svg",
        "parts": [
          "disipador",
          "etiqueta",
          "chips",
          "spd",
          "contactos",
          "muesca",
          "clip"
        ],
        "pos": {
          "disipador": [
            50,
            90
          ],
          "etiqueta": [
            125,
            151
          ],
          "chips": [
            259,
            115
          ],
          "spd": [
            327,
            159
          ],
          "contactos": [
            110,
            210
          ],
          "muesca": [
            208.0,
            214
          ],
          "clip": [
            24,
            157
          ]
        }
      },
      {
        "id": "forgeonrgb",
        "name": "Forgeon Cyclone PRO RGB DDR5 32GB (2x16GB)",
        "sub": {
          "es": "DDR5 6000 MHz · CL36 · RGB",
          "va": "DDR5 6000 MHz · CL36 · RGB",
          "en": "DDR5 6000 MHz · CL36 · RGB",
          "bg": "DDR5 6000 MHz · CL36 · RGB",
          "cs": "DDR5 6000 MHz · CL36 · RGB",
          "da": "DDR5 6000 MHz · CL36 · RGB",
          "de": "DDR5 6000 MHz · CL36 · RGB",
          "el": "DDR5 6000 MHz · CL36 · RGB",
          "et": "DDR5 6000 MHz · CL36 · RGB",
          "fi": "DDR5 6000 MHz · CL36 · RGB",
          "fr": "DDR5 6000 MHz · CL36 · RGB",
          "ga": "DDR5 6000 MHz · CL36 · RGB",
          "hr": "DDR5 6000 MHz · CL36 · RGB",
          "hu": "DDR5 6000 MHz · CL36 · RGB",
          "it": "DDR5 6000 MHz · CL36 · RGB",
          "lt": "DDR5 6000 MHz · CL36 · RGB",
          "lv": "DDR5 6000 MHz · CL36 · RGB",
          "mt": "DDR5 6000 MHz · CL36 · RGB",
          "nl": "DDR5 6000 MHz · CL36 · RGB",
          "pl": "DDR5 6000 MHz · CL36 · RGB",
          "pt": "DDR5 6000 MHz · CL36 · RGB",
          "ro": "DDR5 6000 MHz · CL36 · RGB",
          "sk": "DDR5 6000 MHz · CL36 · RGB",
          "sl": "DDR5 6000 MHz · CL36 · RGB",
          "sv": "DDR5 6000 MHz · CL36 · RGB"
        },
        "url": "https://www.pccomponentes.com/memorias-ram",
        "img": "forgeon-cyclone-pro-rgb.svg",
        "parts": [
          "rgb",
          "disipador",
          "etiqueta",
          "chips",
          "spd",
          "pmic",
          "contactos",
          "muesca"
        ],
        "pos": {
          "rgb": [
            124,
            50
          ],
          "disipador": [
            50,
            90
          ],
          "etiqueta": [
            125,
            151
          ],
          "chips": [
            259,
            115
          ],
          "spd": [
            327,
            159
          ],
          "pmic": [
            371,
            159
          ],
          "contactos": [
            110,
            210
          ],
          "muesca": [
            220.0,
            214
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
