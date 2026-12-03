/* ==========================================================================
   Portal de juegos — Montaje y mantenimiento de sistemas y componentes informáticos
   Lee el catálogo (catalogo.js), lo organiza por las unidades del libro y permite
   añadir juegos nuevos (se guardan en este navegador y se pueden exportar).
   Tecnología web básica: index.html + style.css + app.js + catalogo.js.
   ========================================================================== */
(() => {
  'use strict';

  const CAT = window.CATALOGO;
  const KEY_LANG = 'idioma-juegos';          // compartido con todos los juegos
  const KEY_EXTRA = 'portal-juegos-extra';   // juegos añadidos desde el portal

  /* ------------------------------------------------------------------ textos */
  const UI = {
    es: {
      sub: 'Juegos interactivos organizados por las unidades del libro',
      buscar: 'Buscar juego o componente…', todas: 'Todas las unidades', conJuegos: 'Solo unidades con juegos',
      unidad: 'Unidad', juegos: n => n === 1 ? '1 juego' : n + ' juegos', vacia: 'Todavía no hay juegos en esta unidad.',
      jugar: 'Jugar', nuevo: 'Nuevo', tuyo: 'Añadido por ti', borrar: 'Quitar', confirmarBorrar: '¿Quitar este juego del portal? (no se borra ninguna carpeta)',
      anadir: '＋ Añadir juego', exportar: '⤓ Exportar catálogo', anadirAqui: '＋ Añadir un juego a esta unidad',
      fTitulo: 'Añadir un juego', fNombre: 'Nombre del juego', fUnidad: 'Unidad del libro', fCarpeta: 'Carpeta dentro de «juegos/» o dirección web',
      fCarpetaAyuda: 'Ejemplo: impresoras_2026 (copia antes la carpeta del juego dentro de «juegos/») o https://…',
      fDesc: 'Descripción breve (opcional)', fIcono: 'Icono (emoji, opcional)', fGuardar: 'Guardar', fCancelar: 'Cancelar',
      fError: 'Escribe el nombre y la carpeta o dirección del juego.',
      guardado: 'Juego añadido. Para que quede fijo para todo el alumnado, pulsa «Exportar catálogo» y sustituye catalogo.js.',
      exportado: 'Se ha descargado catalogo.js con todos los juegos. Sustituye el archivo del portal por este.',
      total: (j, u) => `${j === 1 ? '1 juego' : j + ' juegos'} en ${u === 1 ? '1 unidad' : u + ' unidades'}`, ninguno: 'No hay juegos que coincidan con la búsqueda.',
      pie: 'Índice según el libro', ayuda: 'Cómo añadir juegos', ayudaTxt: 'Copia la carpeta del juego dentro de «juegos/», pulsa «＋ Añadir juego», elige la unidad y escribe el nombre de la carpeta. Después usa «Exportar catálogo» para guardar el cambio en catalogo.js.'
    },
    va: {
      sub: 'Jocs interactius organitzats per les unitats del llibre',
      buscar: 'Busca un joc o un component…', todas: 'Totes les unitats', conJuegos: 'Només unitats amb jocs',
      unidad: 'Unitat', juegos: n => n === 1 ? '1 joc' : n + ' jocs', vacia: 'Encara no hi ha jocs en esta unitat.',
      jugar: 'Juga', nuevo: 'Nou', tuyo: 'Afegit per tu', borrar: 'Lleva', confirmarBorrar: 'Vols llevar este joc del portal? (no s\'esborra cap carpeta)',
      anadir: '＋ Afig un joc', exportar: '⤓ Exporta el catàleg', anadirAqui: '＋ Afig un joc a esta unitat',
      fTitulo: 'Afig un joc', fNombre: 'Nom del joc', fUnidad: 'Unitat del llibre', fCarpeta: 'Carpeta dins de «juegos/» o adreça web',
      fCarpetaAyuda: 'Exemple: impresoras_2026 (copia abans la carpeta del joc dins de «juegos/») o https://…',
      fDesc: 'Descripció breu (opcional)', fIcono: 'Icona (emoji, opcional)', fGuardar: 'Guarda', fCancelar: 'Cancel·la',
      fError: 'Escriu el nom i la carpeta o adreça del joc.',
      guardado: 'Joc afegit. Perquè quede fix per a tot l\'alumnat, polsa «Exporta el catàleg» i substitueix catalogo.js.',
      exportado: 'S\'ha descarregat catalogo.js amb tots els jocs. Substitueix el fitxer del portal per este.',
      total: (j, u) => `${j === 1 ? '1 joc' : j + ' jocs'} en ${u === 1 ? '1 unitat' : u + ' unitats'}`, ninguno: 'No hi ha jocs que coincidisquen amb la cerca.',
      pie: 'Índex segons el llibre', ayuda: 'Com afegir jocs', ayudaTxt: 'Copia la carpeta del joc dins de «juegos/», polsa «＋ Afig un joc», tria la unitat i escriu el nom de la carpeta. Després usa «Exporta el catàleg» per a guardar el canvi en catalogo.js.'
    },
    en: {
      sub: 'Interactive games organised by the units of the textbook',
      buscar: 'Search for a game or component…', todas: 'All units', conJuegos: 'Only units with games',
      unidad: 'Unit', juegos: n => n === 1 ? '1 game' : n + ' games', vacia: 'There are no games in this unit yet.',
      jugar: 'Play', nuevo: 'New', tuyo: 'Added by you', borrar: 'Remove', confirmarBorrar: 'Remove this game from the portal? (no folder is deleted)',
      anadir: '＋ Add game', exportar: '⤓ Export catalogue', anadirAqui: '＋ Add a game to this unit',
      fTitulo: 'Add a game', fNombre: 'Game name', fUnidad: 'Textbook unit', fCarpeta: 'Folder inside «juegos/» or web address',
      fCarpetaAyuda: 'Example: printers_2026 (first copy the game folder into «juegos/») or https://…',
      fDesc: 'Short description (optional)', fIcono: 'Icon (emoji, optional)', fGuardar: 'Save', fCancelar: 'Cancel',
      fError: 'Type the name and the folder or address of the game.',
      guardado: 'Game added. To make it permanent for all students, press «Export catalogue» and replace catalogo.js.',
      exportado: 'catalogo.js has been downloaded with every game. Replace the portal\'s file with it.',
      total: (j, u) => `${j === 1 ? '1 game' : j + ' games'} in ${u === 1 ? '1 unit' : u + ' units'}`, ninguno: 'No games match your search.',
      pie: 'Index based on the textbook', ayuda: 'How to add games', ayudaTxt: 'Copy the game folder into «juegos/», press «＋ Add game», choose the unit and type the folder name. Then use «Export catalogue» to save the change in catalogo.js.'
    }
  };
  // resto de lenguas oficiales de la UE (sin funciones: el recuento usa «Juegos: N»)
  const UI_X = {
    bg: {"sub":"Интерактивни игри, подредени по темите на учебника","buscar":"Търси игра или компонент…","conJuegos":"Само теми с игри","unidad":"Тема","vacia":"В тази тема все още няма игри.","jugar":"Играй","nuevo":"Нова","tuyo":"Добавена от теб","borrar":"Премахни","confirmarBorrar":"Да премахна ли тази игра от портала? (няма да се изтрие никоя папка)","anadir":"＋ Добави игра","exportar":"⤓ Експортирай каталога","anadirAqui":"＋ Добави игра към тази тема","fTitulo":"Добави игра","fNombre":"Име на играта","fUnidad":"Тема от книгата","fCarpeta":"Папка в «juegos/» или уеб адрес","fCarpetaAyuda":"Пример: printeri_2026 (първо копирай папката на играта в «juegos/») или https://…","fDesc":"Кратко описание (по избор)","fIcono":"Икона (емоджи, по избор)","fGuardar":"Запази","fCancelar":"Отказ","fError":"Напиши името и папката или адреса на играта.","guardado":"Играта е добавена. За да остане за всички ученици, натисни «Експортирай каталога» и замени catalogo.js.","exportado":"catalogo.js е изтеглен с всички игри. Замени с него файла на портала.","totalJ":"Игри","totalU":"Теми","ninguno":"Няма игра, която да отговаря на търсенето.","pie":"Съдържание според учебника","ayuda":"Как да добавяш игри","ayudaTxt":"Копирай папката на играта в «juegos/», натисни «＋ Добави игра», избери темата и напиши името на папката. След това използвай «Експортирай каталога», за да запазиш промяната в catalogo.js.","juegos":"Игри","idioma":"Език"},
    cs: {"sub":"Interaktivní hry uspořádané podle kapitol učebnice","buscar":"Hledej hru nebo součástku…","conJuegos":"Jen kapitoly s hrami","unidad":"Kapitola","vacia":"V této kapitole zatím nejsou žádné hry.","jugar":"Hrát","nuevo":"Nová","tuyo":"Přidal(a) jsi ty","borrar":"Odebrat","confirmarBorrar":"Odebrat tuto hru z portálu? (žádná složka se nesmaže)","anadir":"＋ Přidat hru","exportar":"⤓ Exportovat katalog","anadirAqui":"＋ Přidat hru do této kapitoly","fTitulo":"Přidat hru","fNombre":"Název hry","fUnidad":"Kapitola knihy","fCarpeta":"Složka v «juegos/» nebo webová adresa","fCarpetaAyuda":"Příklad: tiskarny_2026 (nejdřív zkopíruj složku hry do «juegos/») nebo https://…","fDesc":"Krátký popis (volitelné)","fIcono":"Ikona (emoji, volitelné)","fGuardar":"Uložit","fCancelar":"Zrušit","fError":"Napiš název a složku nebo adresu hry.","guardado":"Hra přidána. Aby zůstala pro všechny žáky, stiskni «Exportovat katalog» a nahraď catalogo.js.","exportado":"Soubor catalogo.js byl stažen se všemi hrami. Nahraď jím soubor portálu.","totalJ":"Hry","totalU":"Kapitoly","ninguno":"Hledání neodpovídá žádná hra.","pie":"Obsah podle učebnice","ayuda":"Jak přidávat hry","ayudaTxt":"Zkopíruj složku hry do «juegos/», stiskni «＋ Přidat hru», vyber kapitolu a napiš název složky. Pak použij «Exportovat katalog», aby se změna uložila do catalogo.js.","juegos":"Hry","idioma":"Jazyk"},
    da: {"sub":"Interaktive spil ordnet efter lærebogens kapitler","buscar":"Søg efter et spil eller en komponent…","conJuegos":"Kun kapitler med spil","unidad":"Kapitel","vacia":"Der er endnu ingen spil i dette kapitel.","jugar":"Spil","nuevo":"Ny","tuyo":"Tilføjet af dig","borrar":"Fjern","confirmarBorrar":"Fjerne spillet fra portalen? (ingen mappe slettes)","anadir":"＋ Tilføj spil","exportar":"⤓ Eksportér katalog","anadirAqui":"＋ Tilføj et spil til dette kapitel","fTitulo":"Tilføj et spil","fNombre":"Spillets navn","fUnidad":"Bogens kapitel","fCarpeta":"Mappe i «juegos/» eller webadresse","fCarpetaAyuda":"Eksempel: printere_2026 (kopiér først spilmappen til «juegos/») eller https://…","fDesc":"Kort beskrivelse (valgfri)","fIcono":"Ikon (emoji, valgfri)","fGuardar":"Gem","fCancelar":"Annullér","fError":"Skriv navnet og mappen eller adressen på spillet.","guardado":"Spillet er tilføjet. For at gøre det fast for alle elever, tryk på «Eksportér katalog» og erstat catalogo.js.","exportado":"catalogo.js er hentet med alle spil. Erstat portalens fil med denne.","totalJ":"Spil","totalU":"Kapitler","ninguno":"Intet spil matcher søgningen.","pie":"Indhold efter lærebogen","ayuda":"Sådan tilføjer du spil","ayudaTxt":"Kopiér spilmappen til «juegos/», tryk på «＋ Tilføj spil», vælg kapitel og skriv mappenavnet. Brug derefter «Eksportér katalog» for at gemme ændringen i catalogo.js.","juegos":"Spil","idioma":"Sprog"},
    de: {"sub":"Interaktive Spiele, geordnet nach den Einheiten des Lehrbuchs","buscar":"Spiel oder Bauteil suchen…","conJuegos":"Nur Einheiten mit Spielen","unidad":"Einheit","vacia":"In dieser Einheit gibt es noch keine Spiele.","jugar":"Spielen","nuevo":"Neu","tuyo":"Von dir hinzugefügt","borrar":"Entfernen","confirmarBorrar":"Dieses Spiel aus dem Portal entfernen? (Es wird kein Ordner gelöscht)","anadir":"＋ Spiel hinzufügen","exportar":"⤓ Katalog exportieren","anadirAqui":"＋ Spiel zu dieser Einheit hinzufügen","fTitulo":"Spiel hinzufügen","fNombre":"Name des Spiels","fUnidad":"Einheit des Lehrbuchs","fCarpeta":"Ordner in «juegos/» oder Webadresse","fCarpetaAyuda":"Beispiel: drucker_2026 (kopiere zuerst den Spielordner nach «juegos/») oder https://…","fDesc":"Kurze Beschreibung (optional)","fIcono":"Symbol (Emoji, optional)","fGuardar":"Speichern","fCancelar":"Abbrechen","fError":"Gib den Namen und den Ordner oder die Adresse des Spiels ein.","guardado":"Spiel hinzugefügt. Damit es für alle Schüler bleibt, drücke «Katalog exportieren» und ersetze catalogo.js.","exportado":"catalogo.js wurde mit allen Spielen heruntergeladen. Ersetze damit die Datei des Portals.","totalJ":"Spiele","totalU":"Einheiten","ninguno":"Keine Spiele passen zur Suche.","pie":"Gliederung nach dem Lehrbuch","ayuda":"So fügst du Spiele hinzu","ayudaTxt":"Kopiere den Spielordner nach «juegos/», drücke «＋ Spiel hinzufügen», wähle die Einheit und gib den Ordnernamen ein. Speichere die Änderung danach mit «Katalog exportieren» in catalogo.js.","juegos":"Spiele","idioma":"Sprache"},
    el: {"sub":"Διαδραστικά παιχνίδια οργανωμένα κατά τις ενότητες του βιβλίου","buscar":"Αναζήτηση παιχνιδιού ή εξαρτήματος…","conJuegos":"Μόνο ενότητες με παιχνίδια","unidad":"Ενότητα","vacia":"Δεν υπάρχουν ακόμη παιχνίδια σε αυτή την ενότητα.","jugar":"Παίξε","nuevo":"Νέο","tuyo":"Προστέθηκε από σένα","borrar":"Αφαίρεση","confirmarBorrar":"Να αφαιρεθεί αυτό το παιχνίδι από την πύλη; (δεν διαγράφεται κανένας φάκελος)","anadir":"＋ Προσθήκη παιχνιδιού","exportar":"⤓ Εξαγωγή καταλόγου","anadirAqui":"＋ Προσθήκη παιχνιδιού σε αυτή την ενότητα","fTitulo":"Προσθήκη παιχνιδιού","fNombre":"Όνομα παιχνιδιού","fUnidad":"Ενότητα του βιβλίου","fCarpeta":"Φάκελος μέσα στο «juegos/» ή διεύθυνση web","fCarpetaAyuda":"Παράδειγμα: ektypotes_2026 (αντέγραψε πρώτα τον φάκελο του παιχνιδιού στο «juegos/») ή https://…","fDesc":"Σύντομη περιγραφή (προαιρετικά)","fIcono":"Εικονίδιο (emoji, προαιρετικά)","fGuardar":"Αποθήκευση","fCancelar":"Άκυρο","fError":"Γράψε το όνομα και τον φάκελο ή τη διεύθυνση του παιχνιδιού.","guardado":"Το παιχνίδι προστέθηκε. Για να μείνει για όλους τους μαθητές, πάτησε «Εξαγωγή καταλόγου» και αντικατέστησε το catalogo.js.","exportado":"Το catalogo.js κατέβηκε με όλα τα παιχνίδια. Αντικατέστησε με αυτό το αρχείο της πύλης.","totalJ":"Παιχνίδια","totalU":"Ενότητες","ninguno":"Κανένα παιχνίδι δεν ταιριάζει στην αναζήτηση.","pie":"Περιεχόμενα κατά το βιβλίο","ayuda":"Πώς προσθέτεις παιχνίδια","ayudaTxt":"Αντέγραψε τον φάκελο του παιχνιδιού στο «juegos/», πάτησε «＋ Προσθήκη παιχνιδιού», διάλεξε την ενότητα και γράψε το όνομα του φακέλου. Μετά χρησιμοποίησε «Εξαγωγή καταλόγου» για να αποθηκευτεί η αλλαγή στο catalogo.js.","juegos":"Παιχνίδια","idioma":"Γλώσσα"},
    et: {"sub":"Interaktiivsed mängud õpiku peatükkide järgi","buscar":"Otsi mängu või komponenti…","conJuegos":"Ainult mängudega peatükid","unidad":"Peatükk","vacia":"Selles peatükis pole veel mänge.","jugar":"Mängi","nuevo":"Uus","tuyo":"Sinu lisatud","borrar":"Eemalda","confirmarBorrar":"Kas eemaldada see mäng portaalist? (ühtegi kausta ei kustutata)","anadir":"＋ Lisa mäng","exportar":"⤓ Ekspordi kataloog","anadirAqui":"＋ Lisa mäng sellesse peatükki","fTitulo":"Lisa mäng","fNombre":"Mängu nimi","fUnidad":"Raamatu peatükk","fCarpeta":"Kaust «juegos/» all või veebiaadress","fCarpetaAyuda":"Näide: printerid_2026 (kopeeri esmalt mängu kaust «juegos/» alla) või https://…","fDesc":"Lühikirjeldus (valikuline)","fIcono":"Ikoon (emoji, valikuline)","fGuardar":"Salvesta","fCancelar":"Tühista","fError":"Kirjuta mängu nimi ja kaust või aadress.","guardado":"Mäng lisatud. Et see jääks kõigile õpilastele, vajuta «Ekspordi kataloog» ja asenda catalogo.js.","exportado":"catalogo.js laaditi alla kõigi mängudega. Asenda sellega portaali fail.","totalJ":"Mängud","totalU":"Peatükid","ninguno":"Ükski mäng ei vasta otsingule.","pie":"Sisukord õpiku järgi","ayuda":"Kuidas mänge lisada","ayudaTxt":"Kopeeri mängu kaust «juegos/» alla, vajuta «＋ Lisa mäng», vali peatükk ja kirjuta kausta nimi. Seejärel kasuta «Ekspordi kataloog», et muudatus catalogo.js-i salvestada.","juegos":"Mängud","idioma":"Keel"},
    fi: {"sub":"Interaktiiviset pelit oppikirjan lukujen mukaan","buscar":"Hae peliä tai komponenttia…","conJuegos":"Vain luvut, joissa on pelejä","unidad":"Luku","vacia":"Tässä luvussa ei ole vielä pelejä.","jugar":"Pelaa","nuevo":"Uusi","tuyo":"Sinun lisäämäsi","borrar":"Poista","confirmarBorrar":"Poistetaanko peli portaalista? (kansioita ei poisteta)","anadir":"＋ Lisää peli","exportar":"⤓ Vie luettelo","anadirAqui":"＋ Lisää peli tähän lukuun","fTitulo":"Lisää peli","fNombre":"Pelin nimi","fUnidad":"Kirjan luku","fCarpeta":"Kansio «juegos/»-kansiossa tai verkko-osoite","fCarpetaAyuda":"Esimerkki: tulostimet_2026 (kopioi ensin pelin kansio «juegos/»-kansioon) tai https://…","fDesc":"Lyhyt kuvaus (valinnainen)","fIcono":"Kuvake (emoji, valinnainen)","fGuardar":"Tallenna","fCancelar":"Peruuta","fError":"Kirjoita pelin nimi ja kansio tai osoite.","guardado":"Peli lisätty. Jotta se näkyy kaikille opiskelijoille pysyvästi, paina «Vie luettelo» ja korvaa catalogo.js.","exportado":"catalogo.js ladattiin kaikkien pelien kanssa. Korvaa portaalin tiedosto tällä.","totalJ":"Pelit","totalU":"Luvut","ninguno":"Yksikään peli ei vastaa hakua.","pie":"Sisällys oppikirjan mukaan","ayuda":"Pelien lisääminen","ayudaTxt":"Kopioi pelin kansio «juegos/»-kansioon, paina «＋ Lisää peli», valitse luku ja kirjoita kansion nimi. Käytä sitten «Vie luettelo» -toimintoa tallentaaksesi muutoksen catalogo.js-tiedostoon.","juegos":"Pelit","idioma":"Kieli"},
    fr: {"sub":"Jeux interactifs classés selon les unités du manuel","buscar":"Chercher un jeu ou un composant…","conJuegos":"Seulement les unités avec des jeux","unidad":"Unité","vacia":"Il n'y a pas encore de jeux dans cette unité.","jugar":"Jouer","nuevo":"Nouveau","tuyo":"Ajouté par toi","borrar":"Retirer","confirmarBorrar":"Retirer ce jeu du portail ? (aucun dossier n'est supprimé)","anadir":"＋ Ajouter un jeu","exportar":"⤓ Exporter le catalogue","anadirAqui":"＋ Ajouter un jeu à cette unité","fTitulo":"Ajouter un jeu","fNombre":"Nom du jeu","fUnidad":"Unité du manuel","fCarpeta":"Dossier dans «juegos/» ou adresse web","fCarpetaAyuda":"Exemple : imprimantes_2026 (copie d'abord le dossier du jeu dans «juegos/») ou https://…","fDesc":"Courte description (facultatif)","fIcono":"Icône (emoji, facultatif)","fGuardar":"Enregistrer","fCancelar":"Annuler","fError":"Écris le nom et le dossier ou l'adresse du jeu.","guardado":"Jeu ajouté. Pour qu'il reste pour tous les élèves, appuie sur «Exporter le catalogue» et remplace catalogo.js.","exportado":"catalogo.js a été téléchargé avec tous les jeux. Remplace le fichier du portail par celui-ci.","totalJ":"Jeux","totalU":"Unités","ninguno":"Aucun jeu ne correspond à la recherche.","pie":"Index selon le manuel","ayuda":"Comment ajouter des jeux","ayudaTxt":"Copie le dossier du jeu dans «juegos/», appuie sur «＋ Ajouter un jeu», choisis l'unité et écris le nom du dossier. Puis utilise «Exporter le catalogue» pour enregistrer le changement dans catalogo.js.","juegos":"Jeux","idioma":"Langue"},
    ga: {"sub":"Cluichí idirghníomhacha eagraithe de réir aonaid an téacsleabhair","buscar":"Cuardaigh cluiche nó comhpháirt…","conJuegos":"Aonaid le cluichí amháin","unidad":"Aonad","vacia":"Níl aon chluichí san aonad seo fós.","jugar":"Imir","nuevo":"Nua","tuyo":"Curtha leis agatsa","borrar":"Bain","confirmarBorrar":"An bhfuil tú ag iarraidh an cluiche seo a bhaint den tairseach? (ní scriosfar aon fhillteán)","anadir":"＋ Cuir cluiche leis","exportar":"⤓ Easpórtáil an catalóg","anadirAqui":"＋ Cuir cluiche leis an aonad seo","fTitulo":"Cuir cluiche leis","fNombre":"Ainm an chluiche","fUnidad":"Aonad an leabhair","fCarpeta":"Fillteán i «juegos/» nó seoladh gréasáin","fCarpetaAyuda":"Sampla: printeiri_2026 (cóipeáil fillteán an chluiche go «juegos/» ar dtús) nó https://…","fDesc":"Cur síos gearr (roghnach)","fIcono":"Deilbhín (emoji, roghnach)","fGuardar":"Sábháil","fCancelar":"Cealaigh","fError":"Scríobh ainm agus fillteán nó seoladh an chluiche.","guardado":"Cluiche curtha leis. Chun é a choinneáil do gach dalta, brúigh «Easpórtáil an catalóg» agus cuir é in ionad catalogo.js.","exportado":"Íoslódáladh catalogo.js leis na cluichí go léir. Cuir é seo in ionad chomhad na tairsí.","totalJ":"Cluichí","totalU":"Aonaid","ninguno":"Níl aon chluiche ag teacht leis an gcuardach.","pie":"Clár ábhair de réir an téacsleabhair","ayuda":"Conas cluichí a chur leis","ayudaTxt":"Cóipeáil fillteán an chluiche go «juegos/», brúigh «＋ Cuir cluiche leis», roghnaigh an t-aonad agus scríobh ainm an fhillteáin. Ansin úsáid «Easpórtáil an catalóg» chun an t-athrú a shábháil i catalogo.js.","juegos":"Cluichí","idioma":"Teanga"},
    hr: {"sub":"Interaktivne igre poredane po poglavljima udžbenika","buscar":"Traži igru ili komponentu…","conJuegos":"Samo poglavlja s igrama","unidad":"Poglavlje","vacia":"U ovom poglavlju još nema igara.","jugar":"Igraj","nuevo":"Nova","tuyo":"Dodao/dodala si ti","borrar":"Ukloni","confirmarBorrar":"Ukloniti ovu igru s portala? (nijedna mapa se ne briše)","anadir":"＋ Dodaj igru","exportar":"⤓ Izvezi katalog","anadirAqui":"＋ Dodaj igru u ovo poglavlje","fTitulo":"Dodaj igru","fNombre":"Naziv igre","fUnidad":"Poglavlje knjige","fCarpeta":"Mapa u «juegos/» ili web-adresa","fCarpetaAyuda":"Primjer: pisaci_2026 (najprije kopiraj mapu igre u «juegos/») ili https://…","fDesc":"Kratak opis (neobavezno)","fIcono":"Ikona (emoji, neobavezno)","fGuardar":"Spremi","fCancelar":"Odustani","fError":"Upiši naziv i mapu ili adresu igre.","guardado":"Igra je dodana. Da ostane za sve učenike, pritisni «Izvezi katalog» i zamijeni catalogo.js.","exportado":"Datoteka catalogo.js preuzeta je sa svim igrama. Njome zamijeni datoteku portala.","totalJ":"Igre","totalU":"Poglavlja","ninguno":"Nijedna igra ne odgovara pretrazi.","pie":"Sadržaj prema udžbeniku","ayuda":"Kako dodati igre","ayudaTxt":"Kopiraj mapu igre u «juegos/», pritisni «＋ Dodaj igru», odaberi poglavlje i upiši naziv mape. Zatim upotrijebi «Izvezi katalog» da spremiš promjenu u catalogo.js.","juegos":"Igre","idioma":"Jezik"},
    hu: {"sub":"Interaktív játékok a tankönyv fejezetei szerint","buscar":"Játék vagy alkatrész keresése…","conJuegos":"Csak játékot tartalmazó fejezetek","unidad":"Fejezet","vacia":"Ebben a fejezetben még nincs játék.","jugar":"Játék","nuevo":"Új","tuyo":"Te adtad hozzá","borrar":"Eltávolítás","confirmarBorrar":"Eltávolítod ezt a játékot a portálról? (egyetlen mappa sem törlődik)","anadir":"＋ Játék hozzáadása","exportar":"⤓ Katalógus exportálása","anadirAqui":"＋ Játék hozzáadása ehhez a fejezethez","fTitulo":"Játék hozzáadása","fNombre":"A játék neve","fUnidad":"A könyv fejezete","fCarpeta":"Mappa a «juegos/» alatt vagy webcím","fCarpetaAyuda":"Példa: nyomtatok_2026 (előbb másold a játék mappáját a «juegos/» mappába) vagy https://…","fDesc":"Rövid leírás (nem kötelező)","fIcono":"Ikon (emoji, nem kötelező)","fGuardar":"Mentés","fCancelar":"Mégse","fError":"Írd be a játék nevét és mappáját vagy címét.","guardado":"A játék hozzáadva. Ha minden diák számára állandóvá akarod tenni, nyomd meg a «Katalógus exportálása» gombot, és cseréld le a catalogo.js fájlt.","exportado":"A catalogo.js letöltődött az összes játékkal. Cseréld le vele a portál fájlját.","totalJ":"Játékok","totalU":"Fejezetek","ninguno":"Egyetlen játék sem felel meg a keresésnek.","pie":"Tartalomjegyzék a tankönyv szerint","ayuda":"Játékok hozzáadása","ayudaTxt":"Másold a játék mappáját a «juegos/» mappába, nyomd meg a «＋ Játék hozzáadása» gombot, válaszd ki a fejezetet, és írd be a mappa nevét. Ezután a «Katalógus exportálása» gombbal mentsd a változást a catalogo.js-be.","juegos":"Játékok","idioma":"Nyelv"},
    it: {"sub":"Giochi interattivi organizzati secondo le unità del libro di testo","buscar":"Cerca un gioco o un componente…","conJuegos":"Solo unità con giochi","unidad":"Unità","vacia":"Non ci sono ancora giochi in questa unità.","jugar":"Gioca","nuevo":"Nuovo","tuyo":"Aggiunto da te","borrar":"Rimuovi","confirmarBorrar":"Rimuovere questo gioco dal portale? (nessuna cartella viene eliminata)","anadir":"＋ Aggiungi gioco","exportar":"⤓ Esporta catalogo","anadirAqui":"＋ Aggiungi un gioco a questa unità","fTitulo":"Aggiungi un gioco","fNombre":"Nome del gioco","fUnidad":"Unità del libro","fCarpeta":"Cartella in «juegos/» o indirizzo web","fCarpetaAyuda":"Esempio: stampanti_2026 (copia prima la cartella del gioco in «juegos/») o https://…","fDesc":"Breve descrizione (facoltativa)","fIcono":"Icona (emoji, facoltativa)","fGuardar":"Salva","fCancelar":"Annulla","fError":"Scrivi il nome e la cartella o l'indirizzo del gioco.","guardado":"Gioco aggiunto. Per renderlo fisso per tutti gli studenti, premi «Esporta catalogo» e sostituisci catalogo.js.","exportado":"catalogo.js è stato scaricato con tutti i giochi. Sostituisci con questo il file del portale.","totalJ":"Giochi","totalU":"Unità","ninguno":"Nessun gioco corrisponde alla ricerca.","pie":"Indice secondo il libro di testo","ayuda":"Come aggiungere giochi","ayudaTxt":"Copia la cartella del gioco in «juegos/», premi «＋ Aggiungi gioco», scegli l'unità e scrivi il nome della cartella. Poi usa «Esporta catalogo» per salvare la modifica in catalogo.js.","juegos":"Giochi","idioma":"Lingua"},
    lt: {"sub":"Interaktyvūs žaidimai pagal vadovėlio skyrius","buscar":"Ieškok žaidimo ar komponento…","conJuegos":"Tik skyriai su žaidimais","unidad":"Skyrius","vacia":"Šiame skyriuje dar nėra žaidimų.","jugar":"Žaisti","nuevo":"Naujas","tuyo":"Pridėjai tu","borrar":"Pašalinti","confirmarBorrar":"Pašalinti šį žaidimą iš portalo? (jokie aplankai netrinami)","anadir":"＋ Pridėti žaidimą","exportar":"⤓ Eksportuoti katalogą","anadirAqui":"＋ Pridėti žaidimą į šį skyrių","fTitulo":"Pridėti žaidimą","fNombre":"Žaidimo pavadinimas","fUnidad":"Knygos skyrius","fCarpeta":"Aplankas «juegos/» arba žiniatinklio adresas","fCarpetaAyuda":"Pavyzdys: spausdintuvai_2026 (pirmiausia nukopijuok žaidimo aplanką į «juegos/») arba https://…","fDesc":"Trumpas aprašymas (neprivaloma)","fIcono":"Piktograma (jaustukas, neprivaloma)","fGuardar":"Išsaugoti","fCancelar":"Atšaukti","fError":"Įrašyk žaidimo pavadinimą ir aplanką arba adresą.","guardado":"Žaidimas pridėtas. Kad liktų visiems mokiniams, spausk «Eksportuoti katalogą» ir pakeisk catalogo.js.","exportado":"catalogo.js atsisiųstas su visais žaidimais. Juo pakeisk portalo failą.","totalJ":"Žaidimai","totalU":"Skyriai","ninguno":"Paieškos neatitinka joks žaidimas.","pie":"Turinys pagal vadovėlį","ayuda":"Kaip pridėti žaidimų","ayudaTxt":"Nukopijuok žaidimo aplanką į «juegos/», spausk «＋ Pridėti žaidimą», pasirink skyrių ir įrašyk aplanko pavadinimą. Tada naudok «Eksportuoti katalogą», kad pakeitimas būtų išsaugotas catalogo.js.","juegos":"Žaidimai","idioma":"Kalba"},
    lv: {"sub":"Interaktīvas spēles pēc mācību grāmatas nodaļām","buscar":"Meklē spēli vai komponentu…","conJuegos":"Tikai nodaļas ar spēlēm","unidad":"Nodaļa","vacia":"Šajā nodaļā vēl nav spēļu.","jugar":"Spēlēt","nuevo":"Jauna","tuyo":"Tevis pievienota","borrar":"Noņemt","confirmarBorrar":"Noņemt šo spēli no portāla? (neviena mape netiek dzēsta)","anadir":"＋ Pievienot spēli","exportar":"⤓ Eksportēt katalogu","anadirAqui":"＋ Pievienot spēli šai nodaļai","fTitulo":"Pievienot spēli","fNombre":"Spēles nosaukums","fUnidad":"Grāmatas nodaļa","fCarpeta":"Mape «juegos/» vai tīmekļa adrese","fCarpetaAyuda":"Piemērs: printeri_2026 (vispirms nokopē spēles mapi uz «juegos/») vai https://…","fDesc":"Īss apraksts (neobligāti)","fIcono":"Ikona (emocijzīme, neobligāti)","fGuardar":"Saglabāt","fCancelar":"Atcelt","fError":"Ieraksti spēles nosaukumu un mapi vai adresi.","guardado":"Spēle pievienota. Lai tā paliktu visiem skolēniem, nospied «Eksportēt katalogu» un aizstāj catalogo.js.","exportado":"catalogo.js ir lejupielādēts ar visām spēlēm. Aizstāj ar to portāla failu.","totalJ":"Spēles","totalU":"Nodaļas","ninguno":"Meklēšanai neatbilst neviena spēle.","pie":"Saturs pēc mācību grāmatas","ayuda":"Kā pievienot spēles","ayudaTxt":"Nokopē spēles mapi uz «juegos/», nospied «＋ Pievienot spēli», izvēlies nodaļu un ieraksti mapes nosaukumu. Pēc tam izmanto «Eksportēt katalogu», lai saglabātu izmaiņas catalogo.js.","juegos":"Spēles","idioma":"Valoda"},
    mt: {"sub":"Logħob interattiv organizzat skont l-unitajiet tal-ktieb","buscar":"Fittex logħba jew komponent…","conJuegos":"Unitajiet bil-logħob biss","unidad":"Unità","vacia":"Għad m'hemmx logħob f'din l-unità.","jugar":"Ilgħab","nuevo":"Ġdid","tuyo":"Miżjud minnek","borrar":"Neħħi","confirmarBorrar":"Tneħħi din il-logħba mill-portal? (ma jitħassar l-ebda folder)","anadir":"＋ Żid logħba","exportar":"⤓ Esporta l-katalgu","anadirAqui":"＋ Żid logħba f'din l-unità","fTitulo":"Żid logħba","fNombre":"Isem il-logħba","fUnidad":"Unità tal-ktieb","fCarpeta":"Folder f'«juegos/» jew indirizz web","fCarpetaAyuda":"Eżempju: printers_2026 (l-ewwel ikkopja l-folder tal-logħba f'«juegos/») jew https://…","fDesc":"Deskrizzjoni qasira (mhux obbligatorja)","fIcono":"Ikona (emoji, mhux obbligatorja)","fGuardar":"Issejvja","fCancelar":"Ikkanċella","fError":"Ikteb l-isem u l-folder jew l-indirizz tal-logħba.","guardado":"Il-logħba ġiet miżjuda. Biex tibqa' għall-istudenti kollha, agħfas «Esporta l-katalgu» u ibdel catalogo.js.","exportado":"catalogo.js tniżżel bil-logħob kollu. Ibdel il-fajl tal-portal b'dan.","totalJ":"Logħob","totalU":"Unitajiet","ninguno":"L-ebda logħba ma taqbel mat-tfittxija.","pie":"Indiċi skont il-ktieb","ayuda":"Kif iżżid il-logħob","ayudaTxt":"Ikkopja l-folder tal-logħba f'«juegos/», agħfas «＋ Żid logħba», agħżel l-unità u ikteb l-isem tal-folder. Imbagħad uża «Esporta l-katalgu» biex tissejvja l-bidla f'catalogo.js.","juegos":"Logħob","idioma":"Lingwa"},
    nl: {"sub":"Interactieve spellen geordend volgens de hoofdstukken van het leerboek","buscar":"Zoek een spel of component…","conJuegos":"Alleen hoofdstukken met spellen","unidad":"Hoofdstuk","vacia":"Er zijn nog geen spellen in dit hoofdstuk.","jugar":"Spelen","nuevo":"Nieuw","tuyo":"Door jou toegevoegd","borrar":"Verwijderen","confirmarBorrar":"Dit spel uit het portaal verwijderen? (er wordt geen map gewist)","anadir":"＋ Spel toevoegen","exportar":"⤓ Catalogus exporteren","anadirAqui":"＋ Een spel aan dit hoofdstuk toevoegen","fTitulo":"Een spel toevoegen","fNombre":"Naam van het spel","fUnidad":"Hoofdstuk van het boek","fCarpeta":"Map in «juegos/» of webadres","fCarpetaAyuda":"Voorbeeld: printers_2026 (kopieer eerst de spelmap naar «juegos/») of https://…","fDesc":"Korte beschrijving (optioneel)","fIcono":"Pictogram (emoji, optioneel)","fGuardar":"Opslaan","fCancelar":"Annuleren","fError":"Typ de naam en de map of het adres van het spel.","guardado":"Spel toegevoegd. Om het voor alle leerlingen vast te leggen, druk op «Catalogus exporteren» en vervang catalogo.js.","exportado":"catalogo.js is gedownload met alle spellen. Vervang het bestand van het portaal hiermee.","totalJ":"Spellen","totalU":"Hoofdstukken","ninguno":"Geen spel komt overeen met de zoekopdracht.","pie":"Inhoud volgens het leerboek","ayuda":"Spellen toevoegen","ayudaTxt":"Kopieer de spelmap naar «juegos/», druk op «＋ Spel toevoegen», kies het hoofdstuk en typ de mapnaam. Gebruik daarna «Catalogus exporteren» om de wijziging in catalogo.js op te slaan.","juegos":"Spellen","idioma":"Taal"},
    pl: {"sub":"Gry interaktywne uporządkowane według rozdziałów podręcznika","buscar":"Szukaj gry lub podzespołu…","conJuegos":"Tylko rozdziały z grami","unidad":"Rozdział","vacia":"W tym rozdziale nie ma jeszcze gier.","jugar":"Graj","nuevo":"Nowa","tuyo":"Dodana przez ciebie","borrar":"Usuń","confirmarBorrar":"Usunąć tę grę z portalu? (żaden folder nie zostanie usunięty)","anadir":"＋ Dodaj grę","exportar":"⤓ Eksportuj katalog","anadirAqui":"＋ Dodaj grę do tego rozdziału","fTitulo":"Dodaj grę","fNombre":"Nazwa gry","fUnidad":"Rozdział książki","fCarpeta":"Folder w «juegos/» lub adres internetowy","fCarpetaAyuda":"Przykład: drukarki_2026 (najpierw skopiuj folder gry do «juegos/») lub https://…","fDesc":"Krótki opis (opcjonalnie)","fIcono":"Ikona (emoji, opcjonalnie)","fGuardar":"Zapisz","fCancelar":"Anuluj","fError":"Wpisz nazwę oraz folder lub adres gry.","guardado":"Gra dodana. Aby była dostępna dla wszystkich uczniów, naciśnij «Eksportuj katalog» i zastąp catalogo.js.","exportado":"Pobrano catalogo.js ze wszystkimi grami. Zastąp nim plik portalu.","totalJ":"Gry","totalU":"Rozdziały","ninguno":"Żadna gra nie pasuje do wyszukiwania.","pie":"Spis treści według podręcznika","ayuda":"Jak dodawać gry","ayudaTxt":"Skopiuj folder gry do «juegos/», naciśnij «＋ Dodaj grę», wybierz rozdział i wpisz nazwę folderu. Następnie użyj «Eksportuj katalog», aby zapisać zmianę w catalogo.js.","juegos":"Gry","idioma":"Język"},
    pt: {"sub":"Jogos interativos organizados pelas unidades do manual","buscar":"Procurar um jogo ou componente…","conJuegos":"Só unidades com jogos","unidad":"Unidade","vacia":"Ainda não há jogos nesta unidade.","jugar":"Jogar","nuevo":"Novo","tuyo":"Adicionado por ti","borrar":"Remover","confirmarBorrar":"Remover este jogo do portal? (nenhuma pasta é apagada)","anadir":"＋ Adicionar jogo","exportar":"⤓ Exportar catálogo","anadirAqui":"＋ Adicionar um jogo a esta unidade","fTitulo":"Adicionar um jogo","fNombre":"Nome do jogo","fUnidad":"Unidade do manual","fCarpeta":"Pasta dentro de «juegos/» ou endereço web","fCarpetaAyuda":"Exemplo: impressoras_2026 (copia primeiro a pasta do jogo para «juegos/») ou https://…","fDesc":"Descrição breve (opcional)","fIcono":"Ícone (emoji, opcional)","fGuardar":"Guardar","fCancelar":"Cancelar","fError":"Escreve o nome e a pasta ou o endereço do jogo.","guardado":"Jogo adicionado. Para que fique para todos os alunos, carrega em «Exportar catálogo» e substitui catalogo.js.","exportado":"O catalogo.js foi descarregado com todos os jogos. Substitui o ficheiro do portal por este.","totalJ":"Jogos","totalU":"Unidades","ninguno":"Nenhum jogo corresponde à pesquisa.","pie":"Índice segundo o manual","ayuda":"Como adicionar jogos","ayudaTxt":"Copia a pasta do jogo para «juegos/», carrega em «＋ Adicionar jogo», escolhe a unidade e escreve o nome da pasta. Depois usa «Exportar catálogo» para guardar a alteração em catalogo.js.","juegos":"Jogos","idioma":"Idioma"},
    ro: {"sub":"Jocuri interactive organizate după unitățile manualului","buscar":"Caută un joc sau o componentă…","conJuegos":"Doar unitățile cu jocuri","unidad":"Unitatea","vacia":"Încă nu există jocuri în această unitate.","jugar":"Joacă","nuevo":"Nou","tuyo":"Adăugat de tine","borrar":"Elimină","confirmarBorrar":"Elimini acest joc din portal? (nu se șterge niciun dosar)","anadir":"＋ Adaugă joc","exportar":"⤓ Exportă catalogul","anadirAqui":"＋ Adaugă un joc în această unitate","fTitulo":"Adaugă un joc","fNombre":"Numele jocului","fUnidad":"Unitatea din carte","fCarpeta":"Dosar în «juegos/» sau adresă web","fCarpetaAyuda":"Exemplu: imprimante_2026 (copiază mai întâi dosarul jocului în «juegos/») sau https://…","fDesc":"Descriere scurtă (opțional)","fIcono":"Pictogramă (emoji, opțional)","fGuardar":"Salvează","fCancelar":"Anulează","fError":"Scrie numele și dosarul sau adresa jocului.","guardado":"Joc adăugat. Ca să rămână pentru toți elevii, apasă «Exportă catalogul» și înlocuiește catalogo.js.","exportado":"catalogo.js a fost descărcat cu toate jocurile. Înlocuiește cu el fișierul portalului.","totalJ":"Jocuri","totalU":"Unități","ninguno":"Niciun joc nu corespunde căutării.","pie":"Cuprins după manual","ayuda":"Cum adaugi jocuri","ayudaTxt":"Copiază dosarul jocului în «juegos/», apasă «＋ Adaugă joc», alege unitatea și scrie numele dosarului. Apoi folosește «Exportă catalogul» pentru a salva schimbarea în catalogo.js.","juegos":"Jocuri","idioma":"Limbă"},
    sk: {"sub":"Interaktívne hry usporiadané podľa kapitol učebnice","buscar":"Hľadaj hru alebo súčiastku…","conJuegos":"Len kapitoly s hrami","unidad":"Kapitola","vacia":"V tejto kapitole zatiaľ nie sú žiadne hry.","jugar":"Hrať","nuevo":"Nová","tuyo":"Pridal(a) si ty","borrar":"Odobrať","confirmarBorrar":"Odobrať túto hru z portálu? (žiadny priečinok sa nezmaže)","anadir":"＋ Pridať hru","exportar":"⤓ Exportovať katalóg","anadirAqui":"＋ Pridať hru do tejto kapitoly","fTitulo":"Pridať hru","fNombre":"Názov hry","fUnidad":"Kapitola knihy","fCarpeta":"Priečinok v «juegos/» alebo webová adresa","fCarpetaAyuda":"Príklad: tlaciarne_2026 (najprv skopíruj priečinok hry do «juegos/») alebo https://…","fDesc":"Krátky popis (voliteľné)","fIcono":"Ikona (emoji, voliteľné)","fGuardar":"Uložiť","fCancelar":"Zrušiť","fError":"Napíš názov a priečinok alebo adresu hry.","guardado":"Hra pridaná. Aby zostala pre všetkých žiakov, stlač «Exportovať katalóg» a nahraď catalogo.js.","exportado":"Súbor catalogo.js bol stiahnutý so všetkými hrami. Nahraď ním súbor portálu.","totalJ":"Hry","totalU":"Kapitoly","ninguno":"Hľadaniu nezodpovedá žiadna hra.","pie":"Obsah podľa učebnice","ayuda":"Ako pridávať hry","ayudaTxt":"Skopíruj priečinok hry do «juegos/», stlač «＋ Pridať hru», vyber kapitolu a napíš názov priečinka. Potom použi «Exportovať katalóg», aby sa zmena uložila do catalogo.js.","juegos":"Hry","idioma":"Jazyk"},
    sl: {"sub":"Interaktivne igre, urejene po poglavjih učbenika","buscar":"Išči igro ali komponento…","conJuegos":"Samo poglavja z igrami","unidad":"Poglavje","vacia":"V tem poglavju še ni iger.","jugar":"Igraj","nuevo":"Nova","tuyo":"Dodal(a) si ti","borrar":"Odstrani","confirmarBorrar":"Odstranim to igro s portala? (nobena mapa se ne izbriše)","anadir":"＋ Dodaj igro","exportar":"⤓ Izvozi katalog","anadirAqui":"＋ Dodaj igro v to poglavje","fTitulo":"Dodaj igro","fNombre":"Ime igre","fUnidad":"Poglavje knjige","fCarpeta":"Mapa v «juegos/» ali spletni naslov","fCarpetaAyuda":"Primer: tiskalniki_2026 (najprej kopiraj mapo igre v «juegos/») ali https://…","fDesc":"Kratek opis (neobvezno)","fIcono":"Ikona (emoji, neobvezno)","fGuardar":"Shrani","fCancelar":"Prekliči","fError":"Vpiši ime in mapo ali naslov igre.","guardado":"Igra dodana. Da ostane za vse učence, pritisni «Izvozi katalog» in zamenjaj catalogo.js.","exportado":"Datoteka catalogo.js je prenesena z vsemi igrami. Z njo zamenjaj datoteko portala.","totalJ":"Igre","totalU":"Poglavja","ninguno":"Iskanju ne ustreza nobena igra.","pie":"Kazalo po učbeniku","ayuda":"Kako dodajati igre","ayudaTxt":"Kopiraj mapo igre v «juegos/», pritisni «＋ Dodaj igro», izberi poglavje in vpiši ime mape. Nato uporabi «Izvozi katalog», da shraniš spremembo v catalogo.js.","juegos":"Igre","idioma":"Jezik"},
    sv: {"sub":"Interaktiva spel ordnade efter lärobokens kapitel","buscar":"Sök ett spel eller en komponent…","conJuegos":"Bara kapitel med spel","unidad":"Kapitel","vacia":"Det finns inga spel i detta kapitel ännu.","jugar":"Spela","nuevo":"Ny","tuyo":"Tillagt av dig","borrar":"Ta bort","confirmarBorrar":"Ta bort spelet från portalen? (ingen mapp raderas)","anadir":"＋ Lägg till spel","exportar":"⤓ Exportera katalog","anadirAqui":"＋ Lägg till ett spel i detta kapitel","fTitulo":"Lägg till ett spel","fNombre":"Spelets namn","fUnidad":"Bokens kapitel","fCarpeta":"Mapp i «juegos/» eller webbadress","fCarpetaAyuda":"Exempel: skrivare_2026 (kopiera först spelmappen till «juegos/») eller https://…","fDesc":"Kort beskrivning (valfritt)","fIcono":"Ikon (emoji, valfritt)","fGuardar":"Spara","fCancelar":"Avbryt","fError":"Skriv namnet och mappen eller adressen till spelet.","guardado":"Spelet har lagts till. För att göra det permanent för alla elever, tryck på «Exportera katalog» och ersätt catalogo.js.","exportado":"catalogo.js har laddats ned med alla spel. Ersätt portalens fil med den här.","totalJ":"Spel","totalU":"Kapitel","ninguno":"Inget spel matchar sökningen.","pie":"Innehåll enligt läroboken","ayuda":"Så lägger du till spel","ayudaTxt":"Kopiera spelmappen till «juegos/», tryck på «＋ Lägg till spel», välj kapitel och skriv mappnamnet. Använd sedan «Exportera katalog» för att spara ändringen i catalogo.js.","juegos":"Spel","idioma":"Språk"}
  };
  UI.es.titJ = 'Juegos'; UI.va.titJ = 'Jocs'; UI.en.titJ = 'Games';
  for (const l in UI_X) {
    const x = UI_X[l];
    UI[l] = Object.assign({}, UI.en, x, {
      titJ: x.juegos,
      juegos: n => `${x.juegos}: ${n}`,
      total: (j, u) => `${x.totalJ}: ${j} · ${x.totalU}: ${u}`
    });
  }
  const LANGS = [['es', 'ES', 'Español'], ['va', 'VA', 'Valencià'], ['en', 'EN', 'English'], ['bg', 'BG', 'Български'], ['cs', 'CS', 'Čeština'], ['da', 'DA', 'Dansk'], ['de', 'DE', 'Deutsch'], ['el', 'EL', 'Ελληνικά'], ['et', 'ET', 'Eesti'], ['fi', 'FI', 'Suomi'], ['fr', 'FR', 'Français'], ['ga', 'GA', 'Gaeilge'], ['hr', 'HR', 'Hrvatski'], ['hu', 'HU', 'Magyar'], ['it', 'IT', 'Italiano'], ['lt', 'LT', 'Lietuvių'], ['lv', 'LV', 'Latviešu'], ['mt', 'MT', 'Malti'], ['nl', 'NL', 'Nederlands'], ['pl', 'PL', 'Polski'], ['pt', 'PT', 'Português'], ['ro', 'RO', 'Română'], ['sk', 'SK', 'Slovenčina'], ['sl', 'SL', 'Slovenščina'], ['sv', 'SV', 'Svenska']];
  let lang = 'es';
  try { const q = new URLSearchParams(location.search).get('lang') || localStorage.getItem(KEY_LANG); if (UI[q]) lang = q; } catch (e) { /* nada */ }
  const t = () => UI[lang];
  const L = o => (o && typeof o === 'object' ? (o[lang] || o.es || '') : (o || ''));

  /* ------------------------------------------------------------------ utilidades */
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  // Seguridad: clic derecho bloqueado (igual que en los juegos)
  document.addEventListener('contextmenu', e => { if (!e.target.closest('input, textarea')) e.preventDefault(); });

  function extras() {
    try { return JSON.parse(localStorage.getItem(KEY_EXTRA) || '[]'); } catch (e) { return []; }
  }
  function guardarExtras(a) {
    try { localStorage.setItem(KEY_EXTRA, JSON.stringify(a)); } catch (e) { /* nada */ }
  }
  // los añadidos que ya estén en catalogo.js (tras exportar y sustituir el archivo) no se repiten
  const todos = () => CAT.JUEGOS.concat(extras().filter(x => !CAT.JUEGOS.some(j => j.id === x.id)).map(j => ({ ...j, propio: true })));
  function enlace(j) {
    const c = String(j.carpeta).trim();
    if (/^https?:\/\//i.test(c)) return c + (c.includes('?') ? '&' : '?') + 'lang=' + lang;
    return 'juegos/' + c.replace(/^\/+|\/+$/g, '').replace(/\/index\.html$/i, '') + '/index.html?lang=' + lang;
  }
  function aviso(msg) {
    const a = $('#aviso');
    a.textContent = msg; a.hidden = false;
    clearTimeout(aviso.t); aviso.t = setTimeout(() => { a.hidden = true; }, 6000);
  }

  /* ------------------------------------------------------------------ estado de la vista */
  let filtro = '';
  let soloConJuegos = false;
  const abiertas = new Set();
  try { JSON.parse(sessionStorage.getItem('portal-abiertas') || '[3,4,5,6]').forEach(n => abiertas.add(n)); } catch (e) { [3, 4, 5, 6].forEach(n => abiertas.add(n)); }

  /* ------------------------------------------------------------------ pintado */
  function pintar() {
    document.documentElement.lang = lang === 'va' ? 'ca-ES-valencia' : lang;
    document.title = L(CAT.libro) + ' · ' + t().titJ;
    $('#libro').textContent = L(CAT.libro);
    $('#sub').textContent = t().sub + ' · ' + CAT.editorial;
    $('#buscar').placeholder = t().buscar;
    $('#soloLbl').textContent = t().conJuegos;
    $('#btnAnadir').textContent = t().anadir;
    $('#btnExportar').textContent = t().exportar;
    $('#ayudaTit').textContent = t().ayuda;
    $('#ayudaTxt').textContent = t().ayudaTxt;
    $('#pie').textContent = t().pie + ': «' + L(CAT.libro) + '» (' + CAT.editorial + ').';
    document.querySelectorAll('.lang-switch select').forEach(x => { x.value = lang; });

    const lista = todos();
    const q = norm(filtro.trim());
    const coincide = j => !q || norm(L(j.titulo) + ' ' + L(j.desc) + ' ' + j.carpeta).includes(q);
    const cont = $('#unidades');
    cont.replaceChildren();
    let totalJ = 0, totalU = 0;
    for (const u of CAT.UNIDADES) {
      const js = lista.filter(j => +j.unidad === u.n && coincide(j));
      const conJ = lista.some(j => +j.unidad === u.n);
      if (q && !js.length) continue;
      if (soloConJuegos && !conJ) continue;
      if (js.length) { totalJ += js.length; totalU++; }
      const sec = document.createElement('section');
      sec.className = 'unidad' + (js.length ? '' : ' sin') + (abiertas.has(u.n) || q ? ' abierta' : '');
      sec.style.setProperty('--h', (u.n * 47) % 360);
      sec.innerHTML = `
        <button type="button" class="u-cab" aria-expanded="${abiertas.has(u.n) || !!q}">
          <span class="u-num">${u.n}</span>
          <span class="u-tit"><small>${esc(t().unidad)} ${u.n}</small>${esc(L(u))}</span>
          <span class="u-cnt">${esc(t().juegos(js.length))}</span>
          <span class="u-fl" aria-hidden="true">▾</span>
        </button>
        <div class="u-cuerpo"><div class="grid"></div></div>`;
      const grid = sec.querySelector('.grid');
      if (!js.length) grid.insertAdjacentHTML('beforeend', `<p class="vacia">${esc(t().vacia)}</p>`);
      for (const j of js) {
        const a = document.createElement('article');
        a.className = 'juego';
        a.innerHTML = `
          <div class="j-ico" aria-hidden="true">${esc(j.icono || '🎯')}</div>
          <div class="j-txt">
            <h3>${esc(L(j.titulo))}</h3>
            <p>${esc(L(j.desc))}</p>
            <div class="j-tags">${j.nuevo ? `<span class="tag nuevo">${esc(t().nuevo)}</span>` : ''}${j.propio ? `<span class="tag propio">${esc(t().tuyo)}</span>` : ''}${j.anio ? `<span class="tag">${j.anio}</span>` : ''}</div>
          </div>
          <div class="j-acc">
            <a class="jugar" href="${esc(enlace(j))}">${esc(t().jugar)} ▶</a>
            ${j.propio ? `<button type="button" class="quitar" data-id="${esc(j.id)}">${esc(t().borrar)}</button>` : ''}
          </div>`;
        grid.append(a);
      }
      const mas = document.createElement('button');
      mas.type = 'button'; mas.className = 'anadir-aqui'; mas.textContent = t().anadirAqui;
      mas.addEventListener('click', () => abrirForm(u.n));
      grid.append(mas);
      sec.querySelector('.u-cab').addEventListener('click', () => {
        if (abiertas.has(u.n)) abiertas.delete(u.n); else abiertas.add(u.n);
        try { sessionStorage.setItem('portal-abiertas', JSON.stringify([...abiertas])); } catch (e) { /* nada */ }
        sec.classList.toggle('abierta');
        sec.querySelector('.u-cab').setAttribute('aria-expanded', sec.classList.contains('abierta'));
      });
      cont.append(sec);
    }
    if (!cont.children.length) cont.innerHTML = `<p class="vacia grande">${esc(t().ninguno)}</p>`;
    $('#total').textContent = t().total(totalJ, totalU);
    cont.querySelectorAll('.quitar').forEach(b => b.addEventListener('click', () => {
      if (!confirm(t().confirmarBorrar)) return;
      guardarExtras(extras().filter(j => j.id !== b.dataset.id));
      pintar();
    }));
  }

  /* ------------------------------------------------------------------ añadir juego */
  const dlg = $('#form');
  function abrirForm(unidad) {
    $('#fTit').textContent = t().fTitulo;
    $('#lNombre').textContent = t().fNombre; $('#lUnidad').textContent = t().fUnidad;
    $('#lCarpeta').textContent = t().fCarpeta; $('#ayCarpeta').textContent = t().fCarpetaAyuda;
    $('#lDesc').textContent = t().fDesc; $('#lIcono').textContent = t().fIcono;
    $('#fGuardar').textContent = t().fGuardar; $('#fCancelar').textContent = t().fCancelar;
    $('#fErr').hidden = true;
    const sel = $('#fUnidad');
    sel.innerHTML = CAT.UNIDADES.map(u => `<option value="${u.n}">${u.n}. ${esc(L(u))}</option>`).join('');
    sel.value = String(unidad || 3);
    ['#fNombre', '#fCarpeta', '#fDesc', '#fIcono'].forEach(s => { $(s).value = ''; });
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    $('#fNombre').focus();
  }
  $('#fCancelar').addEventListener('click', () => dlg.close());
  dlg.addEventListener('submit', e => {
    e.preventDefault();
    const nombre = $('#fNombre').value.trim(), carpeta = $('#fCarpeta').value.trim();
    if (!nombre || !carpeta) { $('#fErr').textContent = t().fError; $('#fErr').hidden = false; return; }
    const desc = $('#fDesc').value.trim();
    const j = {
      id: 'extra-' + Date.now().toString(36), unidad: +$('#fUnidad').value, carpeta,
      icono: $('#fIcono').value.trim().slice(0, 4) || '🎯', anio: new Date().getFullYear(),
      titulo: { es: nombre, va: nombre, en: nombre }, desc: { es: desc, va: desc, en: desc }
    };
    guardarExtras(extras().concat(j));
    abiertas.add(j.unidad);
    dlg.close();
    pintar();
    aviso(t().guardado);
  });

  /* ------------------------------------------------------------------ exportar catálogo */
  $('#btnExportar').addEventListener('click', () => {
    const juegos = CAT.JUEGOS.concat(extras().filter(x => !CAT.JUEGOS.some(j => j.id === x.id)));
    const datos = { libro: CAT.libro, editorial: CAT.editorial, UNIDADES: CAT.UNIDADES, JUEGOS: juegos };
    const txt = `/* Catálogo del portal de juegos — exportado el ${new Date().toLocaleString('es-ES')}.\n` +
      `   Sustituye el archivo catalogo.js del portal por este para que los juegos añadidos queden fijos. */\n` +
      `window.CATALOGO = ${JSON.stringify(datos, null, 2)};\n`;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([txt], { type: 'text/javascript' }));
    a.download = 'catalogo.js';
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    aviso(t().exportado);
  });

  /* ------------------------------------------------------------------ eventos generales */
  $('#btnAnadir').addEventListener('click', () => abrirForm(3));
  $('#buscar').addEventListener('input', e => { filtro = e.target.value; pintar(); });
  $('#solo').addEventListener('change', e => { soloConJuegos = e.target.checked; pintar(); });
  const sw = $('.lang-switch');
  sw.innerHTML = `<select aria-label="Idioma / Language">${LANGS.map(([c, k, n]) => `<option value="${c}">${k} · ${n}</option>`).join('')}</select>`;
  sw.querySelector('select').addEventListener('change', e => {
    lang = e.target.value;
    try { localStorage.setItem(KEY_LANG, lang); } catch (x) { /* nada */ }
    pintar();
  });
  // al volver de un juego, el idioma puede haber cambiado
  window.addEventListener('pageshow', () => {
    try { const v = localStorage.getItem(KEY_LANG); if (UI[v] && v !== lang) { lang = v; pintar(); } } catch (e) { /* nada */ }
  });

  pintar();
})();
